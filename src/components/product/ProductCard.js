import { Link } from "react-router-dom";
import Rating from "./Rating";
import { useCart } from "../../context/CartContext";
import { useUser } from "../../context";

export default function ProductCard({ product, orders = [] }) {
  const { user } = useUser();
  const { cartList, addItem, removeItem } = useCart();
  const inCart = cartList.find((item) => item.id === product.id);

  // const orderedProductIds = orders.flatMap((order) =>
  //   order.cartList.map((item) => item.id)
  // );
  const orderedProductIds = (orders && Array.isArray(orders)) 
    ? orders.flatMap((order) => order.cartList.map((item) => item.id)) 
    : [];
  const inOrders = Boolean(user?.id && orderedProductIds.includes(product.id));

  return (
    <div className="m-3 max-w-sm bg-white rounded-lg border border-gray-200 shadow-md dark:bg-gray-800 dark:border-gray-700">
      <Link to={`/products/${product.id}`} className="relative">
        {product.bestSeller && (
          <span className="absolute top-4 left-2 px-2 bg-orange-500 bg-opacity-90 text-white rounded">
            Best Seller
          </span>
        )}
        <img
          className="rounded-t-lg w-full h-64"
          src={product.poster}
          alt={product.name}
        />
      </Link>
      <div className="p-5 flex flex-col justify-between min-h-[350px]">
        <Link to={`/products/${product.id}`}>
          <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            {product.name}
          </h5>
        </Link>
        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
          {product.overview}
        </p>

        <div className="flex items-center my-2">
          <Rating rating={product.rating} />
        </div>

        <p className="flex justify-between items-center">
          <span className="text-2xl dark:text-gray-200">
            <span>$</span>
            <span>{product.price}</span>
          </span>
          {inOrders ? (
            <button
              disabled
              className="inline-flex items-center py-2 px-3 text-sm font-medium text-center text-white bg-green-600 rounded-lg cursor-not-allowed"
            >
              Already Purchased <i className="ml-1 bi bi-check-circle"></i>
            </button>
          ) : inCart ? (
            <button
              onClick={() => removeItem(product.id)}
              className="inline-flex items-center py-2 px-3 text-sm font-medium text-center text-white bg-red-600 rounded-lg hover:bg-red-800"
            >
              Remove Item <i className="ml-1 bi bi-trash3"></i>
            </button>
          ) : (
            <button
              onClick={() => addItem(product)}
              disabled={!product.inStock}
              title={
                product.inStock ? "Add this item to your cart" : "Out of Stock"
              }
              className={`${
                product.inStock ? "" : "cursor-not-allowed"
              } inline-flex items-center py-2 px-3 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800`}
            >
              Add To Cart <i className="ml-1 bi bi-plus-lg"></i>
            </button>
          )}
        </p>
      </div>
    </div>
  );
}
