import { useState } from "react";

function Admin() {
  const [isLoggedIn,
  setIsLoggedIn] =
    useState(false);

  const [password,
  setPassword] =
    useState("");

  const [product,
  setProduct] =
    useState({
      name: "",
      image: "",
      category: "",
      sizes: [
        {
          label:
            "500ml",
          price: "",
        },
        {
          label:
            "1L",
          price: "",
        },
        {
          label:
            "2L",
          price: "",
        },
        {
          label:
            "5L",
          price: "",
        },
      ],
      inStock: true,
    });

  const [editingId,
  setEditingId] =
    useState(null);
    const [showForm,
setShowForm] =
useState(false);

  const [products,
  setProducts] =
    useState(
      JSON.parse(
        localStorage.getItem(
          "products"
        )
      ) || []
    );

  if (!isLoggedIn) {
    return (
      <div
        style={{
          minHeight:
            "100vh",
          display:
            "flex",
          justifyContent:
            "center",
          alignItems:
            "center",
          background:
            "#f8fff4",
        }}
      >
        <div
          style={{
            background:
              "white",
            padding:
              "40px",
            borderRadius:
              "20px",
            boxShadow:
              "0 4px 12px rgba(0,0,0,0.1)",
            width:
              "350px",
          }}
        >
          <h2
            style={{
              textAlign:
                "center",
              color:
                "#2e7d32",
            }}
          >
            Admin Login
          </h2>

          <input
            type="password"
            placeholder="Enter Password"
            value={
              password
            }
            onChange={(
              e
            ) =>
              setPassword(
                e.target
                  .value
              )
            }
            style={
              inputStyle
            }
          />

          <button
            onClick={() => {
              if (
                password ===
                "yogith123"
              ) {
                setIsLoggedIn(
                  true
                );
              } else {
                alert(
                  "Wrong Password"
                );
              }
            }}
            style={
              buttonStyle
            }
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  const handleChange =
    (e) => {
      const {
        name,
        value,
        type,
        checked,
      } = e.target;

      setProduct({
        ...product,
        [name]:
          type ===
          "checkbox"
            ? checked
            : value,
      });
    };

  const handleSubmit =
    (e) => {
      e.preventDefault();

      let updatedProducts;

      if (
        editingId
      ) {
        updatedProducts =
          products.map(
            (
              item
            ) =>
              item.id ===
              editingId
                ? {
                    ...product,
                    id:
                      editingId,
                  }
                : item
          );

        alert(
          "Product Updated!"
        );
      } else {
        const newProduct =
          {
            id: Date.now(),
            ...product,
          };

        updatedProducts =
          [
            ...products,
            newProduct,
          ];

        alert(
          "Product Added!"
        );
      }

      setProducts(
        updatedProducts
      );

      localStorage.setItem(
        "products",
        JSON.stringify(
          updatedProducts
        )
      );

      setProduct({
        name: "",
        image: "",
        category:
          "",
        sizes: [
          {
            label:
              "500ml",
            price:
              "",
          },
          {
            label:
              "1L",
            price:
              "",
          },
          {
            label:
              "2L",
            price:
              "",
          },
          {
            label:
              "5L",
            price:
              "",
          },
        ],
        inStock:
          true,
      });

      setEditingId(
        null
      );
    };

  const deleteProduct =
    (id) => {
      const updatedProducts =
        products.filter(
          (
            item
          ) =>
            item.id !==
            id
        );

      setProducts(
        updatedProducts
      );

      localStorage.setItem(
        "products",
        JSON.stringify(
          updatedProducts
        )
      );
    };

  const editProduct =
  (item) => {

    setShowForm(
      true
    );

    setProduct(
      item
    );

    setEditingId(
      item.id
    );

    setTimeout(
      () => {
        window.scrollTo({
          top: 0,
          behavior:
            "smooth",
        });
      },
      100
    );
  };

  return (
    <div
      style={{
        minHeight:
          "100vh",
        background:
          "linear-gradient(to bottom, #f8fff4, #edf7e8)",
        padding:
          "40px",
      }}
    >
      <h1
        style={{
          textAlign:
            "center",
          color:
            "#2e7d32",
          marginBottom:
            "30px",
        }}
      >
        Admin Panel
      </h1>
<div
  style={{
    textAlign:
      "center",
    marginBottom:
      "30px",
  }}
>
  <button
    onClick={() =>
      setShowForm(
        !showForm
      )
    }
    style={{
      background:
        "#2e7d32",
      color:
        "white",
      border:
        "none",
      padding:
        "16px 28px",
      borderRadius:
        "18px",
      fontSize:
        "18px",
      fontWeight:
        "bold",
      cursor:
        "pointer",
    }}
  >
    {showForm
      ? "Close Form"
      : "➕ Add Product"}
  </button>
</div>
{showForm && (
      <form
        onSubmit={
          handleSubmit
        }
        style={{
          maxWidth:
            "500px",
          margin:
            "auto",
          backgroundColor:
            "white",
          padding:
            "30px",
          borderRadius:
            "20px",
          boxShadow:
            "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >

        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={
            product.name
          }
          onChange={
            handleChange
          }
          style={
            inputStyle
          }
          required
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={
            product.image
          }
          onChange={
            handleChange
          }
          style={
            inputStyle
          }
          required
        />

        <select
          name="category"
          value={
            product.category
          }
          onChange={
            handleChange
          }
          style={
            inputStyle
          }
          required
        >
          <option value="">
            Select Category
          </option>

          <option>
            Cooking Oils
          </option>

          <option>
            Hair Oils
          </option>

          <option>
            Health Oils
          </option>
        </select>

        <h3>
          Bottle Prices
        </h3>

        {product.sizes.map(
          (
            size,
            index
          ) => (
            <div
              key={
                index
              }
              style={{
                display:
                  "flex",
                gap:
                  "10px",
                marginBottom:
                  "10px",
              }}
            >
              <input
                type="text"
                value={
                  size.label
                }
                readOnly
                style={{
                  flex: 1,
                  padding:
                    "12px",
                  borderRadius:
                    "10px",
                  border:
                    "1px solid #ccc",
                }}
              />

              <input
                type="number"
                placeholder="Price"
                value={
                  size.price
                }
                onChange={(
                  e
                ) => {
                  const updatedSizes =
                    [
                      ...product.sizes,
                    ];

                  updatedSizes[
                    index
                  ].price =
                    e.target.value;

                  setProduct({
                    ...product,
                    sizes:
                      updatedSizes,
                  });
                }}
                style={{
                  flex: 1,
                  padding:
                    "12px",
                  borderRadius:
                    "10px",
                  border:
                    "1px solid #ccc",
                }}
              />
            </div>
          )
        )}

        <label
          style={{
            display:
              "flex",
            gap: "10px",
            marginTop:
              "15px",
          }}
        >
          <input
            type="checkbox"
            name="inStock"
            checked={
              product.inStock
            }
            onChange={
              handleChange
            }
          />
          In Stock
        </label>

        <button
          type="submit"
          style={
            buttonStyle
          }
        >
          {editingId
            ? "Update Product"
            : "Add Product"}
        </button>
      </form>
      )}
      <div
  style={{
    maxWidth:
      "900px",
    margin:
      "40px auto",
  }}
>
  <h2
    style={{
      textAlign:
        "center",
      color:
        "#2e7d32",
    }}
  >
    Existing Products
  </h2>

  {products.map(
    (
      item
    ) => (
      <div
        key={
          item.id
        }
        style={{
          background:
            "white",
          padding:
            "20px",
          borderRadius:
            "20px",
          marginBottom:
            "20px",
          display:
            "flex",
          justifyContent:
  "space-between",
alignItems:
  "center",
          flexWrap:
            "wrap",
          boxShadow:
            "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        <div>
          <h3>
            {
              item.name
            }
          </h3>

          {item.sizes?.map(
            (
              size,
              i
            ) => (
              <p
                key={
                  i
                }
              >
                {
                  size.label
                }{" "}
                - ₹
                {
                  size.price
                }
              </p>
            )
          )}

          <p
            style={{
              color:
                item.inStock
                  ? "green"
                  : "red",
              fontWeight:
                "bold",
            }}
          >
            {item.inStock
              ? "🟢 In Stock"
              : "🔴 Out of Stock"}
          </p>
        </div>

        <div
          style={{
           display:
  "flex",
gap: "10px",
alignItems:
  "center",
marginTop:
  "15px",
          }}
        >
          <button
            onClick={() =>
              editProduct(
                item
              )
            }
            style={{
              background:
                "#ff9800",
              color:
                "white",
              border:
                "none",
            padding:
  "10px 18px",
borderRadius:
  "10px",
cursor:
  "pointer",
fontWeight:
  "bold",
height:
  "45px",
            }}
          >
            ✏ Edit
          </button>

          <button
            onClick={() => {
              const updated =
                products.map(
                  (
                    p
                  ) =>
                    p.id ===
                    item.id
                      ? {
                          ...p,
                          inStock:
                            !p.inStock,
                        }
                      : p
                );

              setProducts(
                updated
              );

              localStorage.setItem(
                "products",
                JSON.stringify(
                  updated
                )
              );
            }}
            style={{
              background:
                item.inStock
                  ? "#d32f2f"
                  : "#2e7d32",
              color:
                "white",
              border:
                "none",
              padding:
                "12px 16px",
              borderRadius:
                "12px",
            }}
          >
            {item.inStock
              ? "Out of Stock"
              : "In Stock"}
          </button>

          <button
            onClick={() =>
              deleteProduct(
                item.id
              )
            }
            style={{
              background:
                "#d32f2f",
              color:
                "white",
              border:
                "none",
              padding:
                "12px 16px",
              borderRadius:
                "12px",
            }}
          >
            ❌ Delete
          </button>
        </div>
      </div>
    )
  )}
</div>
    </div>
  );
}

const inputStyle =
  {
    width: "100%",
    padding:
      "14px",
    marginBottom:
      "15px",
    borderRadius:
      "12px",
    border:
      "1px solid #ccc",
    boxSizing:
      "border-box",
  };

const buttonStyle =
  {
    width: "100%",
    backgroundColor:
      "#2e7d32",
    color: "white",
    border: "none",
    padding:
      "15px",
    borderRadius:
      "12px",
    fontSize:
      "18px",
    cursor:
      "pointer",
    marginTop:
      "20px",
  };

export default Admin;