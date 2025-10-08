import { createContext, useContext, useReducer } from "react";
import filterReducer from "../reducers/FilterReducers";

const initialState = {
  products: [],
  onlyInStock: false,
  bestSellerOnly: false,
  sortBy: null,
  ratings: null,
};

const FilterContext = createContext(initialState);

export function FilterProvider({ children }) {
  const [state, dispatch] = useReducer(filterReducer, initialState);

  function applyFilters(products) {
    let newProducts = [...products];

    if (state.bestSellerOnly) {
      newProducts = newProducts.filter((product) => product.bestSeller);
    }
    if (state.onlyInStock) {
      newProducts = newProducts.filter((product) => product.inStock);
    }

    if (state.ratings) {
      newProducts = newProducts.filter((product) => {
        if (state.ratings === "4StarsAndAbove") return product.rating >= 4;
        if (state.ratings === "3StarsAndAbove") return product.rating >= 3;
        if (state.ratings === "2StarsAndAbove") return product.rating >= 2;
        if (state.ratings === "1StarsAndAbove") return product.rating >= 1;
        return true;
      });
    }

    if (state.sortBy) {
      if (state.sortBy === "lowToHigh") {
        newProducts.sort((a, b) => Number(a.price) - Number(b.price));
      } else if (state.sortBy === "highToLow") {
        newProducts.sort((a, b) => Number(b.price) - Number(a.price));
      }
    }

    return newProducts;
  }

  const products = applyFilters(state.products);

  const initialProductList = (products) => {
    dispatch({ type: "PRODUCT_LIST", payload: products });
  };

  const value = {
    state,
    dispatch,
    products,
    initialProductList,
  };

  return (
    <FilterContext.Provider value={value}>{children}</FilterContext.Provider>
  );
}

export function useFilter() {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error("useFilter must be used within a FilterProvider");
  }
  return context;
}
