import {P,CATS} from '../data/products';
import Card from '../components/Card';
import Sale from '../components/Sale';
import Sec from '../components/Sec';
import Reviews from '../components/Reviews';
import Carousel from '../components/Carousel';
import News from '../components/News';

export default function Home({go,add}){const T=[["The quality is outstanding and the design is sleek. Nexora Store is my go-to for tech accessories!","Sarah Johnson"],["Fast shipping, great customer service, and amazing products. Highly recommend!","Michael Chen"],["I’ve bought multiple items and every single one has exceeded my expectations.","Emily Davis"],["The headphones sound incredible and the battery lasts for days. Worth every rupee.","Arjun Kumar"],["Packaging was premium and delivery was a day early. The smartwatch is fantastic.","Priya Nair"],["Easy returns made me confident to order. Support answered within minutes.","Daniel Brooks"]];
return (<div className="w">
<div className="hero" onMouseMove={e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--gx",e.clientX-r.left+"px");e.currentTarget.style.setProperty("--gy",e.clientY-r.top+"px")}}>
<div>
<span className="tag">New Collection 2026</span>
<h1>Elevate Your<br/>
<em>Everyday</em>
</h1>
<p>Premium products. Timeless design. Experience the perfect blend of style and performance.</p>
<button className="btn" onClick={()=>go("shop")}>Shop Now →</button>
<button className="btn o" onClick={()=>go("shop")}>Explore Collection</button>
</div>
</div>
<Sec t="Featured Categories" link="View all categories" to="shop" go={go}>
<div className="cats">{CATS.map(([c,e,im])=>(<div key={c} className="cat" onClick={()=>go("shop",c)}>
<span className="ring">{im?(<img src={im} alt={c}/>):(<span className="e">{e}</span>)}</span>
<b>{c}</b>
<small>{P.filter(p=>p.cat===c).length*6} Products</small>
</div>))}</div>
</Sec>
<Sec t="Best Selling" link="View all products" to="shop" go={go}>
<Carousel items={P.slice(0,7)} go={go} add={add}/>
</Sec>
<Sale go={go}/>
<Sec t="New Arrivals" link="View all new arrivals" to="shop" go={go}>
<div className="grid">{P.slice(6,12).map(p=>(<Card key={p.id} p={p} go={go} add={add}/>))}</div>
</Sec>
<div className="feat">{[["💎","Premium Quality","Carefully selected materials"],["🚚","Free Shipping","On all orders over $99"],["↩️","Easy Returns","30-day easy returns"],["🔒","Secure Payments","100% secure checkout"],["🎧","24/7 Support","Always here to help"]].map(f=>(<div key={f[1]}>{f[0]}<b>{f[1]}</b>{f[2]}</div>))}</div>
<Sec t="What Our Customers Say">
<Reviews/>
</Sec>
<News/>
</div>)}
