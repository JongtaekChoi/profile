import { useState } from "react";

const shapes = {
  circle: { label: "원형", path: "M -50 0 A 50 50 0 1 0 50 0 A 50 50 0 1 0 -50 0 Z" },
  hexagon: { label: "육각형", path: "M 0 -50 L 43.3 -25 L 43.3 25 L 0 50 L -43.3 25 L -43.3 -25 Z" },
  heart: { label: "하트", path: "M 0 48 C -12 36 -50 7 -50 -18 C -50 -51 -12 -59 0 -30 C 12 -59 50 -51 50 -18 C 50 7 12 36 0 48 Z" },
  triangle: { label: "삼각형", path: "M 0 -50 L 45 40 L -45 40 Z" },
} as const;

type Shape = keyof typeof shapes;
const shapeKeys = Object.keys(shapes) as Shape[];

export default function BokehDemo() {
  const [shape, setShape] = useState<Shape>("heart");
  const [opening, setOpening] = useState(80);
  const [offset, setOffset] = useState(-50);
  const scale = opening / 100;
  const lensX = 115;
  const focusX = 224;
  const axisY = 73;
  const sensorX = focusX + offset * 0.8;
  const radius = 48 * scale;
  const signedFactor = (focusX - sensorX) / (focusX - lensX);
  const imageScale = scale * signedFactor;
  const spotSize = Math.abs(imageScale) * 100;
  const extent = radius * signedFactor;
  const path = shapes[shape].path;

  return (
    <section className="bokeh-demo" aria-label="조리개와 보케 시뮬레이션">
      <div className="bokeh-panels">
        <figure>
          <svg viewBox="0 0 320 165" role="img" aria-label="광원에서 렌즈를 거쳐 초점으로 모이는 빛과 센서 위치">
            <rect width="320" height="165" rx="8" fill="#17212b" />
            <line x1="15" y1={axisY} x2="307" y2={axisY} stroke="#535d66" strokeDasharray="4 4" />
            <path d={`M 23 ${axisY} L ${lensX} ${axisY-radius} L ${focusX} ${axisY} L ${lensX} ${axisY+radius} Z`} fill="#ffce78" fillOpacity=".12" />
            {[-1, -.5, 0, .5, 1].map((v) => {
              const y = axisY + v * radius;
              const endY = axisY + (y-axisY)*(focusX-305)/(focusX-lensX);
              return <path key={v} d={`M 23 ${axisY} L ${lensX} ${y} L ${focusX} ${axisY} L 305 ${endY}`} fill="none" stroke="#ffd17c" strokeWidth="1.3" strokeOpacity=".8" />;
            })}
            <path d="M115 11 Q145 73 115 135 Q85 73 115 11Z" fill="#8ec9e7" fillOpacity=".22" stroke="#95cde7" />
            <path d={`M ${lensX} 9 V ${axisY-radius} M ${lensX} ${axisY+radius} V 137`} stroke="#c8d0d8" strokeWidth="5" />
            <line x1={sensorX} y1="18" x2={sensorX} y2="132" stroke="#f5f5ed" strokeWidth="2" />
            <line x1={sensorX} y1={axisY-Math.abs(extent)} x2={sensorX} y2={axisY+Math.abs(extent)} stroke="#ffd17c" strokeWidth="5" strokeLinecap="round" />
            <circle cx="23" cy={axisY} r="4" fill="#ffe2a1" />
            <circle cx={focusX} cy={axisY} r="3" fill="#ffcb78" />
            <g fill="#dce4e9" fontSize="11" textAnchor="middle">
              <text x="23" y="151">광원</text><text x="115" y="151">렌즈·조리개</text>
              <text x={focusX} y="151">초점</text><text x={sensorX} y="13">센서</text>
            </g>
          </svg>
          <figcaption>빛이 모이는 경로 (옆에서 본 모식도)</figcaption>
        </figure>
        <figure>
          <svg viewBox="0 0 320 165" role="img" aria-label={`${shapes[shape].label} 조리개와 센서의 빛점`}>
            <rect width="320" height="165" rx="8" fill="#17212b" />
            <circle cx="78" cy="74" r="56" fill="#35424d" stroke="#71818e" />
            <path d={path} transform={`translate(78 74) scale(${scale})`} fill="#ffd17c" />
            <path d="M141 74 H173 M166 68 L173 74 L166 80" stroke="#a5b3be" strokeWidth="1.5" fill="none" />
            <rect x="188" y="18" width="112" height="112" rx="7" fill="#0d151e" stroke="#506171" />
            {offset === 0 ? <circle cx="244" cy="74" r="2.2" fill="#fff6dc" /> :
              <path d={path} transform={`translate(244 74) scale(${imageScale})`} fill="#ffd17c" stroke="#ffe0a1" strokeWidth={spotSize < 3 ? 4 : 1} />}
            <g fill="#dce4e9" fontSize="11" textAnchor="middle"><text x="78" y="151">조리개 모양</text><text x="244" y="151">센서 위의 빛점</text></g>
          </svg>
          <figcaption>조리개와 흐려진 빛점 (정면 모식도)</figcaption>
        </figure>
      </div>
      <fieldset className="bokeh-shapes">
        <legend>조리개 모양</legend>
        {shapeKeys.map(key => <button key={key} type="button" aria-pressed={shape === key} onClick={() => setShape(key)}>{shapes[key].label}</button>)}
      </fieldset>
      <label className="bokeh-slider">
        <span>조리개 개방 정도 <strong>{opening}%</strong></span>
        <input type="range" min="20" max="100" step="5" value={opening} onChange={e => setOpening(Number(e.target.value))} />
      </label>
      <label className="bokeh-slider">
        <span>센서 위치 <strong>{offset === 0 ? "초점과 일치" : offset < 0 ? "초점보다 앞" : "초점보다 뒤"}</strong></span>
        <input type="range" min="-100" max="100" step="5" value={offset} onChange={e => setOffset(Number(e.target.value))} />
        <span className="bokeh-range-end"><small>앞</small><small>초점</small><small>뒤</small></span>
      </label>
      <button type="button" className="bokeh-reset" onClick={() => setOffset(0)}>초점 맞추기</button>
      <p className="bokeh-note" aria-live="polite">{offset === 0 ? "모양과 관계없이 빛이 한 점에 모인다." : "센서에 닿는 빛의 단면이 조리개를 닮는다."}</p>
      <p className="bokeh-note">이상적인 얇은 렌즈와 점광원을 가정한 모형. 실제 렌즈의 회절, 밝기, 수차와 주변부 빛의 차단은 반영하지 않았다. 옆 그림의 빛 다발은 모양에 관계없이 단순화하여 표시했다.</p>
    </section>
  );
}
