import { createContext, useContext, useState } from "react";
import {
  getProductList,
  getProductById,
  getFeaturedProducts,
} from "../services";
import { toast } from "react-toastify";

const ProductContext = createContext();

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(false);

  async function fetchProductList(searchTerm) {
    try {
      setLoading(true);
      const data = await getProductList(searchTerm);
      setProducts(data);
      setLoading(false);
      return data;
    } catch (error) {
      toast.error(error.message, { position: "bottom-center" });
      setLoading(false);
    }
  }

  async function fetchProductById(id) {
    try {
      setLoading(true);
      const data = await getProductById(id);
      setSelectedProduct(data);
      setLoading(false);
      return data;
    } catch (error) {
      toast.error(error.message, { position: "bottom-center" });
      setLoading(false);
    }
  }

  async function fetchFeaturedProducts() {
    try {
      setLoading(true);
      const data = await getFeaturedProducts();
      setFeatured(data);
      setLoading(false);
      return data;
    } catch (error) {
      toast.error(error.message, { position: "bottom-center" });
      setLoading(false);
    }
  }

  return (
    <ProductContext.Provider
      value={{
        products,
        setProducts,
        featured,
        selectedProduct,
        setSelectedProduct,
        loading,
        fetchProductList,
        fetchProductById,
        fetchFeaturedProducts,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProduct() {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("ProductContext must be used within a ProductProvider");
  }
  return context;
}
