import { useId, useState } from "react";

const FOCAL_LENGTH = 15; // cm
const RED = "#ff4848";
const GREEN = "#35e85b";
const LENS_X = 220;
const AXIS = 100;
const XS = 2.5; // diagram units per cm
const YS = 2.3; // diagram units per mm (vertical scale exaggerated)

export default function FocusDemo() {
  const [screen, setScreen] = useState(17);
  const [greenDistance, setGreenDistance] = useState(40);
  const [aperture, setAperture] = useState(40);
  const [spacing, setSpacing] = useState(15);
  const id = useId().replace(/:/g, "");
  const screenX = LENS_X + screen * XS;
  const sources = [-1.5, -0.5, 0.5, 1.5].map((offset, i) => {
    const u = i % 2 === 0 ? 40 : greenDistance;
    const v = FOCAL_LENGTH * u / (u - FOCAL_LENGTH);
    const height = offset * spacing;
    const imageHeight = -height * screen / u;
    const radius = aperture / 2 * Math.abs(1 - screen / v);
    return { i, color: i % 2 === 0 ? RED : GREEN, u, v, height, imageHeight, radius,
      x: LENS_X - u * XS, y: AXIS + height * YS, sy: AXIS + imageHeight * YS };
  });
  const overlaps = sources.some((a, i) => sources.slice(i + 1).some(b =>
    Math.abs(a.imageHeight - b.imageHeight) < a.radius + b.radius));
  const allFocused = sources.every(p => Math.abs(p.v - screen) < 0.15);
  const controls = [
    { key: "screen", label: "렌즈와 스크린 사이 거리", value: screen, set: setScreen, min: 16, max: 32, step: 0.5, unit: "cm" },
    { key: "distance", label: "초록 LED와 렌즈 사이 거리", value: greenDistance, set: setGreenDistance, min: 30, max: 80, step: 5, unit: "cm" },
    { key: "aperture", label: "조리개 지름", value: aperture, set: setAperture, min: 5, max: 40, step: 1, unit: "mm" },
    { key: "spacing", label: "LED 사이 간격", value: spacing, set: setSpacing, min: 5, max: 20, step: 1, unit: "mm" },
  ];
  return (
    <section className="pinhole-demo focus-demo" aria-label="네 LED와 렌즈의 초점 시뮬레이션">
      <div className="demo-heading">
        <h3>겹쳐 있던 빛을 분리해 보자</h3>
        <p>스크린을 움직여 네 개의 LED가 각각의 위치에 상을 맺도록 해 보자. 빨간 LED는 렌즈 앞 40cm에 고정되어 있다.</p>
      </div>
      <div className="led-demo-views">
        <div>
          <svg viewBox="0 0 360 220" role="img" aria-label="렌즈를 통과해 각각의 상으로 모이는 네 광원의 광선 경로">
            <defs><clipPath id={id + "-rays"}><rect x="8" y="8" width="344" height="176"/></clipPath></defs>
            <rect width="360" height="220" rx="5" fill="#20242a"/>
            <line x1="12" x2="345" y1={AXIS} y2={AXIS} stroke="#77828b" strokeDasharray="4 5"/>
            <path d="M220 42 Q245 100 220 158 Q195 100 220 42Z" fill="#8acafb" fillOpacity=".22" stroke="#9aceef"/>
            <g clipPath={`url(#${id}-rays)`}>
              {sources.map(p => <g key={p.i}>
                {[-1, 0, 1].map(t => {
                  const h = t * aperture / 2;
                  const screenY = AXIS + (p.imageHeight + h * (1 - screen / p.v)) * YS;
                  return <path key={t} d={`M${p.x} ${p.y} L${LENS_X} ${AXIS + h * YS} L${screenX} ${screenY}`} stroke={p.color} strokeWidth="1.25" opacity=".72" fill="none"/>;
                })}
                <circle cx={p.x} cy={p.y} r="3.5" fill={p.color}/>
              </g>)}
              <path d={`M${LENS_X} 16 V${AXIS-aperture/2*YS} M${LENS_X} ${AXIS+aperture/2*YS} V184`} stroke="#a7aeb4" strokeWidth="3"/>
              <line x1={screenX} x2={screenX} y1="16" y2="184" stroke="#a7aeb4" strokeWidth="3"/>
              {sources.map(p => <line key={p.i} x1={screenX} x2={screenX} y1={p.sy-p.radius*YS} y2={p.sy+p.radius*YS} stroke={p.color} strokeWidth="5" strokeLinecap="round"/>)}
            </g>
            <g fill="#f1f4f5" fontSize="10.5" textAnchor="middle">
              <text x="66" y="201">LED</text>
              <text x={LENS_X} y="201">렌즈</text>
              <text x={Math.min(screenX,340)} y="201">스크린</text>
              <text x={(LENS_X+screenX)/2} y="215">{screen}cm</text>
            </g>
          </svg>
          <p className="led-view-caption">광선의 경로 (세로 방향 확대)</p>
        </div>
        <div>
          <svg viewBox="0 0 360 220" role="img" aria-label={overlaps ? "스크린의 빛점들이 겹쳐 보이는 상태" : "스크린의 빛점들이 분리되어 보이는 상태"}>
            <defs><clipPath id={id + "-screen"}><rect width="360" height="220" rx="5"/></clipPath></defs>
            <rect width="360" height="220" rx="5" fill="#090b0c"/>
            <g clipPath={`url(#${id}-screen)`} style={{ isolation: "isolate" }}>
              {sources.map(p => <circle key={p.i} cx="180" cy={p.sy+10} r={Math.max(2, p.radius*YS)} fill={p.color} style={{ mixBlendMode: "screen" }}/>)}
            </g>
          </svg>
          <p className="led-view-caption">스크린에서 보이는 상 (예상 모형)</p>
        </div>
      </div>
      <div className="led-demo-controls">
        {controls.map(c => <div className="demo-control" key={c.key}>
          <label htmlFor={id+"-"+c.key}>{c.label}</label><output htmlFor={id+"-"+c.key}>{c.value}{c.unit}</output>
          <input id={id+"-"+c.key} type="range" min={c.min} max={c.max} step={c.step} value={c.value} onChange={e=>c.set(Number(e.currentTarget.value))}/>
        </div>)}
      </div>
      <div style={{marginTop:"12px"}}><button type="button" className="bokeh-reset" onClick={()=>{setScreen(24);setGreenDistance(40);}}>같은 거리의 LED에 초점 맞추기</button></div>
      <div className="led-demo-metrics">
        <div><span>빨간 LED의 상이 모이는 거리</span><strong>24.0cm</strong></div>
        <div><span>초록 LED의 상이 모이는 거리</span><strong>{sources[1].v.toFixed(1)}cm</strong></div>
      </div>
      <p className="led-demo-result" aria-live="polite">{allFocused ? "네 LED에서 온 빛이 각각 한 점에 모인다." : overlaps ? "서로 다른 LED에서 출발한 빛이 스크린 위에서 겹친다." : "빛점은 퍼져 있지만 서로 구분할 수 있다."}</p>
      <p className="demo-note">초점거리 15cm인 이상적인 얇은 렌즈와 점광원을 가정했다. 빛점 크기는 기하광학으로 계산하며, 화면은 가산혼합을 근사해 표현한다. 실제 밝기, 전등 크기, 회절과 수차는 반영하지 않았다.</p>
    </section>
  );
}
