import { useState } from 'react';

export default function Team() {
  const [a, setA] = useState(0);
  // Row: [name, role, bio, emoji, gradient colours, PHOTO URL]
  const V = [
    ["Aarav Menon", "Founder & CEO", "Started Nexora to make premium tech accessible, with design that lasts.", "👨‍💼", "#0f6b5c,#07201f", "https://i.pinimg.com/736x/08/7d/68/087d681d01ed053ea6ddfbd8c7cf3b67.jpg"],
    ["Diya Raman", "Head of Design", "Shapes every product detail, from the first sketch to the final finish.", "👩‍🎨", "#1a5a6b,#081c24", "https://i.pinimg.com/736x/fa/ff/7e/faff7e5b563ef1d88d9f339ae06f1425.jpg"],
    ["Karthik Iyer", "Product Lead", "Tests and selects every gadget before it earns a place in the store.", "🧑‍💻", "#2c6e49,#0a2016", "https://i.pinimg.com/736x/98/f4/2b/98f42b59c5edfca11bc19dc1ac470220.jpg"],
    ["Meera Joseph", "Customer Care", "Makes sure every order, return and question is handled with care.", "👩‍💼", "#145f5a,#071f26", "https://i.pinimg.com/736x/92/72/83/927283796566a635aa30b3a65fc33b5e.jpg"],
    ["Rohan Das", "Operations", "Keeps shipping fast and stock ready, so your order arrives on time.", "🧑‍🔧", "#0e5663,#061a22", "https://i.pinimg.com/736x/6e/49/98/6e4998363d14689f1f88a7810e56e22d.jpg"],
  ];

  return (
    <div className="xr tm">
      {V.map((r, i) => (
        <div
          key={i}
          className={"xp" + (a === i ? " on" : "")}
          onMouseEnter={() => setA(i)}
          onClick={() => setA(i)}
          style={{
            "--g": r[4],
            ...(r[5]
              ? {
                  backgroundImage: `linear-gradient(180deg,rgba(7,13,16,.1),rgba(7,13,16,.9)),url("${r[5]}")`,
                  backgroundSize: "cover",
                  backgroundPosition: "center top",
                }
              : {}),
          }}
        >
          <span className="xn">0{i + 1}</span>
          <span className="xl">{r[0]}</span>
          {!r[5] && <span className="xe">{r[3]}</span>}
          <div className="xc">
            <small>{r[1]}</small>
            <h3>{r[0]}</h3>
            <p style={{ color: "#cfe4de", maxWidth: 460 }}>{r[2]}</p>
          </div>
        </div>
      ))}
    </div>
  );
}