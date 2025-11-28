import { useEffect, useState } from "react";
import { FilterBar, ProductCard, ProductCardSkeleton } from "../components";
import { useLocation } from "react-router-dom";
import useTitle from "../hooks/useTitle";
import { useFilter, useProduct, useUser } from "../context";
import { getUserOrders } from "../services";

export default function ProductsList() {
  const { user } = useUser();
  const { products, initialProductList } = useFilter();
  const { fetchProductList } = useProduct();
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(true);
  const search = useLocation().search;
  const searchTerm = new URLSearchParams(search).get("q");
  const [orders, setOrders] = useState([]);
  useTitle(searchTerm ? `Search: ${searchTerm}` : "All eBooks");

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      const data = await fetchProductList(searchTerm);
      initialProductList(data);
      setLoading(false);
    }
    loadProducts();
  }, [searchTerm]); // eslint-disable-line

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
  return (
    <main>
      <section className="my-5">
        <div className="my-5 flex justify-between">
          <span className="text-2xl font-semibold dark:text-slate-100 mb-5">
            {searchTerm ? `Search Results` : `All eBooks`} ({products.length})
          </span>
          <span>
            <button
              onClick={() => setShow((show) => !show)}
              className="inline-flex items-center p-2 text-sm font-medium text-gray-900 bg-gray-100 rounded-lg hover:bg-gray-200 dark:text-white dark:bg-gray-600 dark:hover:bg-gray-700"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707l-6.414 6.414A2 2 0 0013 14.414V19a1 1 0 01-1.447.894l-4-2A1 1 0 017 17v-2.586a2 2 0 00-.586-1.414L3 6.707A1 1 0 013 6V4z"
                />
              </svg>
            </button>
          </span>
        </div>

        {loading ? (
          <div className="flex flex-wrap justify-center lg:flex-row">
            {Array.from({ length: 9 }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 text-lg dark:text-slate-100">
            No products found.
          </div>
        ) : (
          <div className="flex flex-wrap justify-center lg:flex-row">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} orders={orders} />
            ))}
          </div>
        )}
      </section>

      {show && <FilterBar setShow={setShow} />}
    </main>
  );
}
