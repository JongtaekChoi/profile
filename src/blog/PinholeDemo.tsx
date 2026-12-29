import { useId, useState } from "react";

const SCREEN_DISTANCE = 30; // cm
const SCALE = 2.3; // vertical drawing units per millimetre
const RED = "#ff4848";
const GREEN = "#35e85b";
const MIX = "#ffef48";

export default function PinholeDemo() {
  const [diameter, setDiameter] = useState(3);
  const [distance, setDistance] = useState(40);
  const [spacing, setSpacing] = useState(15);
  const id = useId().replace(/:/g, "");
  const magnification = SCREEN_DISTANCE / distance;
  const separation = spacing * magnification;
  const blur = diameter * (1 + magnification);
  const overlapping = blur > separation;
  const touching = !overlapping && separation - blur < 0.5;
  const radius = blur * SCALE / 2;
  const halfGap = diameter * SCALE / 2;
  const axis = 100;
  const sourceX = 30;
  const screenX = 330;
  const holeX = sourceX + (screenX - sourceX) * distance / (distance + SCREEN_DISTANCE);
  const sources = [
    { color: RED, sourceY: axis - spacing * SCALE / 2, imageY: axis + separation * SCALE / 2 },
    { color: GREEN, sourceY: axis + spacing * SCALE / 2, imageY: axis - separation * SCALE / 2 },
  ];
  const mixTop = Math.max(...sources.map((p) => p.imageY - radius));
  const mixBottom = Math.min(...sources.map((p) => p.imageY + radius));
  const redY = sources[0].imageY;
  const greenY = sources[1].imageY;

  return (
    <section className="pinhole-demo led-demo" aria-label="두 LED 바늘구멍 사진기 시뮬레이션">
      <div className="demo-heading">
        <h3>두 개의 LED는 어떻게 비칠까?</h3>
        <p>구멍 크기와 광원의 거리를 바꿔 보자. 스크린은 구멍 뒤 30cm에 고정되어 있다.</p>
      </div>
      <div className="led-demo-views">
        <div>
          <svg viewBox="0 0 360 220" role="img" aria-label="옆에서 본 광선의 경로. 빨간 LED는 아래쪽, 초록 LED는 위쪽에 상을 만든다.">
            <rect width="360" height="220" rx="5" fill="#20242a"/>
            <rect x={holeX} y="16" width={screenX - holeX} height="168" fill="#292e35" stroke="#414852"/>
            <line x1={sourceX} y1={axis} x2={screenX} y2={axis} stroke="#737b85" strokeDasharray="4 5" opacity=".45"/>
            {sources.map((p) => (
              <g key={p.color}>
                <path d={`M${sourceX} ${p.sourceY} L${holeX} ${axis-halfGap} L${screenX} ${p.imageY-radius} L${screenX} ${p.imageY+radius} L${holeX} ${axis+halfGap} Z`} fill={p.color} fillOpacity=".15"/>
                {[-1,0,1].map((v) => <path key={v} d={`M${sourceX} ${p.sourceY} L${holeX} ${axis+v*halfGap} L${screenX} ${p.imageY+v*radius}`} stroke={p.color} strokeWidth="1.25" strokeOpacity=".85" fill="none"/>)}
                <circle cx={sourceX} cy={p.sourceY} r="3.5" fill={p.color}/>
              </g>
            ))}
            <path d={`M${holeX} 16 V${axis-halfGap} M${holeX} ${axis+halfGap} V184`} stroke="#a7aeb4" strokeWidth="4" fill="none"/>
            <path d={`M${screenX} 16 V184`} stroke="#848e99" strokeWidth="4"/>
            {sources.map((p) => <path key={p.color} d={`M${screenX} ${p.imageY-radius} V${p.imageY+radius}`} stroke={p.color} strokeWidth="6"/>)}
            {overlapping && <path d={`M${screenX} ${mixTop} V${mixBottom}`} stroke={MIX} strokeWidth="6"/>}
            <g fill="#f2f3f4" fontSize="10.5" textAnchor="middle">
              <text x={sourceX} y="201">LED</text>
              <text x={holeX} y="201">구멍</text>
              <text x={screenX} y="201">스크린</text>
              <text x={(sourceX+holeX)/2} y="215">{distance}cm</text>
              <text x={(holeX+screenX)/2} y="215">30cm</text>
            </g>
          </svg>
          <p className="led-view-caption">옆에서 본 광선의 경로 (세로 방향 확대)</p>
        </div>
        <div>
          <svg viewBox="0 0 360 220" role="img" aria-label={`스크린 정면: 초록색 상이 위쪽, 빨간색 상이 아래쪽. ${overlapping ? "두 상이 겹쳐 노란색 영역이 나타난다." : "두 상이 분리되어 보인다."}`}>
            <defs>
              <clipPath id={`${id}-green`}><circle cx="180" cy={greenY} r={radius}/></clipPath>
            </defs>
            <rect width="360" height="220" rx="5" fill="#090b0c"/>
            <circle cx="180" cy={redY} r={radius} fill={RED}/>
            <circle cx="180" cy={greenY} r={radius} fill={GREEN}/>
            {overlapping && <circle data-testid="mixed-light" cx="180" cy={redY} r={radius} fill={MIX} clipPath={`url(#${id}-green)`}/>}
            <path d={`M22 195 H${22+10*SCALE} M22 192 V198 M${22+10*SCALE} 192 V198`} stroke="#939b9d" strokeWidth="1"/>
            <text x="22" y="211" fontSize="10" fill="#b7bdbf">1cm</text>
          </svg>
          <p className="led-view-caption">스크린에 맺힐 상 (예상 모형)</p>
        </div>
      </div>
      <div className="led-demo-controls">
        <div className="demo-control">
          <label htmlFor={`${id}-hole`}>구멍 지름</label><output htmlFor={`${id}-hole`}>{diameter}mm</output>
          <input id={`${id}-hole`} type="range" min="1" max="20" step="1" value={diameter} onChange={(event) => setDiameter(Number(event.currentTarget.value))}/>
        </div>
        <div className="demo-control">
          <label htmlFor={`${id}-distance`}>LED와 구멍 사이 거리</label><output htmlFor={`${id}-distance`}>{distance}cm</output>
          <input id={`${id}-distance`} type="range" min="30" max="200" step="5" value={distance} onChange={(event) => setDistance(Number(event.currentTarget.value))}/>
        </div>
        <div className="demo-control">
          <label htmlFor={`${id}-spacing`}>두 LED 사이 거리</label><output htmlFor={`${id}-spacing`}>{spacing}mm</output>
          <input id={`${id}-spacing`} type="range" min="5" max="30" step="1" value={spacing} onChange={(event) => setSpacing(Number(event.currentTarget.value))}/>
        </div>
      </div>
      <div className="led-demo-metrics">
        <div><span>두 상의 중심 거리</span><strong>{separation.toFixed(1)}mm</strong></div>
        <div><span>한 상의 지름</span><strong>{blur.toFixed(1)}mm</strong></div>
      </div>
      <p className="led-demo-result" aria-live="polite">
        {overlapping ? "두 상이 겹친다. 빨간빛과 초록빛이 겹친 영역은 노란색 계열로 보일 수 있다." : touching ? "두 상은 거의 맞닿아 보인다." : "두 상이 서로 떨어져 보인다."}
      </p>
      <p className="demo-note">빛의 직진과 원형 구멍, 아주 작은 LED 두 개를 가정한 시뮬레이션이다. 노란색은 빛의 가산혼합을 표현한 것이며, 실제 밝기·LED 크기·회절 등은 반영하지 않았다.</p>
    </section>
  );
}
