import { useState } from "react";

function Cart({
  cart,
  increaseQuantity,
  decreaseQuantity,
}) {
  const savedCustomer =
    JSON.parse(
      localStorage.getItem(
        "customerDetails"
      )
    ) || {};

  const [showForm,
  setShowForm] =
    useState(false);

  const [customer,
  setCustomer] =
    useState({
      name:
        savedCustomer.name ||
        "",
      phone:
        savedCustomer.phone ||
        "",
      address:
        savedCustomer.address ||
        "",
      city:
        savedCustomer.city ||
        "",
      pincode:
        savedCustomer.pincode ||
        "",
      notes:
        savedCustomer.notes ||
        "",
    });

  const totalPrice =
    cart.reduce(
      (
        total,
        item
      ) =>
        total +
        item.price *
          item.quantity,
      0
    );

  const handleChange =
    (e) => {
      setCustomer({
        ...customer,
        [e.target.name]:
          e.target.value,
      });
    };

  const confirmOrder =
    () => {
      if (
        !customer.name
      ) {
        alert(
          "Please enter your name 😄"
        );
        return;
      }

      if (
        !/^\d{10}$/.test(
          customer.phone
        )
      ) {
        alert(
          "Please enter valid 10 digit phone number"
        );
        return;
      }

      if (
        !customer.address
      ) {
        alert(
          "Please enter address"
        );
        return;
      }

      if (
        !customer.city
      ) {
        alert(
          "Please enter city / village"
        );
        return;
      }

      if (
        !customer.pincode
      ) {
        alert(
          "Please enter pincode"
        );
        return;
      }

      localStorage.setItem(
        "customerDetails",
        JSON.stringify(
          customer
        )
      );
const message =
  `*Yogith Naturals Order*%0A%0A` +
  `*Customer Details*%0A%0A` +
  `Name: ${customer.name}%0A` +
  `Phone: ${customer.phone}%0A%0A` +

  `*Delivery Address*%0A` +
  `${customer.address}%0A` +
  `${customer.city}%0A` +
  `Pincode: ${customer.pincode}%0A%0A` +

  `*Order Items*%0A%0A` +
  cart
    .map(
      (item) =>
        `- ${item.name} (${item.selectedSize?.label}) x ${item.quantity} = Rs.${item.price * item.quantity}`
    )
    .join("%0A") +

  `%0A%0A*Total Amount:* Rs.${totalPrice}%0A%0A` +

  `Notes: ${
    customer.notes ||
    "None"
  }%0A%0A` +

  `Please confirm availability. Thank you.`;

      alert(
        "Redirecting to WhatsApp "
      );

      window.open(
        `https://wa.me/918328355730?text=${message}`,
        "_blank"
      );
    };

  return (
    <div
      style={{
        minHeight:
          "100vh",
        background:
          "#f8fff4",
        padding:
          "25px",
        paddingBottom:
          "120px",
      }}
    >
      <h1
        style={{
          textAlign:
            "center",
          color:
            "#166b2f",
        }}
      >
        🛒 Review Your
        Order
      </h1>

      {cart.length ===
      0 ? (
        <h2
          style={{
            textAlign:
              "center",
            marginTop:
              "100px",
          }}
        >
          Your cart is
          waiting 😄
        </h2>
      ) : (
        <>
          {cart.map(
            (
              item,
              index
            ) => (
              <div
                key={
                  index
                }
                style={{
                  background:
                    "white",
                  margin:
                    "20px auto",
                  borderRadius:
                    "20px",
                  padding:
                    "20px",
                  maxWidth:
                    "850px",
                  display:
                    "flex",
                  justifyContent:
                    "space-between",
                  alignItems:
                    "center",
                  flexWrap:
                    "wrap",
                }}
              >
                <div>
                  <h3>
                    {
                      item.name
                    }
                  </h3>

                  <p>
                    {
                      item
                        .selectedSize
                        ?.label
                    }
                  </p>

                  <h4>
                    ₹
                    {
                      item.price
                    }
                  </h4>
                </div>

                <div
                  style={{
                    display:
                      "flex",
                    gap: "12px",
                    alignItems:
                      "center",
                  }}
                >
                  <button
                    onClick={() =>
                      decreaseQuantity(
                        item.id,
                        item
                          .selectedSize
                          ?.label
                      )
                    }
                    style={
                      qtyBtn
                    }
                  >
                    −
                  </button>

                  <h3>
                    {
                      item.quantity
                    }
                  </h3>

                  <button
                    onClick={() =>
                      increaseQuantity(
                        item.id,
                        item
                          .selectedSize
                          ?.label
                      )
                    }
                    style={
                      qtyBtn
                    }
                  >
                    +
                  </button>
                </div>
              </div>
            )
          )}

          {/* Bottom */}
          <div
            style={{
              position:
                "fixed",
              bottom:
                "20px",
              left: "50%",
              transform:
                "translateX(-50%)",
              background:
                "white",
              width:
                "92%",
              maxWidth:
                "900px",
              padding:
                "18px 25px",
              borderRadius:
                "22px",
              display:
                "flex",
              justifyContent:
                "space-between",
              alignItems:
                "center",
              boxShadow:
                "0 8px 25px rgba(0,0,0,0.15)",
            }}
          >
            <div>
              <h2>
                ₹
                {
                  totalPrice
                }
              </h2>
              <small>
                Total
              </small>
            </div>

            <button
              onClick={() =>
                setShowForm(
                  true
                )
              }
              style={{
                background:
                  "#25D366",
                color:
                  "white",
                border:
                  "none",
                padding:
                  "16px 28px",
                borderRadius:
                  "18px",
                fontWeight:
                  "bold",
                cursor:
                  "pointer",
              }}
            >
              🟢 Place
              Order
            </button>
          </div>
        </>
      )}

      {/* Popup Form */}
      {showForm && (
        <div
          style={{
            position:
              "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height:
              "100%",
            background:
              "rgba(0,0,0,0.45)",
            display:
              "flex",
            justifyContent:
              "center",
            alignItems:
              "center",
            zIndex:
              9999,
          }}
        >
          <div
            style={{
              background:
                "white",
              padding:
                "30px",
              borderRadius:
                "25px",
              width: "90%",
              maxWidth:
                "450px",
            }}
          >
            <h2>
              Delivery
              Details
            </h2>

            {[
              "name",
              "phone",
              "address",
              "city",
              "pincode",
            ].map(
              (
                field
              ) => (
                <input
                  key={
                    field
                  }
                  type="text"
                  name={
                    field
                  }
                  placeholder={
                    field
                  }
                  value={
                    customer[
                      field
                    ]
                  }
                  onChange={
                    handleChange
                  }
                  style={
                    inputStyle
                  }
                />
              )
            )}

            <textarea
              name="notes"
              placeholder="Notes (optional)"
              value={
                customer.notes
              }
              onChange={
                handleChange
              }
              style={{
                ...inputStyle,
                height:
                  "80px",
              }}
            />

            <div
              style={{
                display:
                  "flex",
                gap: "10px",
              }}
            >
              <button
                onClick={() =>
                  setShowForm(
                    false
                  )
                }
                style={{
                  ...popupBtn,
                  background:
                    "#ccc",
                }}
              >
                Cancel
              </button>

              <button
                onClick={
                  confirmOrder
                }
                style={{
                  ...popupBtn,
                  background:
                    "#25D366",
                  color:
                    "white",
                }}
              >
                Confirm
                Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const qtyBtn = {
  width: "40px",
  height: "40px",
  borderRadius:
    "50%",
  border: "none",
  background:
    "#2e7d32",
  color: "white",
  fontSize: "20px",
  cursor: "pointer",
};

const inputStyle = {
  width: "100%",
  padding: "14px",
  marginBottom:
    "12px",
  borderRadius:
    "12px",
  border:
    "1px solid #ccc",
  boxSizing:
    "border-box",
};

const popupBtn = {
  flex: 1,
  border: "none",
  padding: "14px",
  borderRadius:
    "14px",
  cursor:
    "pointer",
  fontWeight:
    "bold",
};

export default Cart;