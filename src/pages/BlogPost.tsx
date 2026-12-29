import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeHighlight from "rehype-highlight";
import rehypeKatex from "rehype-katex";
import { BlogLayout } from "../blog/BlogLayout";
import { coverUrl, getPostBySlug, postCategory, formatPostDate, type Post } from "../blog/posts";
import PinholeDemo from "../blog/PinholeDemo";
import BokehDemo from "../blog/BokehDemo";

import "highlight.js/styles/github-dark.css";
import "katex/dist/katex.min.css";

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(false);
    setPost(null);
    window.scrollTo(0, 0);
    if (!slug) {
      setLoading(false);
      return;
    }
    getPostBySlug(slug)
      .then((result) => { if (active) setPost(result); })
      .catch(() => { if (active) setError(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [slug]);

  const visiblePost = post?.slug === slug ? post : null;

  return (
    <BlogLayout>
      <main className="journal-reading">
        <div className="journal-back"><Link to="/blog">← 글 목록</Link></div>
        {loading && <p className="journal-status" role="status">글을 불러오는 중…</p>}
        {error && <p className="journal-status" role="alert">글을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</p>}
        {!loading && !error && !visiblePost && <p className="journal-status">글을 찾을 수 없습니다.</p>}
        {visiblePost && (
          <article aria-labelledby="journal-article-title">
            <header className="journal-article-header">
              <p className="journal-kicker">{postCategory(visiblePost)}{visiblePost.meta.series && <> <span aria-hidden="true">/</span> {visiblePost.meta.series}</>}</p>
              <h1 id="journal-article-title">{visiblePost.meta.title}</h1>
              {visiblePost.meta.description && <p className="journal-deck">{visiblePost.meta.description}</p>}
              <div className="journal-byline"><span>최종택</span><span aria-hidden="true">·</span><time dateTime={visiblePost.meta.date}>{formatPostDate(visiblePost.meta.date)}</time></div>
            </header>
            {visiblePost.meta.cover && (
              <figure className="journal-cover">
                <img src={coverUrl(visiblePost.meta.cover)} alt={visiblePost.meta.coverAlt ?? ""} decoding="async" />
                {visiblePost.meta.coverCaption && <figcaption>{visiblePost.meta.coverCaption}</figcaption>}
              </figure>
            )}
            <div className="journal-body">
              <ReactMarkdown
                remarkPlugins={[remarkGfm, remarkMath]}
                rehypePlugins={[rehypeKatex, rehypeHighlight]}
                components={{
                  p: ({ node, children }) => {
                    const image = node?.children.length === 1 && node.children[0].type === "element" && node.children[0].tagName === "img" ? node.children[0] : null;
                    const caption = image && typeof image.properties.title === "string" ? image.properties.title : null;
                    return image ? <figure>{children}{caption && <figcaption>{caption}</figcaption>}</figure> : <p>{children}</p>;
                  },
                  img: ({ src, alt }) => <img src={src} alt={alt ?? ""} loading="lazy" decoding="async" />,
                  pre: ({ node, children }) => {
                    const child = node?.children[0];
                    const classes = child?.type === "element" ? child.properties.className : undefined;
                    if (Array.isArray(classes)) {
                      if (classes.includes("language-pinhole-demo")) return <PinholeDemo />;
                      if (classes.includes("language-bokeh-demo")) return <BokehDemo />;
                    }
                    return <pre>{children}</pre>;
                  },
                }}
              >{visiblePost.content}</ReactMarkdown>
              <div className="journal-article-end"><Link to="/blog">← 모든 글 보기</Link></div>
            </div>
          </article>
        )}
      </main>
    </BlogLayout>
  );
}
