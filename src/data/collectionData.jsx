
import products, { categoryData } from "./Product";

const normalize = (value) =>
  String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");

// Main category ke products
export const getMainCollection = (mainCategory) => {
  return products.filter(
    (product) =>
      normalize(product.mainCategory) === normalize(mainCategory)
  );
};

// Subcategory ke products
export const getCollection = (category) => {
  return products.filter(
    (product) =>
      normalize(product.category) === normalize(category)
  );
};

// Collection Page ke liye complete data
export const getCollectionPageData = (value) => {
  const mainCategory = Object.keys(categoryData).find(
    (key) => normalize(key) === normalize(value)
  );

  // Agar Men, Women ya Kids select kiya
  if (mainCategory) {
    return {
      breadcrumb: mainCategory,
      categories: categoryData[mainCategory] || [],
      products: getMainCollection(mainCategory),
    };
  }

  // Agar Shorts, Shirts, Jeans jaise subcategory select ki
  const parentCategory = Object.keys(categoryData).find((key) =>
    categoryData[key].some(
      (item) => normalize(item) === normalize(value)
    )
  );

  return {
    breadcrumb: value || "Products",
    categories: parentCategory
      ? categoryData[parentCategory]
      : [],
    products: parentCategory
      ? products.filter(
          (product) =>
            normalize(product.mainCategory) === normalize(parentCategory) &&
            normalize(product.category) === normalize(value)
        )
      : getCollection(value),
  };
};

// Existing collections
export const collections = Object.fromEntries(
  Object.entries(categoryData).map(([mainCategory, items]) => [
    mainCategory,
    items.map((item) => ({
      name: item,
      products: products.filter(
        (product) =>
          normalize(product.mainCategory) === normalize(mainCategory) &&
          normalize(product.category) === normalize(item)
      ),
    })),
  ])
);

export default collections;
