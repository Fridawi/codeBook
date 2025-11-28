import { useEffect, useState } from "react";
import { ProductCard, ProductCardSkeleton } from "../";
import { useProduct, useUser } from "../../context";
import { getUserOrders } from "../../services";
export default function FeaturedProducts() {
  const { featured, fetchFeaturedProducts, loading } = useProduct();
  const { user } = useUser();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []); // eslint-disable-line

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
    <section className="my-20">
      <h1 className="text-2xl text-center font-semibold dark:text-slate-100 mb-5 underline underline-offset-8">
        Featured eBooks
      </h1>

      {loading ? (
        <div className="flex flex-wrap justify-center lg:flex-row">
          <ProductCardSkeleton />
          <ProductCardSkeleton />
          <ProductCardSkeleton />
        </div>
      ) : featured.length === 0 ? (
        <div className="text-center py-20 text-lg dark:text-slate-100">
          No featured products available.
        </div>
      ) : (
        <div className="flex flex-wrap justify-center lg:flex-row">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} orders={orders} />
          ))}
        </div>
      )}
    </section>
  );
}
