import { Link } from "react-router-dom";

function Navbar({ cart = [] }) {
  const isMobile =
    window.innerWidth < 768;

  return (
    <>
      {/* Top Navbar */}
      <nav
        style={{
          background:
            "linear-gradient(90deg,#166b2f,#2e7d32)",
          margin:
            isMobile
              ? "10px"
              : "20px",
          borderRadius:
            "25px",
          padding:
            isMobile
              ? "16px 22px"
              : "18px 40px",
          display:
            "flex",
          justifyContent:
            "space-between",
          alignItems:
            "center",
          boxShadow:
            "0 8px 20px rgba(0,0,0,0.15)",
        }}
      >
        <h2
          style={{
            color:
              "white",
            margin: 0,
            fontSize:
              isMobile
                ? "24px"
                : "34px",
            fontFamily:
              "Georgia, serif",
          }}
        >
          🌿 Yogith
          Naturals
        </h2>

        {!isMobile && (
          <div
            style={{
              display:
                "flex",
              gap: "25px",
            }}
          >
            <Link
              to="/"
              style={
                linkStyle
              }
            >
              Home
            </Link>

            <Link
              to="/products"
              style={
                linkStyle
              }
            >
              Products
            </Link>

            <Link
              to="/cart"
              style={
                linkStyle
              }
            >
              Cart (
              {cart.length})
            </Link>

            <Link
              to="/cart"
              style={
                linkStyle
              }
            >
              Order
            </Link>
          </div>
        )}
      </nav>

      {/* Mobile Bottom Bar */}
      {isMobile && (
        <div
          style={{
            position:
              "fixed",
            bottom: 0,
            left: 0,
            width: "100%",
            background:
              "#166b2f",
            display:
              "flex",
            justifyContent:
              "space-around",
            padding:
              "12px 0",
            zIndex:
              9999,
            boxShadow:
              "0 -4px 15px rgba(0,0,0,0.15)",
            borderTopLeftRadius:
              "20px",
            borderTopRightRadius:
              "20px",
          }}
        >
          <Link
            to="/"
            style={
              bottomStyle
            }
          >
            🏠
            <span>
              Home
            </span>
          </Link>

          <Link
            to="/products"
            style={
              bottomStyle
            }
          >
            🌿
            <span>
              Products
            </span>
          </Link>

          <Link
            to="/cart"
            style={
              bottomStyle
            }
          >
            🛒
            <span>
              Cart (
              {
                cart.length
              }
              )
            </span>
          </Link>

          <Link
            to="/cart"
            style={
              bottomStyle
            }
          >
            📦
            <span>
              Order
            </span>
          </Link>
        </div>
      )}
    </>
  );
}

const linkStyle = {
  color: "white",
  textDecoration:
    "none",
  fontWeight:
    "bold",
  fontSize: "18px",
};

const bottomStyle = {
  color: "white",
  textDecoration:
    "none",
  display:
    "flex",
  flexDirection:
    "column",
  alignItems:
    "center",
  fontSize:
    "13px",
  fontWeight:
    "bold",
};

export default Navbar;