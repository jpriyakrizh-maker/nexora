// Paste your sunglasses banner image URL here. Empty = built-in sunglasses artwork.
const IMAGE_URL = "https://i.pinimg.com/1200x/3e/b2/21/3eb22192f2e0f59504954ce0c67919a0.jpg";

export default function GlassBanner({ go }) {
  return (
    <div className="gb">
      {IMAGE_URL ? (
        <img
          src={IMAGE_URL}
          alt="Sunglasses offer"
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            bottom: 0,
            width: "55%",
            height: "100%",
            objectFit: "cover",
            WebkitMaskImage: "linear-gradient(90deg,transparent,#000 35%)",
            maskImage: "linear-gradient(90deg,transparent,#000 35%)",
          }}
        />
      ) : (
        <svg viewBox="0 0 900 300" preserveAspectRatio="xMaxYMid slice">
          <defs>
            <linearGradient id="gbg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#0a3d3a" />
              <stop offset="1" stopColor="#35b88c" />
            </linearGradient>
            <linearGradient id="gln" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#10272a" />
              <stop offset="1" stopColor="#0a1517" />
            </linearGradient>
          </defs>
          <rect width="900" height="300" fill="url(#gbg)" />
          <circle cx="740" cy="40" r="130" fill="#fff" opacity=".07" />
          <circle cx="880" cy="270" r="100" fill="#fff" opacity=".07" />
          <ellipse cx="640" cy="262" rx="190" ry="14" fill="#000" opacity=".25" />
          <g transform="translate(430 96)">
            <g className="gl">
              <path d="M0 24L-60 10M420 24L470 12" stroke="#06141a" strokeWidth="9" strokeLinecap="round" />
              <rect width="185" height="118" rx="52" fill="url(#gln)" stroke="#e8f78a" strokeWidth="4" />
              <rect x="235" width="185" height="118" rx="52" fill="url(#gln)" stroke="#e8f78a" strokeWidth="4" />
              <path d="M185 30Q210 8 235 30" fill="none" stroke="#e8f78a" strokeWidth="6" strokeLinecap="round" />
              <polygon points="34,16 84,16 46,100 20,100" fill="#fff" opacity=".16" />
              <polygon points="269,16 319,16 281,100 255,100" fill="#fff" opacity=".16" />
            </g>
          </g>
        </svg>
      )}
      <div>
        <span className="tag">SHADES SALE</span>
        <h2>
          Flat 30% OFF
          <br />
          on Sunglasses
        </h2>
        <p>UV400 protection and premium frames. Limited stock.</p>
        <button className="btn" onClick={() => go("shop", "Lifestyle")}>
          Shop Shades →
        </button>
      </div>
    </div>
  );
}