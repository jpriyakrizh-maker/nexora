import { useState } from 'react';

export default function Tabs() {
    const [t, setT] = useState(0); const N = ["Details", "Specs", "Shipping"];
    return (<div>
        <div className="tb">{N.map((n, i) => (<a key={n} className={t === i ? "on" : ""} onClick={() => setT(i)}>{n}</a>))}<i className="ul" style={{ left: t * 33.333 + "%" }} />
        </div>{t === 0 && (<p className="tp">Premium build, all-day performance and a design made to stand out. Tuned for everyday comfort with a finish that feels as good as it looks.</p>)}{t === 1 && (<table>
            <tbody>{[["Battery", "Up to 40 hours"], ["Connectivity", "Bluetooth 5.3"], ["Warranty", "2 years"], ["Colours", "Mint, Black, Silver"]].map(r => (<tr key={r[0]}>
                <td>{r[0]}</td>
                <td>{r[1]}</td>
            </tr>))}</tbody>
        </table>)}{t === 2 && (<p className="tp">Free shipping on orders over $99. Delivery in 3 to 5 business days. 30-day easy returns on every order.</p>)}</div>)
}
