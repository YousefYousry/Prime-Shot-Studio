/* Style direction: Olive Noir Editorial — preserve the original Selected Work section’s simple left-led headings, short copy, and calm gallery grids on every standalone category page. */
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, useRoute } from "wouter";
import PortfolioHeader from "@/components/PortfolioHeader";
import { galleryCategories, getGalleryCategory } from "@/data/gallery";
import { useEffect, useLayoutEffect, useMemo, useState } from "react";
import AnimatedHeadline from "@/components/AnimatedHeadline";
import StaggerReveal from "@/components/StaggerReveal";

export default function GalleryPage() {
  const [, params] = useRoute("/gallery/:slug");
  const category = getGalleryCategory(params?.slug ?? "");
  const randomizedImages = useMemo(() => category ? [...category.images].sort(() => Math.random() - 0.5) : [], [category]);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    if (!activeVideo && !activeImage) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") { setActiveVideo(null); setActiveImage(null); } };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeVideo, activeImage]);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [params?.slug]);

  if (!category) {
    return (
      <main className="site-shell">
        <PortfolioHeader />
        <section className="work-section section-pad simple-gallery-page">
          <div className="section-label"><span>03</span><span>Selected work</span></div>
          <AnimatedHeadline as="h1">That archive<br /><em>is not here.</em></AnimatedHeadline>
          <Link className="text-link" href="/#work"><ArrowLeft size={16} /> Back to selected work</Link>
        </section>
      </main>
    );
  }

  return (
    <main className={`site-shell category-${category.slug}`}>
      <PortfolioHeader />
      <section className="work-section section-pad simple-gallery-page" aria-label={`${category.navLabel} gallery`}>
        <div className="section-label"><span>{category.number}</span><span>Selected work</span></div>
        <div className="gallery-intro"><AnimatedHeadline as="h1" delay={100}>{category.titleMain}<br /><em>{category.titleAccent}</em></AnimatedHeadline><p>{category.description}</p></div>
        <nav className="simple-category-nav" aria-label="Gallery category navigation">
          {galleryCategories.map((item) => <Link className={item.slug === category.slug ? "active" : ""} href={`/gallery/${item.slug}`} key={item.slug}><small>{item.number}</small>{item.navLabel}</Link>)}
        </nav>
        {randomizedImages.length > 0 ? (
          <StaggerReveal className="gallery-grid simple-gallery-grid">{randomizedImages.map((image, index) => <button type="button" className={`gallery-image gallery-${image.frame ?? "standard"} ${index === 0 ? "gallery-featured" : ""}`} key={image.src} onClick={() => { if (image.mediaType === "video" && image.href) setActiveVideo(image.href); else setActiveImage(image); }} aria-label={image.mediaType === "video" ? `Play ${image.alt} on this page` : `View ${image.alt}`}><img src={image.src} alt={image.alt} loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : "low"} decoding="async" /><span className="gallery-image-index" aria-hidden="true">Frame {String(index + 1).padStart(2, "0")}</span><span className="gallery-image-caption" aria-hidden="true"><small>{String(index + 1).padStart(2, "0")}</small><span>{image.mediaType === "video" ? "Watch edit" : "View frame"}</span><ArrowUpRight size={15} /></span></button>)}</StaggerReveal>
        ) : (
          <div className="simple-gallery-empty" role="status"><p>This archive is being assembled now. Video editing projects will appear here soon.</p></div>
        )}
        <div className="archive-row"><Link href="/#work"><ArrowLeft size={15} /> Back to selected work</Link><Link href="/#contact">Start a project <ArrowUpRight size={15} /></Link></div>
      </section>
      {activeVideo ? (
        <div className="video-viewer" role="dialog" aria-modal="true" aria-label="Video player" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveVideo(null); }}>
          <div className="video-viewer-panel">
            <button type="button" className="video-viewer-close" onClick={() => setActiveVideo(null)} aria-label="Close video player">Close <span aria-hidden="true">×</span></button>
            <iframe src={activeVideo} title="Prime Shot video edit" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
          </div>
        </div>
      ) : null}
      {activeImage ? (
        <div className="video-viewer" role="dialog" aria-modal="true" aria-label="Photo viewer" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveImage(null); }}>
          <div className="video-viewer-panel image-viewer-panel">
            <button type="button" className="video-viewer-close" onClick={() => setActiveImage(null)} aria-label="Close photo viewer" autoFocus>Close <span aria-hidden="true">×</span></button>
            <img src={activeImage.src} alt={activeImage.alt} />
          </div>
        </div>
      ) : null}
    </main>
  );
}
