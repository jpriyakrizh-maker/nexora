import Sec from '../components/Sec';
import Faq from '../components/Faq';
import Cnt from '../components/Cnt';
import Team from '../components/Team';
import Guides from '../components/Guides';

export default function About({toast,go}){
const VAL=[["💎","Quality first","Every product is tested for materials, build and long-term performance."],["🎨","Design led","Clean, timeless design that fits naturally into everyday life."],["🤝","Customer care","Fast support, easy returns and honest advice, every time."],["🌱","Responsible","Recyclable packaging and partners who share our standards."]];
const STEP=[["01","Curate","We shortlist products from trusted makers and turn most of them down."],["02","Test","Our team uses each product for weeks before it is ever listed."],["03","Deliver","Fast, tracked shipping backed by a 30-day return promise."]];
return (<div>
<div className="ah">
<div className="w">
<div>
<span className="tag">ABOUT NEXORA</span>
<h1>Technology that feels as good as it looks</h1>
<p>We are a small team obsessed with premium gadgets: headphones, watches, speakers and everyday accessories, chosen for quality and designed to last.</p>
<button className="btn" onClick={()=>go("shop")}>Explore the Store</button>
<button className="btn o" onClick={()=>document.getElementById("contact").scrollIntoView({behavior:"smooth"})}>Contact Us</button>
</div>
<div className="aimg">
<span className="fc a">🛡️ 2-year warranty</span>
<span className="fc b">🚚 Free shipping over $99</span>
</div>
</div>
<div className="w ahs">
<div className="ast four">
<div>
<b>
<Cnt to={50} suf="K+"/>
</b>Happy buyers</div>
<div>
<b>
<Cnt to={120} suf="+"/>
</b>Products</div>
<div>
<b>4.8★</b>Average rating</div>
<div>
<b>
<Cnt to={30} suf="+"/>
</b>Countries served</div>
</div>
</div>
</div>
<div className="w">
<div className="ab2">
<div>
<span className="tag">OUR STORY</span>
<h2 style={{fontSize:30,margin:"10px 0 14px",letterSpacing:"-.02em"}}>Built on one simple idea</h2>
<p className="tp">Nexora Store began in 2022 with a belief that great technology should look as good as it performs. What started as a handful of carefully chosen headphones has grown into a complete lifestyle range.</p>
<p className="tp">We work only with makers who share our standards for materials, sound and build quality, and we back every order with free shipping over $99, a 2-year warranty and 30-day returns.</p>
</div>
<div className="tl">
<div>
<b>2022</b>Nexora Store founded</div>
<div>
<b>2023</b>10,000 happy customers</div>
<div>
<b>2025</b>Launched the Watch and Buds range</div>
<div>
<b>2026</b>Worldwide shipping opened</div>
</div>
</div>
<Sec t="What We Stand For">
<div className="vl">{VAL.map(v=>(<div className="vc" key={v[1]}>
<span className="e">{v[0]}</span>
<b>{v[1]}</b>
<p>{v[2]}</p>
</div>))}</div>
</Sec>
<Sec t="Meet the Team">
<Team/>
</Sec>
<Sec t="How We Choose Products">
<div className="vl pr3">{STEP.map(v=>(<div className="vc" key={v[1]}>
<span className="n">{v[0]}</span>
<b>{v[1]}</b>
<p>{v[2]}</p>
</div>))}</div>
</Sec>
<div className="brands">
<span>TECHWIRE</span>
<span>GADGETLY</span>
<span>DIGITAL DAILY</span>
<span>SOUNDSCAPE</span>
<span>WEARABLE</span>
</div><Guides />
<div id="contact">
<Sec t="Get in Touch">
<div className="ct">
<div>{[["📧","Email","nexorastore@gmail.com"],["📞","Phone","+91 9345678901"],["📍","Address","123 Nexora Street, San Francisco, CA 94103"],["🕘","Hours","Mon to Sat, 9 AM to 6 PM"]].map(c=>(<div className="cin" key={c[1]}>
<span>{c[0]}</span>
<div>
<small>{c[1]}</small>{c[2]}</div>
</div>))}</div>
<form className="cf" onSubmit={e=>{e.preventDefault();toast("Message sent!");e.target.reset()}}>
<h3 style={{marginBottom:14}}>Send us a message</h3>
<input className="in" required placeholder="Your name"/>
<input className="in" type="email" required placeholder="Email address"/>
<textarea className="in" rows="5" required placeholder="How can we help?">
</textarea>
<button className="btn" style={{margin:0}}>Send Message</button>
</form>
</div>
</Sec>
</div>
<Sec t="FAQ">
<Faq/>
</Sec>
</div>
</div>)}
