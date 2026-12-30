import { SiteLink as Link } from "../ui/SiteLink";
import { catalog, selectedWork, type CatalogMark } from "../data/projects";

/**
 * 썸네일 도형. 전에는 `item.name === "Scroll Stitch"` 처럼 이름 문자열로
 * 분기했다. 이름을 바꾸면 도형이 조용히 사라진다 — 타입 오류도 나지 않는다.
 * 데이터의 `mark` 로 고르면 CatalogMark 에 없는 값은 컴파일에서 걸린다.
 */
function ProjectMark({ mark }: { mark: CatalogMark }) {
  if (mark === "stitch") return <><i /><i /><i /></>;
  if (mark === "diamond") return <b>◆</b>;
  if (mark === "arrow") return <b>↗</b>;
  return <b>JT</b>;
}

export default function Main() {
  const scrollToCatalog = () =>
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });

  return (
    <main className="portfolio-shell">
      <header className="site-header" aria-label="주요 탐색">
        <Link className="wordmark" to="/" aria-label="JT — 최종택 홈">
          JT<span>.</span>
        </Link>
        <nav>
          <button type="button" onClick={scrollToCatalog}>앱 둘러보기</button>
          <Link to="/blog">글과 기록</Link>
          <a href="mailto:jtchoi.apps@gmail.com">문의</a>
        </nav>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <p className="eyebrow"><span /> MAKER&apos;S CATALOG · EST. 2013</p>
        <h1 id="hero-title">
          일상에 필요한 도구를
          <br />
          <em>앱으로 만듭니다.</em>
        </h1>
        <div className="hero-bottom">
          <p>
            안녕하세요, 최종택입니다. 직접 필요해서 만든 앱을 소개합니다.
            출시한 뒤에도 사용자의 의견을 듣고 꾸준히 개선합니다.
          </p>
          <button
            className="round-link"
            type="button"
            onClick={scrollToCatalog}
            aria-label="앱 목록 보기"
          >
            ↓
          </button>
        </div>
      </section>

      <section className="work-section" id="catalog" aria-labelledby="catalog-title">
        <div className="section-heading">
          <p className="eyebrow"><span /> AVAILABLE NOW</p>
          <h2 id="catalog-title">지금 만나볼 수 있는 앱</h2>
        </div>

        <div className="project-list">
          {catalog.map((item) => (
            <Link className="project-row" to={item.to} key={item.name}>
              <span className="project-index">{item.index}</span>
              <div className={`project-mark ${item.tone}`} aria-hidden="true">
                <ProjectMark mark={item.mark} />
              </div>
              <div className="project-copy">
                <p className="project-type">{item.status} · {item.type}</p>
                <h3>{item.name}</h3>
                <p className="project-description">{item.description}</p>
                <div className="tag-list">
                  {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </div>
              <span className="project-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}

          <div className="project-row maker-row" aria-label="제작자 현재 일정">
            <span className="project-index">04</span>
            <div className="project-mark coral" aria-hidden="true">
              <ProjectMark mark="initials" />
            </div>
            <div className="project-copy">
              <p className="project-type">협업 가능 시기 · 2027년 3월부터</p>
              <h3>앱을 만드는 사람, 최종택</h3>
              <p className="project-description">
                현재 글로벌 커머스 프로젝트를 진행하고 있습니다.
                새로운 협업은 2027년 3월부터 가능하며, 구체적인 일정은 이메일로 문의해 주세요.
              </p>
              <div className="tag-list">
                <span>Frontend</span><span>React Native</span><span>Product Delivery</span>
              </div>
            </div>
            <a className="project-arrow" href="mailto:jtchoi.apps@gmail.com?subject=2027%EB%85%84%203%EC%9B%94%20%EC%9D%B4%ED%9B%84%20%ED%98%91%EC%97%85%20%EB%AC%B8%EC%9D%98" aria-label="2027년 3월 이후 협업 문의">↗</a>
          </div>
        </div>
      </section>

      <section className="about-strip" aria-labelledby="selected-work-title">
        <p>IN THE WORKSHOP</p>
        <h2 id="selected-work-title">만들고, 검증하고, 다듬는 프로젝트.</h2>
        <div className="work-in-progress-list">
          {selectedWork.map((project) => (
            <article className="work-in-progress-item" key={project.name}>
              <p className="project-type">{project.status}</p>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <p className="project-type">{project.stack}</p>
              <a href={project.href} target="_blank" rel="noreferrer">프로젝트 저장소 ↗</a>
            </article>
          ))}
        </div>
      </section>

      <section className="about-strip">
        <p>DESIGN · BUILD · SHIP</p>
        <h2>직접 만들고, 써보고, 개선합니다.</h2>
        <div>
          <p>
            작은 불편에서 시작해 필요한 기능을 만들고, 실제 기기에서 써보며 다듬습니다.
            앱을 만드는 과정에서 배운 점과 일상의 궁금증은 글로 남깁니다.
          </p>
          <a href="https://github.com/JongtaekChoi" target="_blank" rel="noreferrer">
            GitHub에서 코드 보기 ↗
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <div><strong>새로운 앱도 만들고 있습니다.</strong><br />앱에 대한 의견이나 협업 제안을 보내 주세요.</div>
        <a href="mailto:jtchoi.apps@gmail.com">jtchoi.apps@gmail.com ↗</a>
        <figure className="first-favicon">
          <img src={import.meta.env.BASE_URL + "drawing.png"} alt="아들이 그려 준 첫 파비콘" width={56} height={56} loading="lazy" />
          <figcaption>아들이 그려 준, 나의 첫 파비콘.</figcaption>
        </figure>
        <p>© {new Date().getFullYear()} Jongtaek Choi</p>
      </footer>
    </main>
  );
}
