import { useState } from 'react';

export default function Faq() {
    const [o, setO] = useState(0); const F = [["How long does shipping take?", "Orders ship within 24 hours and arrive in 3 to 5 business days. Free shipping on orders over $99."], ["What is your return policy?", "You can return any item within 30 days in its original condition for a full refund."], ["Do products come with a warranty?", "Yes, every Nexora product includes a 2-year manufacturer warranty."], ["Is my payment secure?", "All payments are encrypted and processed through trusted gateways."], ["How can I track my order?", "You will receive a tracking link by email as soon as your order ships."]];
    return (<div className="faq">{F.map((f, i) => (<div key={i} className="fq" onClick={() => setO(o === i ? -1 : i)}>
        <b>{f[0]}<span>{o === i ? "−" : "+"}</span>
        </b>{o === i && (<p>{f[1]}</p>)}</div>))}</div>)
}
