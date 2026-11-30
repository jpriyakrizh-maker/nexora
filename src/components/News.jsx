import { useState } from 'react';

export default function News() {
    const [d, setD] = useState(false); return (<div className="news">
        <div>
            <h3>Stay in the Loop</h3>
            <p>Special offers, free giveaways, and once-in-a-lifetime deals.</p>
        </div>
        <form onSubmit={e => { e.preventDefault(); setD(true) }}>
            <input type="email" required placeholder="Enter your email address" />
            <button className="btn" style={{ background: "#06141a", color: "#fff" }}>{d ? "Subscribed ✓" : "Subscribe"}</button>
        </form>
    </div>)
}
