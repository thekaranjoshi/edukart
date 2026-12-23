export const categoryPath = (category) =>
  `/${category.slug}?cid=${category._id}&type=${category.type || ""}`;

// searches the whole category tree
export const findCategory = (categories, matches) => {
  for (const category of categories) {
    if (matches(category)) return category;
    const child = findCategory(category.children, matches);
    if (child) return child;
  }
  return null;
};
