import { useId, useState } from "react";

export default function PinholeDemo() {
  const [size, setSize] = useState(12);
  const inputId = useId();
  // Equal object/film distances: a ray through height h hits the screen at 2h.
  const h = size / 2;
  const rays = [-h, 0, h];
  const brightness = (size / 30) ** 2;
  return (
    <section className="pinhole-demo" aria-label="바늘구멍 크기 실험">
      <div className="demo-heading"><h3>구멍의 크기를 바꿔 보자</h3><p>구멍이 커질수록 더 많은 빛이 들어오고 빛점은 넓어진다.</p></div>
      <svg viewBox="0 0 360 205" role="img" aria-label={`구멍 크기 ${size}, 화면에서 빛점의 너비는 ${size * 2}`}>
        <rect x="180" y="24" width="144" height="152" rx="3" fill="#f1ede3" stroke="#c4bdae"/>
        <path d={`M36 100 L180 ${100-h} L324 ${100-2*h} L324 ${100+2*h} L180 ${100+h} Z`} fill="#d69a3e" fillOpacity=".22"/>
        {rays.map((v) => <path key={v} d={`M36 100 L180 ${100+v} L324 ${100+2*v}`} fill="none" stroke="#b66d21" strokeWidth="1.5"/>)}
        <path d={`M180 24 V${100-h} M180 ${100+h} V176`} fill="none" stroke="#282820" strokeWidth="6"/>
        <path d="M324 24 V176" stroke="#9c9a90" strokeWidth="5"/>
        <path d={`M324 ${100-2*h} V${100+2*h}`} stroke="#c77c23" strokeWidth="7" strokeLinecap="round"/>
        <circle cx="36" cy="100" r="4" fill="#b66d21"/>
        <g fill="#49483e" fontSize="12" textAnchor="middle">
          <text x="36" y="193">물체의 한 점</text><text x="180" y="193">구멍</text><text x="324" y="193">스크린</text>
        </g>
      </svg>
      <div className="demo-control">
        <label htmlFor={inputId}>구멍의 상대 크기</label><output htmlFor={inputId}>{size}</output>
        <input id={inputId} type="range" min="3" max="30" step="1" value={size} onChange={(event) => setSize(Number(event.currentTarget.value))}/>
      </div>
      <div className="demo-results" aria-live="polite">
        <div><span>상대 밝기</span><div className="demo-meter"><i style={{ width: `${brightness * 100}%` }}/></div><strong>{Math.round(brightness * 100)}%</strong></div>
        <div><span>빛점의 상대 너비</span><div className="demo-meter"><i style={{ width: `${size / 30 * 100}%` }}/></div><strong>{size * 2}</strong></div>
      </div>
      <p className="demo-note">최대 구멍의 밝기를 100%로 둔 기하광학 모형이며, 회절은 제외했다.</p>
    </section>
  );
}
