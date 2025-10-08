export default function cartReducer(state = { cartList: [] }, action) {
  switch (action.type) {
    case "CART_ADD_ITEM":
      const item = action.payload;
      const existItem = state.cartList.find((x) => x.id === item.id);
      if (existItem) {
        return {
          ...state,
          cartList: state.cartList.map((x) =>
            x.id === existItem.id ? item : x
          ),
        };
      } else {
        return { ...state, cartList: [...state.cartList, item] };
      }

    case "CART_REMOVE_ITEM":
      return {
        ...state,
        cartList: state.cartList.filter((x) => x.id !== action.payload),
      };

    case "CART_CLEAR_ITEMS":
      return { ...state, cartList: [] };
    default:
      return state;
  }
}
