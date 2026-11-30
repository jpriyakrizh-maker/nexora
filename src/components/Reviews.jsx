import { useState } from 'react';

export default function Reviews() {
    const [a, setA] = useState(0);
    // Add a customer photo URL as the 5th item of each row
const V = [
  ["Sarah Johnson", "Headphones", "The quality is outstanding and the design is sleek. Nexora Store is my go-to for tech accessories!", "#0f6b5c,#07201f", "https://i.pinimg.com/736x/08/7d/68/087d681d01ed053ea6ddfbd8c7cf3b67.jpg"],
  ["Michael Chen", "Smartwatches", "Fast shipping, great customer service, and amazing products. Highly recommended!", "#1a5a6b,#081c24", "https://i.pinimg.com/736x/30/d9/07/30d907b409bf930215a6fbaf32024bc1.jpg"],
  ["Emily Davis", "Lifestyle", "I’ve bought multiple items and every single one has exceeded my expectations.", "#2c6e49,#0a2016", "https://i.pinimg.com/736x/d6/07/84/d60784572ab1ac486fed5770bfbd129e.jpg"],
  ["Arjun Kumar", "Headphones", "The headphones sound incredible and the battery lasts for days. Worth every rupee.", "#145f5a,#071f26", "https://i.pinimg.com/736x/b5/d7/ca/b5d7caafe4bf729f4de5c26f8f55668f.jpg"],
  ["Priya Nair", "Smartwatches", "Premium packaging and delivery a day early. The smartwatch is fantastic.", "#3a7d5c,#0c241b", "https://i.pinimg.com/736x/d6/a4/0f/d6a40fecf0d326546a8d06810f32a565.jpg"],
  ["Daniel Brooks", "Support", "Easy returns made me confident to order, and support answered within minutes.", "#0e5663,#061a22", "https://i.pinimg.com/736x/0c/cd/fc/0ccdfcc38ade4d4c3d70b0267cd3c20e.jpg"],
];
    return (<div className="xr">{V.map((r, i) => (<div key={i} className={"xp" + (a === i ? " on" : "")} onMouseEnter={() => setA(i)} onClick={() => setA(i)} style={{ "--g": r[3], ...(r[4] ? { backgroundImage: `linear-gradient(180deg,rgba(7,13,16,.15),rgba(7,13,16,.9)),url("${r[4]}")`, backgroundSize: "cover", backgroundPosition: "center" } : {}) }}>
        <span className="xn">0{i + 1}</span>
        <span className="xl">{r[0]}</span>
        <div className="xc">
            <small>{r[1]}</small>
            <h3>“{r[2]}”</h3>
            <div>
                <span className="st">★★★★★</span> {r[0]} · Verified Buyer</div>
        </div>
    </div>))}</div>)
}
