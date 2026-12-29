import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { coverUrl, getAllPosts, postCategory, formatPostDate, type Post } from "../blog/posts";
import { BlogLayout } from "../blog/BlogLayout";

function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  const { meta, slug } = post;
  const Heading = featured ? "h2" : "h3";
  return (
    <Link className={featured ? "journal-feature" : "journal-card"} to={`/blog/${slug}`}>
      {meta.cover && (
        <div className="journal-card-image">
          <img src={coverUrl(meta.cover)} alt={meta.coverAlt ?? ""} loading={featured ? "eager" : "lazy"} decoding="async" />
        </div>
      )}
      <div className="journal-card-copy">
        <p className="journal-kicker">{postCategory(post)}{meta.series && <> <span aria-hidden="true">/</span> {meta.series}</>}</p>
        <Heading>{meta.title}</Heading>
        {meta.description && <p className="journal-card-description">{meta.description}</p>}
        <div className="journal-card-bottom">
          <time dateTime={meta.date}>{formatPostDate(meta.date)}</time>
          <span aria-hidden="true" className="journal-card-arrow">↗</span>
        </div>
      </div>
    </Link>
  );
}

export default function BlogList() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [category, setCategory] = useState("전체");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    getAllPosts()
      .then((all) => { if (active) setPosts(all); })
      .catch(() => { if (active) setError(true); })
      .finally(() => { if (active) setLoading(false); });
    window.scrollTo(0, 0);
    return () => { active = false; };
  }, []);

  const categories = ["전체", ...new Set(posts.map(postCategory))];
  const filtered = category === "전체" ? posts : posts.filter((p) => postCategory(p) === category);
  const featured = filtered.find((p) => p.meta.featured && p.meta.cover);
  const remaining = filtered.filter((p) => p.slug !== featured?.slug);

  return (
    <BlogLayout>
      <main className="journal-list">
        <div className="journal-masthead">
          <h1>글과 기록<span>.</span></h1>
          <p>일상에서 발견한 궁금증과 만들면서 배운 것들.</p>
        </div>
        <div className="journal-filters" aria-label="글 분류">
          {categories.map((item) => (
            <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>
              {item}
            </button>
          ))}
        </div>
        {loading && <p className="journal-status" role="status">글을 불러오는 중…</p>}
        {error && <p className="journal-status" role="alert">글 목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</p>}
        {!loading && !error && filtered.length === 0 && <p className="journal-status">아직 이 분류의 글이 없습니다.</p>}
        {featured && <PostCard post={featured} featured />}
        {remaining.length > 0 && (
          <section className="journal-archive" aria-label={featured ? "다른 글" : "글 목록"}>
            <h2>{featured ? "다른 글" : "글 목록"}</h2>
            <div className="journal-grid">
              {remaining.map((post) => <PostCard key={post.slug} post={post} />)}
            </div>
          </section>
        )}
      </main>
    </BlogLayout>
  );
}
