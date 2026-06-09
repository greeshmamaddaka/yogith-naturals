
import { useState } from "react";

function ProductCard({
  product,
  addToCart,
}) {
  const [selectedSize,
  setSelectedSize] =
    useState(
      product.sizes?.[0]
    );

  const [quantity,
  setQuantity] =
    useState(0);

  const handleAdd =
    () => {
      if (
        !product.inStock
      )
        return;

      setQuantity(1);

      addToCart({
        ...product,
        selectedSize,
        price: Number(
          selectedSize?.price
        ),
      });
    };

  const increase =
    () => {
      if (
        !product.inStock
      )
        return;

      setQuantity(
        quantity + 1
      );

      addToCart({
        ...product,
        selectedSize,
        price: Number(
          selectedSize?.price
        ),
      });
    };

  const decrease =
    () => {
      if (
        quantity > 1
      ) {
        setQuantity(
          quantity - 1
        );
      } else {
        setQuantity(0);
      }
    };

  return (
    <div
      style={{
        background:
          "white",
        borderRadius:
          "28px",
        overflow:
          "hidden",
        boxShadow:
          "0 8px 24px rgba(0,0,0,0.08)",
        border:
          "1px solid #eee",
      }}
    >
      {/* Image */}
      <div
        style={{
          width: "100%",
          height:
            "260px",
          background:
            "#f8f8f8",
          overflow:
            "hidden",
          position:
            "relative",
        }}
      >
        <img
          src={
            product.image
          }
          alt={
            product.name
          }
          style={{
            width:
              "100%",
            height:
              "100%",
            objectFit:
              "cover",
            opacity:
              product.inStock
                ? 1
                : 0.6,
          }}
        />

        {!product.inStock && (
          <div
            style={{
              position:
                "absolute",
              top:
                "15px",
              right:
                "15px",
              background:
                "#d32f2f",
              color:
                "white",
              padding:
                "8px 14px",
              borderRadius:
                "12px",
              fontWeight:
                "bold",
            }}
          >
            Out of
            Stock
          </div>
        )}
      </div>

      {/* Content */}
      <div
        style={{
          padding:
            "20px",
        }}
      >
        {/* Name */}
        <h2
          style={{
            color:
              "#166b2f",
            marginBottom:
              "14px",
            fontSize:
              "26px",
          }}
        >
          {product.name}
        </h2>

        {/* Size Buttons */}
        <div
          style={{
            display:
              "flex",
            gap: "10px",
            flexWrap:
              "wrap",
            marginBottom:
              "18px",
          }}
        >
          {product.sizes?.map(
            (
              size,
              index
            ) => (
              <button
                key={
                  index
                }
                onClick={() =>
                  setSelectedSize(
                    size
                  )
                }
                style={{
                  padding:
                    "10px 16px",
                  borderRadius:
                    "14px",
                  border:
                    selectedSize?.label ===
                    size.label
                      ? "2px solid #2e7d32"
                      : "1px solid #ddd",
                  background:
                    selectedSize?.label ===
                    size.label
                      ? "#edf7e8"
                      : "white",
                  cursor:
                    "pointer",
                  fontWeight:
                    "bold",
                }}
              >
                {
                  size.label
                }
              </button>
            )
          )}
        </div>

        {/* Price */}
        <h2
          style={{
            color:
              "#111",
            marginBottom:
              "15px",
          }}
        >
          ₹
          {selectedSize?.price ||
            0}
        </h2>

        {/* Stock */}
        <p
          style={{
            color:
              product.inStock
                ? "green"
                : "red",
            fontWeight:
              "bold",
            marginBottom:
              "20px",
          }}
        >
          {product.inStock
            ? "✔ In Stock"
            : "❌ Out of Stock"}
        </p>

        {/* Add / Quantity */}
        {quantity ===
        0 ? (
          <button
            onClick={
              handleAdd
            }
            disabled={
              !product.inStock
            }
            style={{
              width:
                "100%",
              background:
                product.inStock
                  ? "#2e7d32"
                  : "#999",
              color:
                "white",
              border:
                "none",
              padding:
                "15px",
              borderRadius:
                "16px",
              fontSize:
                "18px",
              fontWeight:
                "bold",
              cursor:
                product.inStock
                  ? "pointer"
                  : "not-allowed",
            }}
          >
            {product.inStock
              ? "🛒 Add"
              : "Out of Stock"}
          </button>
        ) : (
          <div
            style={{
              display:
                "flex",
              justifyContent:
                "space-between",
              alignItems:
                "center",
              background:
                "#edf7e8",
              borderRadius:
                "16px",
              padding:
                "12px 20px",
            }}
          >
            <button
              onClick={
                decrease
              }
              style={
                qtyBtn
              }
            >
              −
            </button>

            <h2>
              {
                quantity
              }
            </h2>

            <button
              onClick={
                increase
              }
              style={
                qtyBtn
              }
            >
              +
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const qtyBtn = {
  width: "42px",
  height: "42px",
  borderRadius:
    "50%",
  border: "none",
  background:
    "#2e7d32",
  color: "white",
  fontSize: "22px",
  cursor: "pointer",
  fontWeight:
    "bold",
};

export default ProductCard;

