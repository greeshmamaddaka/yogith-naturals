import { Link } from "react-router-dom";

function Order() {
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
          "linear-gradient(to bottom, #f8fff4, #edf7e8)",
        padding:
          "20px",
      }}
    >
      <div
        style={{
          background:
            "white",
          padding:
            "40px",
          borderRadius:
            "30px",
          textAlign:
            "center",
          boxShadow:
            "0 10px 30px rgba(0,0,0,0.12)",
          maxWidth:
            "500px",
          width:
            "100%",
        }}
      >
        <h1
          style={{
            color:
              "#166b2f",
            marginBottom:
              "20px",
            fontSize:
              "40px",
          }}
        >
          📦 Ready to
          Order?
        </h1>

        <p
          style={{
            color:
              "#555",
            fontSize:
              "20px",
            lineHeight:
              "1.8",
            marginBottom:
              "35px",
          }}
        >
          Your products
          are waiting 😄
          <br />
          Review your cart
          and place your
          order on
          WhatsApp.
        </p>

        <Link to="/cart">
          <button
            style={{
              background:
                "linear-gradient(90deg,#166b2f,#2e7d32)",
              color:
                "white",
              border:
                "none",
              padding:
                "18px 35px",
              borderRadius:
                "18px",
              fontSize:
                "20px",
              fontWeight:
                "bold",
              cursor:
                "pointer",
              boxShadow:
                "0 8px 20px rgba(46,125,50,0.2)",
            }}
          >
            🛒 Go to Cart
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Order;