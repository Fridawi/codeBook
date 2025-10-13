import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Rating } from "../components";
import { useCart, useProduct, useUser } from "../context";

import useTitle from "../hooks/useTitle";
import { getUserOrders } from "../services";

export default function ProductDetail() {
  const { id } = useParams();
  const { selectedProduct, fetchProductById, loading } = useProduct();
  const { cartList, addItem, removeItem } = useCart();
  const { user } = useUser();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    async function fetchOrders() {
      try {
        const data = await getUserOrders();
        setOrders(data.orders || []);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      }
    }

    if (user && user.id) {
      fetchOrders();
    }
  }, [user]);

  useEffect(() => {
    fetchProductById(id);
  }, [id]); // eslint-disable-line

  useTitle(selectedProduct?.name);

  if (loading) {
    return (
      <main className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500 border-solid"></div>
      </main>
    );
  }

  if (!selectedProduct) {
    return (
      <main className="text-2xl font-semibold text-gray-800 dark:text-slate-100 mb-3">
        Oops! Product not found.
      </main>
    );
  }

  const product = selectedProduct;
  const inCart = cartList.find((item) => item.id === product.id);

  const orderedProductIds = orders.flatMap((order) =>
    order.cartList.map((item) => item.id)
  );
  const inOrders = Boolean(user?.id && orderedProductIds.includes(product.id));

  return (
    <main>
      <section>
        <h1 className="mt-10 mb-5 text-4xl text-center font-bold text-gray-900 dark:text-slate-200">
          {product.name}
        </h1>
        <p className="mb-5 text-lg text-center text-gray-900 dark:text-slate-200">
          {product.overview}
        </p>
        <div className="flex flex-wrap justify-around">
          <div className="max-w-xl my-3">
            <img className="rounded" src={product.poster} alt={product.name} />
          </div>
          <div className="max-w-xl my-3">
            <p className="text-3xl font-bold text-gray-900 dark:text-slate-200">
              <span className="mr-1">$</span>
              <span>{product.price}</span>
            </p>
            <p className="my-3">
              <Rating rating={product.rating} />
            </p>
            <p className="my-4 select-none">
              {product.bestSeller && (
                <span className="font-semibold text-amber-500 border bg-amber-50 rounded-lg px-3 py-1 mr-2">
                  BEST SELLER
                </span>
              )}
              {product.inStock ? (
                <span className="font-semibold text-emerald-600 border bg-slate-100 rounded-lg px-3 py-1 mr-2">
                  INSTOCK
                </span>
              ) : (
                <span className="font-semibold text-rose-700 border bg-slate-100 rounded-lg px-3 py-1 mr-2">
                  OUT OF STOCK
                </span>
              )}
              <span className="font-semibold text-blue-500 border bg-slate-100 rounded-lg px-3 py-1 mr-2">
                {product.size} MB
              </span>
            </p>
            <p className="my-3">
              {inOrders ? (
                <button
                  disabled
                  className="inline-flex items-center py-2 px-5 text-lg font-medium text-center text-white bg-green-600 rounded-lg cursor-not-allowed"
                >
                  Already Purchased <i className="ml-1 bi bi-check-circle"></i>
                </button>
              ) : inCart ? (
                <button
                  onClick={() => removeItem(product.id)}
                  className={`${
                    product.inStock ? "" : "cursor-not-allowed"
                  } inline-flex items-center py-2 px-5 text-lg font-medium text-center text-white bg-red-600 rounded-lg hover:bg-red-800`}
                  disabled={!product.inStock}
                >
                  Remove Item <i className="ml-1 bi bi-trash3"></i>
                </button>
              ) : (
                <button
                  onClick={() => addItem(product)}
                  disabled={!product.inStock}
                  title={
                    product.inStock
                      ? "Add this item to your cart"
                      : "Out of Stock"
                  }
                  className={`${
                    product.inStock ? "" : "cursor-not-allowed"
                  } inline-flex items-center py-2 px-5 text-lg font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800`}
                >
                  Add To Cart <i className="ml-1 bi bi-plus-lg"></i>
                </button>
              )}
            </p>

            <p className="text-lg text-gray-900 dark:text-slate-200">
              {product.longDescription}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
