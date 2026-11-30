import { money } from '../data/products';
import ProductImg from './ProductImg';

export default function Card({ p, go, add, bar }) {
    return (<div className="card" onClick={() => go("product", p.id)}>{p.old > 0 && (<span className="badge">-{Math.round((1 - p.price / p.old) * 100)}%</span>)}<div className="thumb">
        <ProductImg p={p} />
        <span className="qv">QUICK VIEW</span>
    </div>
        <div className="meta">
            <span className="st">★</span> {p.rate} ({p.rev})</div>
        <div className="nm">{p.name}</div>{bar && (<>
            <div className="pg">
                <i style={{ width: (35 + p.id * 9 % 60) + "%" }} />
            </div>
            <div className="meta" style={{ marginBottom: 6 }}>{35 + p.id * 9 % 60}% claimed</div>
        </>)}<div className="row">
            <b>{money(p.price)}</b>{p.old > 0 && (<s>{money(p.old)}</s>)}<button className="add" onClick={e => { e.stopPropagation(); add(p.id) }}>🛒</button>
        </div>
    </div>)
}
