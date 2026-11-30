export default function Promo({ go }) {
  // 6th item of each row = optional background image URL
  const B = [
    ["Audio Week", "Up to 30% off headphones & speakers", "Headphones", "linear-gradient(120deg,#08201f,#0b3d3a)", "pa", "https://i.pinimg.com/1200x/76/bc/2d/76bc2d97daa0d89cfb38763102f3b614.jpg"],
    ["Smart Living", "Watches, bands & rings for every day", "Smartwatches", "linear-gradient(120deg,#0e2430,#1d6f6b)", "pw", "https://i.pinimg.com/1200x/36/08/94/360894b8064c7f55780fba046154e69a.jpg"],
  ];

  return (
    <div className="pro">
      {B.map((b) => (
        <div
          className={"pb " + (b[5] ? "pu" : b[4])}
          key={b[0]}
          style={{
            background: b[3],
            ...(b[5]
              ? {
                  backgroundImage: `linear-gradient(90deg,rgba(7,13,16,.85),rgba(7,13,16,.15)),url("${b[5]}")`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }
              : {}),
          }}
          onClick={() => go("shop", b[2])}
        >
          {b[4] === "pw" && !b[5] && (
            <svg className="wa" viewBox="0 0 300 260">
              <defs>
                <linearGradient id="wg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#1d5a52" />
                  <stop offset="1" stopColor="#0a1517" />
                </linearGradient>
              </defs>
              <rect x="105" y="0" width="90" height="260" rx="20" fill="#06141a" opacity=".85" />
              <rect x="70" y="60" width="160" height="140" rx="38" fill="url(#wg)" stroke="#e8f78a" strokeWidth="4" />
              <rect x="82" y="72" width="136" height="116" rx="28" fill="#06141a" />
              <circle cx="150" cy="130" r="40" fill="none" stroke="#4fd9b0" strokeWidth="5" />
              <path d="M150 130V104M150 130L168 140" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
              <rect x="226" y="108" width="8" height="26" rx="3" fill="#e8f78a" />
            </svg>
          )}
          <small>NEW SEASON</small>
          <h3>{b[0]}</h3>
          <p>{b[1]}</p>
          <span className="btn">Explore →</span>
        </div>
      ))}
    </div>
  );
}