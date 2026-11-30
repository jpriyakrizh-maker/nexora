import {P,money} from '../data/products';
import Ship from '../components/Ship';
import ProductImg from '../components/ProductImg';

export default function Cart({cart,setCart,go,toast}){const items=cart.map(c=>({...P[c.id],q:c.q}));const sub=items.reduce((s,i)=>s+i.price*i.q,0);const ship=sub>99||!sub?0:9.99;
const upd=(id,d)=>setCart(cart.map(c=>c.id===id?{...c,q:c.q+d}:c).filter(c=>c.q>0));
if(!items.length)return (<div className="w" style={{textAlign:"center",padding:"80px 0"}}>
<h2>Your cart is empty</h2>
<p style={{margin:"12px 0 20px",color:"var(--mu)"}}>Add something you love.</p>
<button className="btn" onClick={()=>go("shop")}>Start Shopping</button>
</div>);
return (<div className="w">
<div className="sh">
<h2>Shopping Cart</h2>
</div>
<div className="cart">
<div>{items.map(i=>(<div className="ci" key={i.id}>
<div className="thumb">
<ProductImg p={i}/>
</div>
<div style={{flex:1}}>
<b>{i.name}</b>
<div className="meta">{money(i.price)}</div>
</div>
<span className="q">
<button onClick={()=>upd(i.id,-1)}>−</button>{i.q}<button onClick={()=>upd(i.id,1)}>+</button>
</span>
<b>{money(i.price*i.q)}</b>
</div>))}</div>
<div className="sum">
<Ship sub={sub}/>
<h3 style={{marginTop:14}}>Order Summary</h3>
<div>
<span>Subtotal</span>
<span>{money(sub)}</span>
</div>
<div>
<span>Shipping</span>
<span>{ship?money(ship):"Free"}</span>
</div>
<div>
<b>Total</b>
<b>{money(sub+ship)}</b>
</div>
<input className="in" placeholder="Full name"/>
<input className="in" placeholder="Address"/>
<input className="in" placeholder="Card number (demo)"/>
<button className="btn" style={{width:"100%",margin:0}} onClick={()=>{setCart([]);toast("Order placed! (demo)");go("home")}}>Place Order</button>
</div>
</div>
</div>)}
