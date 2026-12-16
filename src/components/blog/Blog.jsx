import { useEffect, useRef, useState } from "react";
import Header from "../layout/Header.jsx";
import Footer from "../layout/Footer.jsx";
import IconLibrary from "../IconLibrary.jsx";
import BlogVisual from "./BlogVisual.jsx";
import { blogPosts, getPost } from "../../data/blog.js";

function Arrow() {
  return (
    <svg className="blog-arrow" aria-hidden="true">
      <use href="#arrow-up-right" />
    </svg>
  );
}

function BlogShell({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const mainRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.IntersectionObserver) return;
    const elements = mainRef.current.querySelectorAll(
      ".blog-hero-grid > div, .blog-section-head, .blog-card, .blog-subscribe, " +
      ".article-header h1, .article-excerpt, .article-visual, .article-intro, " +
      ".article-body > .article-section, .article-body > .flow-chart, " +
      ".article-checklist, .article-cta, .article-sources, .article-next .container",
    );
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("blog-reveal");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -32px 0px", threshold: 0 });
    elements.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      elements.forEach((element) => element.classList.remove("blog-reveal"));
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <IconLibrary />
      <Header menuOpen={menuOpen} onMenuChange={setMenuOpen} isBlog />
      <main ref={mainRef} id="main" className="blog-shell" inert={menuOpen}>
        {children}
      </main>
      <Footer menuOpen={menuOpen} isBlog />
    </>
  );
}

function PostCard({ post, featured = false }) {
  return (
    <a className={`blog-card${featured ? " blog-card-featured" : ""}`} href={`/blog/${post.slug}`}>
      {post.image ? <img className="blog-visual" src={post.image.src} alt={post.image.alt} width={post.image.width} height={post.image.height} loading="lazy" /> : <BlogVisual kind={post.visual} compact />}
      <div className="blog-card-copy">
        <div className="blog-card-meta"><span>{post.category}</span><span>{post.readTime}</span></div>
        <h2>{post.title}</h2>
        <p>{post.excerpt}</p>
        <span className="blog-card-link">Read field guide <Arrow /></span>
      </div>
    </a>
  );
}

function BlogIndex() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const featured = blogPosts[0];
  return (
    <BlogShell>
      <section className="blog-hero section-dark">
        <div className="container">
          <div className="blog-hero-top"><span className="eyebrow"><i /> ELDOTZ / NOTES</span><span className="blog-hero-index">{String(blogPosts.length).padStart(2, "0")} FIELD GUIDES / 01</span></div>
          <div className="blog-hero-grid">
            <div>
              <p className="blog-kicker">Ideas for the connected work</p>
              <h1>Make the next<br /><em>move</em> clearer.</h1>
              <p className="blog-hero-intro">Practical notes on technology, products, brand, and growth—written for teams turning good intentions into useful outcomes.</p>
            </div>
            <div className="blog-hero-orbit" aria-hidden="true"><span className="orbit-ring ring-a" /><span className="orbit-ring ring-b" /><span className="orbit-dot" /><span className="orbit-label">THOUGHT / 01</span></div>
          </div>
        </div>
      </section>
      <section className="blog-index section-light">
        <div className="container">
          <div className="blog-section-head"><div><span className="section-label"><span className="label-square" /> START HERE</span><h2>Useful before<br /><span className="text-muted">impressive.</span></h2></div><p>Practical field guides for making better digital decisions—from scoping a first release to comparing software quotes, choosing a partner, and planning for growth.</p></div>
          <PostCard post={featured} featured />
          <div className="blog-grid">{blogPosts.slice(1).map((post) => <PostCard key={post.slug} post={post} />)}</div>
          <div className="blog-subscribe">
            <div><span className="section-label"><span className="label-square" /> OCCASIONAL, NOT CONSTANT</span><h2>Good thinking.<br /><span className="text-muted">Inbox-sized.</span></h2></div>
            <div className="blog-subscribe-form">
              <p>Get a considered note when we publish something worth your attention.</p>
              {submitted ? <p className="blog-form-success">Thanks. We will keep this list human-sized.</p> : <form onSubmit={(event) => { event.preventDefault(); if (email.trim()) setSubmitted(true); }}><label className="sr-only" htmlFor="blog-email">Email address</label><input id="blog-email" type="email" required placeholder="you@company.com" value={email} onChange={(event) => setEmail(event.target.value)} /><button type="submit">Subscribe <Arrow /></button></form>}
              <small>No automation claim here: connect this form to a consented email provider before launch.</small>
            </div>
          </div>
        </div>
      </section>
    </BlogShell>
  );
}

function FlowChart({ flow }) {
  return (
    <figure className="flow-chart" aria-label={flow.title}>
      <figcaption className="flow-heading">
        <div><span className="section-label"><span className="label-square" /> THE PATH</span><h2>{flow.title}</h2></div>
        <p>{flow.note}</p>
      </figcaption>
      <ol className="flow-steps">
        {flow.steps.map((step, index) => (
          <li className="flow-step" key={step}>
            <span className="flow-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <strong>{step}</strong>
            {index < flow.steps.length - 1 && <span className="flow-connector" aria-hidden="true">→</span>}
          </li>
        ))}
      </ol>
    </figure>
  );
}

function ComparisonTable({ comparison }) {
  return (
    <div className="article-table" role="region" aria-label={comparison.caption} tabIndex={0}>
      <table>
        <caption>{comparison.caption}</caption>
        <thead><tr>{comparison.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
        <tbody>{comparison.rows.map(([label, ...cells]) => <tr key={label}><th scope="row">{label}</th>{cells.map((cell, index) => <td key={index}>{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

function ArticleImage({ image }) {
  return (
    <figure className={`article-image${image.diagram ? " article-image-diagram" : ""}`}>
      <div className={image.diagram ? "article-diagram" : undefined} role={image.diagram ? "region" : undefined} aria-label={image.diagram ? image.alt : undefined} tabIndex={image.diagram ? 0 : undefined}>
        <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />
      </div>
    </figure>
  );
}

function SourceContent({ blocks, heading: Heading = "h3" }) {
  return blocks.map((block, index) => {
    if (block.type === "text") return <p className="article-source-text" key={index}>{block.runs ? block.runs.map((run, i) => run.url ? <a className="article-inline-link" href={run.url} key={i}>{run.text}</a> : run.text) : block.text}{block.link && <> <a className="article-inline-link" href={block.link.url} download={block.link.download}>{block.link.text}</a></>}</p>;
    if (block.type === "heading") return <Heading className="article-source-heading" key={index}>{block.text}</Heading>;
    if (block.type === "list") return <ul key={index}>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
    if (block.type === "image") return <ArticleImage key={index} image={block.image} />;
    if (block.type === "table") {
      return (
        <div className="article-table article-source-table" role="region" aria-label={block.caption} tabIndex={0} key={index}>
          <table>
            <caption>{block.caption}</caption>
            {block.header && <thead><tr>{block.rows[0].map((cell, column) => <th scope="col" colSpan={cell.colSpan} key={column}>{cell.text}</th>)}</tr></thead>}
            <tbody>{(block.header ? block.rows.slice(1) : block.rows).map((row, rowIndex) => (
              <tr key={rowIndex}>{row.map((cell, column) => (block.header || block.rowHeaders) && column === 0
                ? <th scope="row" colSpan={cell.colSpan} key={column}>{cell.text}</th>
                : <td colSpan={cell.colSpan} key={column}>{cell.text}</td>)}</tr>
            ))}</tbody>
          </table>
        </div>
      );
    }
    return null;
  });
}

function SectionContent({ section }) {
  return (
    <>
      {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {section.blocks && <SourceContent blocks={section.blocks} />}
      {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
      {section.image && <ArticleImage image={section.image} />}
      {section.comparison && <ComparisonTable comparison={section.comparison} />}
      {section.callout && <blockquote>{section.callout}</blockquote>}
      {section.flow && <FlowChart flow={section.flow} />}
    </>
  );
}

function Article({ post }) {
  const next = blogPosts[(blogPosts.indexOf(post) + 1) % blogPosts.length];
  return (
    <BlogShell>
      <article className="blog-article">
        <header className="article-header section-dark">
          <div className="container">
            <a className="article-back" href="/blog">← All notes</a>
            <div className="article-meta"><span>{post.label}</span><span>{post.category}</span><span>{post.readTime}</span></div>
            <h1>{post.title}</h1>
            <p className="article-excerpt">{post.excerpt}</p>
            <div className="article-visual">{post.image ? <img className="blog-visual" src={post.image.src} alt={post.image.alt} width={post.image.width} height={post.image.height} fetchPriority="high" /> : <BlogVisual kind={post.visual} />}</div>
          </div>
        </header>
        <div className="container article-layout">
          <aside className="article-aside"><div className="article-aside-sticky"><span className="section-label"><span className="label-square" /> IN THIS NOTE</span><ol>{post.sections.map((section, index) => <li key={index}><a href={`#section-${index + 1}`}>{String(index + 1).padStart(2, "0")} <span>{section.heading}</span></a></li>)}</ol><a className="article-contact" href="/#contact">Talk through a challenge <Arrow /></a></div></aside>
          <div className="article-body">
            <p className="article-intro">{post.intro}</p>
            {post.introBlocks?.length > 0 && <div className="article-lead"><SourceContent blocks={post.introBlocks} /></div>}
            {post.flow && <FlowChart flow={post.flow} />}
            {post.sections.map((section, index) => (
              <section className="article-section" id={`section-${index + 1}`} key={index}>
                <span className="article-section-number">{String(index + 1).padStart(2, "0")}</span>
                <h2>{section.heading}</h2>
                <SectionContent section={section} />
                {section.subsections?.map((subsection) => (
                  <div className="article-subsection" key={subsection.heading}>
                    <h3>{subsection.heading}</h3>
                    <SectionContent section={subsection} />
                  </div>
                ))}
              </section>
            ))}
            {post.shortVersion && (
              <details className="article-short-version">
                <summary>Read the short version</summary>
                <div className="article-section">
                  <h2>{post.shortVersion.title}</h2>
                  {post.shortVersion.subtitle && <p>{post.shortVersion.subtitle}</p>}
                  <SectionContent section={post.shortVersion} />
                  {post.shortVersion.sections.map((section) => (
                    <div className="article-subsection" key={section.heading}>
                      <h3>{section.heading}</h3>
                      <SectionContent section={section} />
                    </div>
                  ))}
                </div>
              </details>
            )}
            {post.alternateGuide && (
              <details className="article-short-version article-alternate-guide">
                <summary>Read the alternate buyer’s guide</summary>
                <div className="article-section">
                  <h2 id="alternate-guide">{post.alternateGuide.title}</h2>
                  <p>{post.alternateGuide.excerpt}</p>
                  <ArticleImage image={post.alternateGuide.image} />
                  <p>{post.alternateGuide.intro}</p>
                  <SourceContent blocks={post.alternateGuide.introBlocks} heading="h4" />
                  {post.alternateGuide.sections.map((section) => (
                    <div className="article-subsection" key={section.heading}>
                      <h3>{section.heading}</h3>
                      <SourceContent blocks={section.blocks} heading="h4" />
                    </div>
                  ))}
                </div>
              </details>
            )}
            {post.checklist && <section className="article-checklist"><span className="section-label"><span className="label-square" /> BEFORE YOU START</span><h2>A useful brief<br /><span className="text-muted">has edges.</span></h2><ul>{post.checklist.map((item) => <li key={item}><span>↗</span>{item}</li>)}</ul></section>}
            {post.cta && (
              <section className="article-cta">
                <span className="section-label"><span className="label-square" /> LET’S MAKE IT CONCRETE</span>
                <h2>{post.cta.heading}</h2>
                <p>{post.cta.text}</p>
                <blockquote>{post.cta.prompt}</blockquote>
                <p>{post.cta.outcome}</p>
                <a href="/#contact">Talk through your project <Arrow /></a>
              </section>
            )}
            {post.sources?.length > 0 && <section className="article-sources"><span className="section-label"><span className="label-square" /> SOURCES & FURTHER READING</span><p>This note is original editorial work. These public references informed its framework; they are not presented as endorsements or copied source material.</p><ul>{post.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.name} <Arrow /></a></li>)}</ul></section>}
          </div>
        </div>
      </article>
      <section className="article-next section-dark"><div className="container"><span className="section-label"><span className="label-square" /> KEEP CONNECTING THE DOTS</span><p>Next field guide</p><a href={`/blog/${next.slug}`}><h2>{next.title}</h2><Arrow /></a></div></section>
    </BlogShell>
  );
}

export default function Blog({ slug }) {
  const post = slug ? getPost(slug) : null;
  return post ? <Article post={post} /> : <BlogIndex />;
}
