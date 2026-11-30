import { money } from '../data/products';
import Sec from './Sec';

export default function Bundles({ add }) {
  // Row: [name, description, price, old price, emoji, [product ids], IMAGE URL]
  const B = [
    ["Commute Pack", "X1 Headphones + Travel Backpack", 249.99, 289.98, "🎧🎒", [0, 5], "https://i.pinimg.com/originals/aa/b3/9a/aab39a9f4b643e8338c885945038dc74.png"],
    ["Fitness Pack", "Fit Pro Watch + Buds 3", 229.99, 269.98, "⌚🎵", [1, 7], "https://i.pinimg.com/736x/9f/6b/5b/9f6b5b8a870a136132fe0bf0ec26900a.jpg"],
    ["Home Audio Pack", "SoundBar+ + Mini Speaker", 219.99, 239.98, "🔊🔊", [3, 9], "https://i.pinimg.com/1200x/7e/b6/1a/7eb61a39c0c4e0dc97bf1ba34bc290a0.jpg"],
  ];

  return (
    <Sec t="Bundle & Save">
      <div className="bn3">
        {B.map((b) => (
          <div className="bn" key={b[0]}>
            <span className="e" style={b[6] ? { padding: 0, overflow: "hidden" } : undefined}>
              {b[6] ? (
                <img src={b[6]} alt={b[0]} style={{ width: "100%", height: 170, objectFit: "cover", display: "block" }} />
              ) : (
                b[4]
              )}
            </span>
            <b>{b[0]}</b>
            <p>{b[1]}</p>
            <div className="row">
              <b>{money(b[2])}</b>
              <s>{money(b[3])}</s>
              <button className="add" style={{ width: "auto", padding: "0 10px" }} onClick={() => b[5].forEach((i) => add(i))}>
                Add
              </button>
            </div>
          </div>
        ))}
      </div>
    </Sec>
  );
}