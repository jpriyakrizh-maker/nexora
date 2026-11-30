import { CATS, PAGES } from '../data/products';

export default function Footer({ go }) {
    return (<footer>
        <div className="w">
            <div className="fg">
                <div>
                    <div className="logo" style={{ fontSize: 16 }}>NEXORA</div>
                    <p style={{ marginTop: 8 }}>Premium products for your everyday lifestyle.</p>
                </div>
                <div>
                    <h4>Shop</h4>{PAGES.map(p => (<a key={p[0]} onClick={() => go(p[0])}>{p[1]}</a>))}</div>
                <div>
                    <h4>Categories</h4>{CATS.map(c => (<a key={c[0]} onClick={() => go("shop", c[0])}>{c[0]}</a>))}</div>
                <div>
                    <h4>Customer Care</h4>
                    <a>Contact Us</a>
                    <a>Shipping Info</a>
                    <a>Returns</a>
                    <a>FAQ</a>
                </div>
                <div>
                    <h4>Contact</h4>
                    <p>nexorastore@gmail.com</p>
                    <p>+91 9345678901</p>
                    <p>San India,MA</p>
                </div>
            </div>
        </div>
    </footer>)
}
