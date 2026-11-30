import { useState } from 'react';
import { money } from '../data/products';
import ProductImg from './ProductImg';

export default function Carousel({ items, go, add }) {
    const [a, setA] = useState(2); const n = items.length; const h = Math.floor(n / 2); const mv = d => setA((a + d + n) % n); const p = items[a];
    return (<div>
        <div className="csr">{items.map((it, i) => {
            const d = ((i - a + n + h) % n) - h; const ad = Math.abs(d);
            return (<div key={it.id} className={"cs" + (d === 0 ? " c" : "")} onClick={() => setA(i)} style={{ transform: `translate(-50%,-50%) translateX(calc(var(--sp) * ${d})) scale(${d === 0 ? 1 : ad === 1 ? .62 : .42})`, opacity: ad > 2 ? 0 : ad === 2 ? .55 : ad === 1 ? .85 : 1, zIndex: 10 - ad, pointerEvents: ad > 2 ? "none" : "auto" }}>
                <ProductImg p={it} />
            </div>)
        })}<div className="ic2" style={a % 2 ? { left: "24px" } : { right: "24px" }}>
                <small>0{a + 1}</small>
                <small>BESTSELLER COLLECTION</small>
                <h4>{p.name}</h4>
                <p>★ {p.rate} · {money(p.price)}</p>
                <div className="row2">
                    <a onClick={() => go("product", p.id)}>DISCOVER →</a>
                    <a onClick={() => add(p.id)}>ADD 🛒</a>
                </div>
            </div>
        </div>
    </div>)
}
