import useCD from '../hooks/useCountdown';

export default function Sale({ go }) {
    const cd = useCD(); return (<div className="sale">
        <small>LIMITED TIME OFFER</small>
        <h2>Summer Sale<br />Up to 40% OFF</h2>
        <p>Don’t miss out on our biggest sale of the season.</p>
        <div className="cd">{cd.map(([l, v]) => (<div key={l + v} className="fl">{String(v).padStart(2, "0")}<small>{l}</small>
        </div>))}</div>
        <button className="btn" onClick={() => go("deals")}>Shop the Sale →</button>
    </div>)
}
