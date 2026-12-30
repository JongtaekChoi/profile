import { useId, useState } from "react";

const SCREEN_DISTANCE = 30; // cm
const SCALE = 1.65; // vertical drawing units per millimetre
const RED = "#ff4848";
const GREEN = "#35e85b";
const MIX = "#ffef48";

export default function PinholeDemo() {
  const [hasPlate, setHasPlate] = useState(false);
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
  const sources = [-1.5, -0.5, 0.5, 1.5].map((offset, i) => ({
    i, color: i % 2 === 0 ? RED : GREEN,
    sourceY: axis + offset * spacing * SCALE,
    imageY: axis - offset * separation * SCALE,
  }));
  const screenDescription = !hasPlate ? "차광판이 없어서 네 광원의 빛이 스크린 전체에서 뒤섞인다." :
    overlapping ? "빨간색과 초록색의 상이 겹쳐 보인다." : "네 광원의 상이 위아래로 뒤집혀 각각 분리된다.";

  return (
    <section className="pinhole-demo led-demo" aria-label="네 LED 바늘구멍 사진기 시뮬레이션">
      <div className="demo-heading">
        <h3>차광판이 있으면 무엇이 달라질까?</h3>
        <p>먼저 차광판 없이 빛이 스크린에 닿는 모습을 보고, 작은 구멍이 있는 판을 넣어 보자.</p>
      </div>
      <fieldset className="bokeh-shapes" style={{marginTop:"14px"}}>
        <legend>빛이 지나가는 길</legend>
        <button type="button" aria-pressed={!hasPlate} onClick={() => setHasPlate(false)}>차광판 없음</button>
        <button type="button" aria-pressed={hasPlate} onClick={() => setHasPlate(true)}>바늘구멍 있는 판</button>
      </fieldset>
      <div className="led-demo-views">
        <div>
          <svg viewBox="0 0 360 220" role="img" aria-label={hasPlate ? "네 LED가 작은 구멍을 지나 뒤집힌 상을 만든다." : "네 LED 각각에서 출발한 빛이 스크린 넓은 면에 도달한다."}>
            <defs><clipPath id={id+"-rays"}><rect x="8" y="16" width="344" height="168"/></clipPath></defs>
            <rect width="360" height="220" rx="5" fill="#20242a"/>
            {hasPlate && <rect x={holeX} y="16" width={screenX-holeX} height="168" fill="#292e35" stroke="#414852"/>}
            <line x1={sourceX} y1={axis} x2={screenX} y2={axis} stroke="#737b85" strokeDasharray="4 5" opacity=".45"/>
            <g clipPath={`url(#${id}-rays)`}>
              {sources.map(p => <g key={p.i}>
                {hasPlate ? <>
                  <path d={`M${sourceX} ${p.sourceY} L${holeX} ${axis-halfGap} L${screenX} ${p.imageY-radius} L${screenX} ${p.imageY+radius} L${holeX} ${axis+halfGap} Z`} fill={p.color} fillOpacity=".13"/>
                  {[-1,0,1].map(v => <path key={v} d={`M${sourceX} ${p.sourceY} L${holeX} ${axis+v*halfGap} L${screenX} ${p.imageY+v*radius}`} stroke={p.color} strokeWidth="1.25" strokeOpacity=".85" fill="none"/>)}
                </> : <>
                  <path d={`M${sourceX} ${p.sourceY} L${screenX} 16 V184 Z`} fill={p.color} fillOpacity=".10"/>
                  {[20,60,100,140,180].map(y => <line key={y} x1={sourceX} y1={p.sourceY} x2={screenX} y2={y} stroke={p.color} strokeWidth="1.15" opacity=".6"/>)}
                </>}
                <circle cx={sourceX} cy={p.sourceY} r="3.5" fill={p.color}/>
              </g>)}
              {hasPlate && <path d={`M${holeX} 16 V${axis-halfGap} M${holeX} ${axis+halfGap} V184`} stroke="#a7aeb4" strokeWidth="4" fill="none"/>}
              <path d={`M${screenX} 16 V184`} stroke="#848e99" strokeWidth="4"/>
              {hasPlate ? <g style={{isolation:"isolate"}}>{sources.map(p=><path key={p.i} d={`M${screenX} ${p.imageY-radius} V${p.imageY+radius}`} stroke={p.color} strokeWidth="6" style={{mixBlendMode:"screen"}}/>)}</g> : <path d={`M${screenX} 16 V184`} stroke={MIX} strokeWidth="6"/>}
            </g>
            <g fill="#f2f3f4" fontSize="10.5" textAnchor="middle">
              <text x={sourceX} y="201">LED</text>
              <text x={holeX} y="201">{hasPlate ? "구멍" : "판 없음"}</text>
              <text x={screenX} y="201">스크린</text>
              <text x={(sourceX+holeX)/2} y="215">{distance}cm</text>
              <text x={(holeX+screenX)/2} y="215">30cm</text>
            </g>
          </svg>
          <p className="led-view-caption">옆에서 본 광선의 경로 (세로 방향 확대)</p>
        </div>
        <div>
          <svg viewBox="0 0 360 220" role="img" aria-label={screenDescription}>
            <defs><clipPath id={id+"-screen"}><rect width="360" height="220" rx="5"/></clipPath><radialGradient id={id+"-mix"}><stop stopColor="#fff18b"/><stop offset="1" stopColor="#b6a74a"/></radialGradient></defs>
            <rect width="360" height="220" rx="5" fill="#090b0c"/>
            {hasPlate ? <g clipPath={`url(#${id}-screen)`} style={{isolation:"isolate"}}>{sources.map(p => <circle key={p.i} cx="180" cy={p.imageY+10} r={radius} fill={p.color} style={{mixBlendMode:"screen"}}/>)}</g> :
              <rect width="360" height="220" rx="5" fill={`url(#${id}-mix)`}/>}
          </svg>
          <p className="led-view-caption">{hasPlate ? "스크린에 맺힐 상 (예상 모형)" : "스크린 전체에 빛이 뒤섞인 상태 (개념도)"}</p>
        </div>
      </div>
      <div className="led-demo-controls">
        <div className="demo-control">
          <label htmlFor={id+"-hole"}>구멍 지름</label><output htmlFor={id+"-hole"}>{hasPlate ? diameter+"mm" : "판 없음"}</output>
          <input id={id+"-hole"} type="range" min="1" max="20" step="1" value={diameter} disabled={!hasPlate} onChange={event=>setDiameter(Number(event.currentTarget.value))}/>
        </div>
        <div className="demo-control">
          <label htmlFor={id+"-distance"}>LED와 판 위치 사이 거리</label><output htmlFor={id+"-distance"}>{distance}cm</output>
          <input id={id+"-distance"} type="range" min="30" max="200" step="5" value={distance} onChange={event=>setDistance(Number(event.currentTarget.value))}/>
        </div>
        <div className="demo-control">
          <label htmlFor={id+"-spacing"}>LED 사이 간격</label><output htmlFor={id+"-spacing"}>{spacing}mm</output>
          <input id={id+"-spacing"} type="range" min="5" max="30" step="1" value={spacing} onChange={event=>setSpacing(Number(event.currentTarget.value))}/>
        </div>
      </div>
      {hasPlate && <div className="led-demo-metrics">
        <div><span>이웃한 상의 중심 거리</span><strong>{separation.toFixed(1)}mm</strong></div>
        <div><span>한 상의 지름</span><strong>{blur.toFixed(1)}mm</strong></div>
      </div>}
      <p className="led-demo-result" aria-live="polite" style={{marginTop:"16px"}}>
        {!hasPlate ? "네 LED에서 온 빛이 모두 스크린 전체에 닿아 각각의 위치를 구분할 수 없다." : overlapping ? "서로 다른 LED의 상이 겹친다. 겹친 영역은 노란색 계열로 보일 수 있다." : touching ? "이웃한 상은 거의 맞닿아 보인다." : "네 LED의 상이 서로 떨어져 보인다. 물체의 위치를 구분할 수 있다."}
      </p>
      <p className="demo-note">빛의 직진과 원형 구멍, 작은 LED 네 개를 가정했다. 차광판이 없을 때의 색은 가산혼합을 설명하기 위한 개념도이며, 실제 밝기 분포·광원 크기·회절 등은 반영하지 않았다.</p>
    </section>
  );
}
