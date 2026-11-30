import { money } from '../data/products';

export default function Ship({ sub }) {
    const n = Math.max(0, 99 - sub); return (<div className="shp">
        <small>{n > 0 ? "Add " + money(n) + " more for free shipping" : "🎉 You’ve unlocked free shipping"}</small>
        <div className="pg">
            <i style={{ width: Math.min(100, sub / 99 * 100) + "%" }} />
        </div>
    </div>)
}
