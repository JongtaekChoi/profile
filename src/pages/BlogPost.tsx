import { useParams } from "react-router-dom";
import { SiteLink as Link } from "../ui/SiteLink";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeHighlight from "rehype-highlight";
import rehypeKatex from "rehype-katex";
import { BlogLayout } from "../blog/BlogLayout";
import { coverUrl, getPostBySlug, postCategory, formatPostDate } from "../blog/posts";
import PinholeDemo from "../blog/PinholeDemo";
import FocusDemo from "../blog/FocusDemo";
import BokehDemo from "../blog/BokehDemo";
import { ProjectionDemo, CurvedDisplayDemo } from "../blog/ProjectionDemo";

import "highlight.js/styles/github-dark.css";
import "katex/dist/katex.min.css";

export default function BlogPost() {
  const { slug } = useParams();
  const visiblePost = slug ? getPostBySlug(slug) : null;

  return (
    <BlogLayout>
      <main className="journal-reading">
        <div className="journal-back"><Link to="/blog">← 글 목록</Link></div>
        {!visiblePost && <p className="journal-status">글을 찾을 수 없습니다.</p>}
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
                      if (classes.includes("language-focus-demo")) return <FocusDemo />;
                      if (classes.includes("language-camera-focus-video")) return (
                        <figure>
                          <video src="/profile/notes/pinhole/camera-focus.mp4" poster="/profile/notes/pinhole/camera-focus-poster.webp" controls muted playsInline preload="none" loop style={{width:"100%", display:"block", borderRadius:"5px"}} aria-label="종이 카메라의 경통을 조절하며 전등의 상에 초점을 맞추는 실제 영상"/>
                          <figcaption>직접 촬영한 영상: 처음에는 전등의 상이 서로 겹치지만, 초점을 조절하면 분리되고 주변의 모습도 드러난다. (음소거, 약 9초)</figcaption>
                        </figure>
                      );
                      if (classes.includes("language-bokeh-demo")) return <BokehDemo />;
                      if (classes.includes("language-projection-demo")) return <ProjectionDemo />;
                      if (classes.includes("language-curved-display-demo")) return <CurvedDisplayDemo />;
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
