import { useEffect } from "react";
import { ProductCard } from "../";
import { useProduct } from "../../context";

export default function FeaturedProducts() {
  const { featured, fetchFeaturedProducts, loading } = useProduct();

  useEffect(() => {
    fetchFeaturedProducts();
  }, []); // eslint-disable-line

  return (
    <section className="my-20">
      <h1 className="text-2xl text-center font-semibold dark:text-slate-100 mb-5 underline underline-offset-8">
        Featured eBooks
      </h1>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500 border-solid"></div>
        </div>
      ) : featured.length === 0 ? (
        <div className="text-center py-20 text-lg dark:text-slate-100">
          No featured products available.
        </div>
      ) : (
        <div className="flex flex-wrap justify-center lg:flex-row">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
