import { P, money } from '../data/products';
import Ship from './Ship';
import ProductImg from './ProductImg';

export default function Drawer({ cart, open, close, go }) {
    const it = cart.map(c => ({ ...P[c.id], q: c.q })); const sub = it.reduce((s, i) => s + i.price * i.q, 0);
    return (<div className={"dr" + (open ? " on" : "")}>
        <div className="dv" onClick={close}>
        </div>
        <aside>
            <div className="dh">
                <b>Your Cart ({it.length})</b>
                <button onClick={close}>✕</button>
            </div>
            <Ship sub={sub} />
            <div className="dl">{it.map(i => (<div className="ci" key={i.id}>
                <div className="thumb">
                    <ProductImg p={i} />
                </div>
                <div style={{ flex: 1 }}>
                    <b>{i.name}</b>
                    <div className="meta">{i.q} × {money(i.price)}</div>
                </div>
            </div>))}</div>
            <div className="df">
                <div className="row">
                    <b>Subtotal</b>
                    <b style={{ marginLeft: "auto" }}>{money(sub)}</b>
                </div>
                <button className="btn" style={{ width: "100%", margin: "12px 0 0" }} onClick={() => { close(); go("cart") }}>View Cart</button>
            </div>
        </aside>
    </div>)
}
