import { Link } from "react-router-dom";
import heroOil from "../assets/rightside1.jpg";

function Home() {
  const isMobile =
    window.innerWidth < 768;

  return (
    <div
      style={{
        minHeight:
          "100vh",

        background:
          "linear-gradient(135deg,#fdfcf7 0%,#f3f8ed 35%,#fbfaf5 70%,#edf6e8 100%)",

        backgroundImage: `
radial-gradient(circle at top right, rgba(139,195,74,0.10), transparent 22%),
radial-gradient(circle at bottom left, rgba(76,175,80,0.08), transparent 20%)
`,

        padding:
          isMobile
            ? "20px"
            : "40px 60px",

        position:
          "relative",

        overflow:
          "hidden",
      }}
    >
      {/* Leaf Decorations */}
      <div
        style={{
          position:
            "absolute",
          top: "120px",
          left: "-20px",
          fontSize:
            "120px",
          opacity:
            "0.04",
        }}
      >
        🌿
      </div>

      <div
        style={{
          position:
            "absolute",
          top: "100px",
          right:
            "-20px",
          fontSize:
            "120px",
          opacity:
            "0.04",
        }}
      >
        🌿
      </div>

      {/* Hero Section */}
      <div
        style={{
          display:
            "flex",

          flexDirection:
            window.innerWidth <
            1100
              ? "column"
              : "row",

          alignItems:
            "center",

          justifyContent:
            "space-between",

          gap:
            "40px",

          minHeight:
            "80vh",
        }}
      >
        {/* Left */}
        <div
          style={{
            flex: 1,
            textAlign:
              isMobile
                ? "center"
                : "left",
          }}
        >
          <div
            style={{
              display:
                "inline-block",

              background:
                "#edf5e6",

              padding:
                "12px 24px",

              borderRadius:
                "40px",

              color:
                "#1b5e20",

              fontWeight:
                "bold",

              marginBottom:
                "25px",
            }}
          >
            🌿 100%
            Pure &
            Natural
          </div>

          <h1
            style={{
              fontSize:
                isMobile
                  ? "64px"
                  : "92px",

              lineHeight:
                "0.95",

              margin: 0,

              fontFamily:
                "Georgia, serif",
            }}
          >
            <span
              style={{
                color:
                  "#166b2f",
              }}
            >
              Yogith
            </span>

            <br />

            <span
              style={{
                color:
                  "#7a4b2c",
              }}
            >
              Naturals
            </span>
          </h1>

          <h2
            style={{
              color:
                "#166b2f",

              fontSize:
                isMobile
                  ? "28px"
                  : "40px",

              marginTop:
                "20px",
            }}
          >
            Pure &
            Natural Oils
          </h2>

          <p
            style={{
              color:
                "#555",

              fontSize:
                isMobile
                  ? "18px"
                  : "24px",

              lineHeight:
                "1.8",

              maxWidth:
                "650px",

              margin:
                isMobile
                  ? "0 auto"
                  : "0",
            }}
          >
            Premium
            quality
            natural oils
            delivered
            directly to
            your doorstep.
            Healthy,
            fresh and
            trusted for
            every family.
          </p>

          <Link
            to="/products"
          >
            <button
              style={{
                background:
                  "linear-gradient(90deg,#166b2f,#2e7d32)",

                color:
                  "white",

                border:
                  "none",

                padding:
                  "18px 42px",

                borderRadius:
                  "18px",

                fontSize:
                  "22px",

                fontWeight:
                  "bold",

                cursor:
                  "pointer",

                marginTop:
                  "20px",

                boxShadow:
                  "0 10px 25px rgba(46,125,50,0.2)",
              }}
            >
              🛍 Shop
              Now
            </button>
          </Link>
          <div
  style={{
    display: "grid",
    gridTemplateColumns:
      "1fr 1fr",
    gap: "18px",
    marginTop: "35px",
    maxWidth: "520px",
  }}
>
  {[
    {
      icon: "🌿",
      title:
        "100% Natural",
    },
    {
      icon: "🧪",
      title:
        "No Chemicals",
    },
    {
      icon: "💧",
      title:
        "Cold Pressed",
    },
    {
      icon: "❤️",
      title:
        "Healthy Choice",
    },
  ].map(
    (
      item,
      index
    ) => (
      <div
        key={index}
        style={{
          display:
            "flex",
          alignItems:
            "center",
          gap: "14px",
          background:
            "rgba(255,255,255,0.7)",
          padding:
            "16px",
          borderRadius:
            "22px",
          boxShadow:
            "0 4px 12px rgba(0,0,0,0.05)",
        }}
      >
        <div
          style={{
            width:
              "52px",
            height:
              "52px",
            borderRadius:
              "50%",
            background:
              "#eef7e8",
            display:
              "flex",
            alignItems:
              "center",
            justifyContent:
              "center",
            fontSize:
              "24px",
          }}
        >
          {
            item.icon
          }
        </div>

        <h4
          style={{
            margin: 0,
            color:
              "#166b2f",
            fontSize:
              "17px",
          }}
        >
          {
            item.title
          }
        </h4>
      </div>
    )
  )}
</div>
        </div>

        {/* Right Image */}
        <div
          style={{
            flex: 1,

            display:
              "flex",

            justifyContent:
              "center",
          }}
        >
          <img
            src={heroOil}
            alt="Natural Oils"
            style={{
              width:
                "100%",

              maxWidth:
                window.innerWidth <
                1100
                  ? "500px"
                  : "620px",

              height:
                window.innerWidth <
                1100
                  ? "380px"
                  : "520px",

              borderRadius:
                "45px",

              objectFit:
                "cover",

              background:
                "white",

              padding:
                "12px",

              boxShadow:
                "0 12px 35px rgba(0,0,0,0.10)",
            }}
          />
        </div>
      </div>
      {/* Bottom Feature Cards */}
<div
  style={{
    marginTop: "60px",
    display: "grid",
    gridTemplateColumns:
      isMobile
        ? "1fr 1fr"
        : "repeat(4,1fr)",
    gap: "22px",
  }}
>
  {[
    {
      icon: "🚚",
      title:
        "Free Delivery",
      desc:
        "Fast delivery to your doorstep",
    },
    {
      icon: "🛡️",
      title:
        "Trusted Quality",
      desc:
        "Premium oils with best quality",
    },
    {
      icon: "👨‍👩‍👧",
      title:
        "Trusted by Families",
      desc:
        "Loved and trusted by many families",
    },
    {
      icon: "🌿",
      title:
        "Pure & Natural",
      desc:
        "Healthy and chemical-free oils",
    },
  ].map(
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
            "rgba(255,255,255,0.85)",
          borderRadius:
            "30px",
          padding:
            "28px 22px",
          textAlign:
            "center",
          boxShadow:
            "0 8px 24px rgba(0,0,0,0.06)",
          border:
            "1px solid rgba(0,0,0,0.04)",
        }}
      >
        <div
          style={{
            width:
              "75px",
            height:
              "75px",
            borderRadius:
              "50%",
            background:
              "#eef7e8",
            display:
              "flex",
            alignItems:
              "center",
            justifyContent:
              "center",
            margin:
              "0 auto 16px",
            fontSize:
              "34px",
          }}
        >
          {
            item.icon
          }
        </div>

        <h3
          style={{
            color:
              "#166b2f",
            marginBottom:
              "10px",
            fontSize:
              "22px",
          }}
        >
          {
            item.title
          }
        </h3>

        <p
          style={{
            color:
              "#666",
            lineHeight:
              "1.7",
            margin: 0,
          }}
        >
          {
            item.desc
          }
        </p>
      </div>
    )
  )}
</div>
      

      {/* Footer */}
      <div
        style={{
          marginTop:
            "70px",

          background:
            "linear-gradient(135deg,#0d4d1f,#166b2f)",

          borderRadius:
            "35px",

          padding:
            isMobile
              ? "30px 20px"
              : "45px",

          color:
            "white",
        }}
      >
        <h2
          style={{
            textAlign:
              "center",

            marginBottom:
              "30px",

            fontSize:
              isMobile
                ? "30px"
                : "42px",
          }}
        >
          🌿 Yogith
          Naturals
        </h2>

        <div
          style={{
            display:
              "flex",

            flexDirection:
              window.innerWidth <
              1100
                ? "column"
                : "row",

            justifyContent:
              "space-between",

            gap:
              "30px",
          }}
        >
          <div
            style={{
              flex: 1,
            }}
          >
            <h3>
              📍 Address
            </h3>

            <p
              style={{
                lineHeight:
                  "1.8",
              }}
            >
              D.No:
              12-837,
              <br />
              Near Aman
              Urdu School,
              <br />
              Ashok Nagar,
              <br />
              Anantapur,
              <br />
              Andhra Pradesh -
              515001
            </p>
          </div>

          <div
            style={{
              flex: 1,
            }}
          >
            <h3>
              📞 Contact
            </h3>

            <p>
              Phone:
              8328355730
            </p>

            <p>
              WhatsApp:
              8328355730
            </p>
          </div>

          <div
            style={{
              flex: 1,
            }}
          >
            <h3>
              ⚡ Quick
              Actions
            </h3>

            <div
              style={{
                display:
                  "flex",

                flexDirection:
                  "column",

                gap:
                  "10px",
              }}
            >
              <a
                href="tel:8328355730"
                style={
                  footerBtn
                }
              >
                📞 Call
                Now
              </a>

              <a
                href="https://wa.me/918328355730"
                target="_blank"
                rel="noreferrer"
                style={
                  footerBtn
                }
              >
                💬 WhatsApp
                Us
              </a>
              <a
  href="https://maps.google.com/?q=D.No:12-837,Near Aman Urdu School,Ashok Nagar,Anantapur,Andhra Pradesh,515001"
  target="_blank"
  rel="noreferrer"
  style={
    footerBtn
  }
>
  📍 Get
  Directions
</a>
            </div>
          </div>
        </div>

        <hr
          style={{
            margin:
              "30px 0 20px",

            border:
              "1px solid rgba(255,255,255,0.2)",
          }}
        />

        <p
          style={{
            textAlign:
              "center",
          }}
        >
          © 2026
          Yogith Naturals |
          Pure &
          Trusted Oils 🌿
        </p>
      </div>
    </div>
  );
}

const footerBtn = {
  background:
    "rgba(255,255,255,0.12)",
  border:
    "1px solid rgba(255,255,255,0.2)",
  padding:
    "12px 18px",
  borderRadius:
    "14px",
  color:
    "white",
  textDecoration:
    "none",
  fontWeight:
    "bold",
  textAlign:
    "center",
};

export default Home;