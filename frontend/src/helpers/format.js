export const formatPrice = (value) => `₹${Number(value).toLocaleString("en-IN")}`;

export const formatDate = (date) =>
  date ? new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "";

export const formatAddress = ({ address, locality, cityDistrictTown, state, pinCode }) =>
  `${[address, locality, cityDistrictTown, state].filter(Boolean).join(", ")} - ${pinCode}`;
