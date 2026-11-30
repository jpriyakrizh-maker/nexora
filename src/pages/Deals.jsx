import {P} from '../data/products';
import useCD from '../hooks/useCountdown';
import Card from '../components/Card';
import Sale from '../components/Sale';
import Sec from '../components/Sec';
import Promo from '../components/Promo';
import Bundles from '../components/Bundles';
import GlassBanner from '../components/GlassBanner';

export default function Deals({go,add}){const cd=useCD();return (<div className="w">
<div className="tk">
<div>{Array(2).fill(" ★ FREE SHIPPING OVER $99 ★ 30-DAY RETURNS ★ UP TO 40% OFF ★ NEW DROPS EVERY WEEK").join("")}</div>
</div>
<Sale go={go}/>
<Promo go={go}/>
<GlassBanner go={go}/>
<Bundles add={add}/>
<Sec t="Flash Deals">
<div className="grid s">{P.filter(p=>p.old>0).map(p=>(<Card key={p.id} p={p} go={go} add={add} bar={1}/>))}</div>
</Sec>
</div>)}
