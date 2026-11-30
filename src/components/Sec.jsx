
export default function Sec({ t, link, to, go, children }) {
    return (<div>
        <div className="sh">
            <h2>{t}</h2>{link && (<a onClick={() => go(to)}>{link} →</a>)}</div>{children}</div>)
}
