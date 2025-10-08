export default function filterReducer(state, action) {
  switch (action.type) {
    case "PRODUCT_LIST":
      return {
        ...state,
        products: action.payload,
      };

    case "SORT_BY":
      return { ...state, sortBy: action.payload };

    case "RATINGS":
      return { ...state, ratings: action.payload };

    case "BEST_SELLER_ONLY":
      return { ...state, bestSellerOnly: action.payload };

    case "ONLY_IN_STOCK":
      return { ...state, onlyInStock: action.payload };

    case "CLEAR_FILTER":
      return {
        ...state,
        onlyInStock: false,
        bestSellerOnly: false,
        sortBy: null,
        ratings: null,
      };

    default:
      throw new Error(`Unknown action type: ${action.type}`);
  }
}
