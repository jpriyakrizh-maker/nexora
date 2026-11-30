import Sec from './Sec';

export default function Guides() {
  // Row: [emoji, title, read time, IMAGE URL]
  const G = [
    ["🎧", "How to choose noise-cancelling headphones", "5 min read", "https://i.pinimg.com/736x/07/fa/22/07fa225995d59c5b3e1c7f97517aea8f.jpg"],
    ["⌚", "Smartwatch buying guide for 2026", "7 min read", "https://i.pinimg.com/736x/80/a9/07/80a90723096653f54205fbaaf7141763.jpg"],
    ["🔋", "5 simple ways to extend your battery life", "4 min read", "https://i.pinimg.com/736x/9b/4d/63/9b4d63c6d39235567cd3e12c43591ffd.jpg"],
  ];

  return (
    <Sec t="Tech Guides">
      <div className="gd">
        {G.map((g) => (
          <div className="gc" key={g[1]}>
            <span className="e" style={g[3] ? { padding: 0, overflow: "hidden" } : undefined}>
              {g[3] ? (
                <img src={g[3]} alt={g[1]} style={{ width: "100%", height: 170, objectFit: "cover", display: "block" }} />
              ) : (
                g[0]
              )}
            </span>
            <b>{g[1]}</b>
            <p>{g[2]} · Nexora Journal</p>
          </div>
        ))}
      </div>
    </Sec>
  );
}