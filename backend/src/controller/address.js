const UserAddress = require("../models/address");
const { badRequest, id, text, HttpError } = require("../common-middleware/validate");

// only these fields are accepted from the client
function readAddress(input) {
  if (!input || typeof input !== "object") throw badRequest("Params address required");
  const address = {
    name: text(input.name, "Name", { max: 60 }),
    mobileNumber: text(input.mobileNumber, "Mobile number", { max: 10 }),
    pinCode: text(input.pinCode, "Pincode", { max: 6 }),
    locality: text(input.locality, "Locality", { max: 100 }),
    address: text(input.address, "Address", { max: 200 }),
    cityDistrictTown: text(input.cityDistrictTown, "City", { max: 60 }),
    state: text(input.state, "State", { max: 60 }),
    landmark: text(input.landmark, "Landmark", { max: 100, required: false }),
    alternatePhone: text(input.alternatePhone, "Alternate phone", { max: 10, required: false }),
    addressType: input.addressType,
  };
  if (!/^\d{10}$/.test(address.mobileNumber)) throw badRequest("Mobile number must be 10 digits");
  if (!/^\d{6}$/.test(address.pinCode)) throw badRequest("Pincode must be 6 digits");
  if (!["home", "work"].includes(address.addressType)) throw badRequest("Choose an address type");
  return address;
}

exports.addAddress = async (req, res) => {
  const input = req.body?.payload?.address;
  const address = readAddress(input);
  let saved;

  if (input._id) {
    const addressId = id(input._id, "address id");
    saved = await UserAddress.findOneAndUpdate(
      { user: req.user._id, "address._id": addressId },
      { $set: { "address.$": { ...address, _id: addressId } } },
      { returnDocument: "after", runValidators: true }
    );
    if (!saved) throw new HttpError(404, "Address not found");
  } else {
    saved = await UserAddress.findOneAndUpdate(
      { user: req.user._id },
      { $push: { address } },
      { returnDocument: "after", upsert: true, runValidators: true }
    );
  }
  res.status(201).json({ address: saved });
};

exports.getAddress = async (req, res) => {
  const userAddress = await UserAddress.findOne({ user: req.user._id });
  res.status(200).json({ userAddress: userAddress || { address: [] } });
};
