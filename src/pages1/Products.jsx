
import {
  useEffect,
  useState,
} from "react";

import ProductCard from "../components/ProductCard";

function Products({
  addToCart,
}) {
  const [products,
  setProducts] =
    useState([]);

  useEffect(() => {
    const loadProducts =
      () => {
        const savedProducts =
          JSON.parse(
            localStorage.getItem(
              "products"
            )
          ) || [];

        setProducts(
          savedProducts
        );
      };

    loadProducts();

    window.addEventListener(
      "storage",
      loadProducts
    );

    return () =>
      window.removeEventListener(
        "storage",
        loadProducts
      );
  }, []);

  return (
    <div
      style={{
        minHeight:
          "100vh",

        background:
          "linear-gradient(135deg,#f8f7ef 0%,#eef5e8 40%,#f5f4ea 100%)",

        backgroundImage:
          "radial-gradient(circle at top left, rgba(46,125,50,0.05), transparent 25%)",

        padding:
          "30px",
      }}
    >
      <h1
        style={{
          textAlign:
            "center",
          color:
            "#2e7d32",
          marginBottom:
            "40px",
          fontSize:
            "42px",
        }}
      >
        Our Products
      </h1>

      {products.length ===
      0 ? (
        <h2
          style={{
            textAlign:
              "center",
            color:
              "#666",
          }}
        >
          No Products
          Added Yet 😔
        </h2>
      ) : (
        <div
          style={{
            display:
              "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(280px, 1fr))",
            gap:
              "30px",
          }}
        >
          {products.map(
            (
              product
            ) => (
              <ProductCard
                key={
                  product.id
                }
                product={
                  product
                }
                addToCart={
                  addToCart
                }
              />
            )
          )}
        </div>
      )}
    </div>
  );
}

export default Products;

