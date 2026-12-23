export const categoryPath = (category) =>
  `/${category.slug}?cid=${category._id}&type=${category.type || ""}`;
