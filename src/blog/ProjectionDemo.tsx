import { useState } from "react";

const rad = (degrees: number) => degrees * Math.PI / 180;
const rayAngles = [-45, -30, -15, 0, 15, 30, 45];

export function ProjectionDemo() {
  const [angle, setAngle] = useState(30);
  const cx = 78, cy = 117, r = 95, plane = cx + r;
  const circlePoint = (a: number) => ({ x: cx + r * Math.cos(rad(a)), y: cy - r * Math.sin(rad(a)) });
  const flatY = (a: number) => cy - r * Math.tan(rad(a));
  const selected = circlePoint(angle);
  return (
    <section className="bokeh-demo projection-demo" aria-label="곡면과 평면 센서 사영 시뮬레이션">
      <figure className="projection-figure">
        <svg viewBox="0 0 320 240" role="img" aria-label="같은 각도로 진행하는 빛이 평면과 곡면 센서에 도착하는 위치 비교">
          <rect width="320" height="240" rx="8" fill="#17212b" />
          <path d={`M ${circlePoint(55).x} ${circlePoint(55).y} A ${r} ${r} 0 0 1 ${circlePoint(-55).x} ${circlePoint(-55).y}`} fill="none" stroke="#65cbb6" strokeWidth="3" />
          <line x1={plane} y1="17" x2={plane} y2="217" stroke="#d4dbe0" strokeWidth="2" />
          {rayAngles.map(a => <g key={a}>
            <line x1={cx} y1={cy} x2={plane} y2={flatY(a)} stroke="#ffd17c" strokeOpacity=".28" />
            <circle cx={circlePoint(a).x} cy={circlePoint(a).y} r="3" fill="#65cbb6" />
            <circle cx={plane} cy={flatY(a)} r="3" fill="#d4dbe0" />
            <text x={plane+12} y={flatY(a)+4} fill="#a9b8c3" fontSize="10">{a}°</text>
          </g>)}
          <line x1={cx} y1={cy} x2={plane} y2={flatY(angle)} stroke="#ffd17c" strokeWidth="2.4" />
          <circle cx={selected.x} cy={selected.y} r="5" fill="#65cbb6" stroke="#fff" />
          <circle cx={plane} cy={flatY(angle)} r="5" fill="#d4dbe0" stroke="#fff" />
          <circle cx={cx} cy={cy} r="4" fill="#ffd17c" />
          {angle > 0 && <path d={`M ${cx+25} ${cy} A 25 25 0 0 0 ${cx+25*Math.cos(rad(angle))} ${cy-25*Math.sin(rad(angle))}`} stroke="#ffd17c" fill="none" />}
          <g fill="#dce4e9" fontSize="12"><text x="14" y={cy+20}>바늘구멍</text><text x={cx+28} y={cy+17} fill="#ffd17c">{angle}°</text><text x="87" y="16" fill="#65cbb6">곡면 센서</text><text x="205" y="16">평면 센서</text></g>
        </svg>
        <figcaption>15° 간격으로 진행하는 빛과 선택한 각도의 경로. 두 센서는 비교를 위해 한 그림에 겹쳐 그렸다.</figcaption>
      </figure>
      <label className="bokeh-slider">
        <span>빛의 방향 <strong>{angle}°</strong></span>
        <input type="range" min="0" max="45" step="1" value={angle} onChange={e => setAngle(Number(e.target.value))} />
        <span className="bokeh-range-end"><small>0°</small><small>45°</small></span>
      </label>
      <div className="projection-metrics" aria-live="polite">
        <div><small>곡면 위 거리 (호의 길이)</small><strong>{(10*rad(angle)).toFixed(2)} cm</strong></div>
        <div><small>평면 위 거리</small><strong>{(10*Math.tan(rad(angle))).toFixed(2)} cm</strong></div>
      </div>
      <p className="bokeh-note">정면 거리를 모두 10cm로 가정한 기하학 모형. 실제 눈이나 렌즈의 광학 특성은 반영하지 않았다.</p>
    </section>
  );
}

const displayAngles = [-40, -20, 0, 20, 40];
export function CurvedDisplayDemo() {
  const [offset, setOffset] = useState(0);
  const cx = 160, cy = 158, radius = 112;
  const eyeX = cx + offset;
  const points = displayAngles.map(a => ({ x: cx + radius * Math.sin(rad(a)), y: cy - radius * Math.cos(rad(a)) }));
  const angles = points.map(p => Math.atan2(p.x-eyeX, cy-p.y)*180/Math.PI);
  return (
    <section className="bokeh-demo curved-display-demo" aria-label="곡면 디스플레이 관찰 위치 시뮬레이션">
      <figure className="projection-figure">
        <svg viewBox="0 0 320 210" role="img" aria-label="곡면 디스플레이와 움직이는 관찰자의 눈">
          <rect width="320" height="210" rx="8" fill="#17212b" />
          <path d={`M ${cx-radius*Math.sin(rad(51))} ${cy-radius*Math.cos(rad(51))} A ${radius} ${radius} 0 0 1 ${cx+radius*Math.sin(rad(51))} ${cy-radius*Math.cos(rad(51))}`} stroke="#65cbb6" strokeWidth="5" fill="none" strokeLinecap="round" />
          <text x="160" y="25" textAnchor="middle" fontSize="13" fill="#65cbb6">곡면 디스플레이</text>
          <line x1={cx} y1="46" x2={cx} y2="181" stroke="#9caab4" strokeDasharray="4 5" opacity=".5"/>
          {points.map((p,i) => <g key={i}>
            <line x1={p.x} y1={p.y} x2={eyeX} y2={cy} stroke="#ffd17c" strokeWidth="1.5" strokeOpacity=".85"/>
            <circle cx={p.x} cy={p.y} r="4" fill="#ffd17c"/>
          </g>)}
          <ellipse cx={eyeX} cy={cy+4} rx="12" ry="7" fill="#17212b" stroke="#dce4e9" strokeWidth="1.5"/>
          <circle cx={eyeX} cy={cy+2} r="4" fill="#dce4e9"/>
          <text x={eyeX} y="183" fontSize="12" textAnchor="middle" fill="#dce4e9">눈</text>
        </svg>
        <figcaption>화면의 다섯 점은 중심에서 각각 20° 간격으로 배치되어 있다.</figcaption>
      </figure>
      <label className="bokeh-slider">
        <span>관찰자의 위치 <strong>{offset === 0 ? "중앙" : offset < 0 ? "왼쪽" : "오른쪽"}</strong></span>
        <input type="range" min="-65" max="65" step="1" value={offset} onChange={e => setOffset(Number(e.target.value))} />
        <span className="bokeh-range-end"><small>왼쪽</small><small>중앙</small><small>오른쪽</small></span>
      </label>
      <div className="projection-intervals" aria-live="polite">
        {angles.slice(1).map((a,i) => <div key={i}><small>{i+1}–{i+2}번 점 사이</small><strong>{(a-angles[i]).toFixed(1)}°</strong></div>)}
      </div>
      <button className="bokeh-reset" type="button" onClick={() => setOffset(0)}>중앙으로 돌아가기</button>
      <p className="bokeh-note">중심에서는 각 간격이 일정하지만 옆으로 이동하면 눈에서 본 각도 간격이 달라진다. 한쪽 눈의 위치만 고려한 단순 모형이다.</p>
    </section>
  );
}
