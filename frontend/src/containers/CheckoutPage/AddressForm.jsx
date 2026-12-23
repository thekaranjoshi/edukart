import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addAddress } from "../../actions";
import { MaterialButton, MaterialInput } from "../../components/MaterialUI";

/**
 * @author
 * @function AddressForm
 **/

const FIELDS = [
  "name",
  "mobileNumber",
  "pinCode",
  "locality",
  "address",
  "cityDistrictTown",
  "state",
  "landmark",
  "alternatePhone",
  "addressType",
];

const ROWS = [
  [["name", "Name"], ["mobileNumber", "10-digit mobile number"]],
  [["pinCode", "Pincode"], ["locality", "Locality"]],
  [["address", "Address"]],
  [["cityDistrictTown", "City/District/Town"], ["state", "State"]],
  [["landmark", "Landmark (Optional)", true], ["alternatePhone", "Alternate Phone (Optional)", true]],
];

const AddressForm = (props) => {
  const { initialData } = props;
  const [values, setValues] = useState(() =>
    Object.fromEntries(FIELDS.map((field) => [field, initialData?.[field] || ""]))
  );
  const dispatch = useDispatch();
  const error = useSelector((state) => state.user.error);

  const setValue = (field, value) => setValues((current) => ({ ...current, [field]: value }));

  const onAddressSubmit = async (e) => {
    e.preventDefault();
    const address = { ...values };
    if (initialData?._id) address._id = initialData._id;
    const saved = await dispatch(addAddress({ address }));
    if (saved) props.onSubmitForm(saved);
  };

  const renderAddressForm = () => (
    <form onSubmit={onAddressSubmit} noValidate>
      {ROWS.map((row) => (
        <div className="formRow" key={row[0][0]}>
          {row.map(([field, label, optional]) => (
            <div className="formCell" key={field}>
              <MaterialInput
                label={label}
                optional={optional}
                value={values[field]}
                onChange={(e) => setValue(field, e.target.value)}
              />
            </div>
          ))}
        </div>
      ))}
      <div style={{ marginTop: 16 }}>
        <div>Address Type</div>
        <div className="flexRow" style={{ gap: 20 }}>
          {[["home", "Home"], ["work", "Work"]].map(([value, label]) => (
            <label key={value}>
              <input
                type="radio"
                name="addressType"
                value={value}
                checked={values.addressType === value}
                onChange={() => setValue("addressType", value)}
              />{" "}
              {label}
            </label>
          ))}
        </div>
      </div>
      {error && <div className="formError">{error}</div>}
      <MaterialButton type="submit" title="SAVE AND DELIVER HERE" style={{ width: "250px", margin: "20px 0" }} />
    </form>
  );

  if (props.withoutLayout) {
    return <div style={{ width: "100%" }}>{renderAddressForm()}</div>;
  }

  return (
    <div className="checkoutStep" style={{ background: "#f5faff" }}>
      <div className={`checkoutHeader`}>
        <div>
          <span className="stepNumber">+</span>
          <span className="stepTitle">{"ADD NEW ADDRESS"}</span>
        </div>
      </div>
      <div className="addressFormBody">{renderAddressForm()}</div>
    </div>
  );
};

export default AddressForm;
