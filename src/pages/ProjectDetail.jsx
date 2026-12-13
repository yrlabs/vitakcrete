import React, { useRef, useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import projectsData, { getAsset } from "../data/projectsData";
import styles from "../css/ProjectDetail.module.css";

const parseCategories = (categoryString) => {
  if (!categoryString) return [];
  return categoryString
    .split("/")
    .map((c) => c.trim())
    .filter(Boolean);
};

const getCategoryCount = (targetCat) => {
  return projectsData.filter((p) =>
    parseCategories(p.category).some(
      (cat) => cat.toLowerCase() === targetCat.toLowerCase()
    )
  ).length;
};

function ProjectDetail() {
  const { slug } = useParams();
  const currentIndex = projectsData.findIndex((item) => item.slug === slug);
  const project = currentIndex !== -1 ? projectsData[currentIndex] : null;
  const prevProject =
    currentIndex !== -1
      ? projectsData[
          (currentIndex - 1 + projectsData.length) % projectsData.length
        ]
      : null;
  const nextProject =
    currentIndex !== -1
      ? projectsData[(currentIndex + 1) % projectsData.length]
      : null;

  const sheetRef = useRef(null);
  const [lightboxImage, setLightboxImage] = useState(null);

  // Always start at the top of the hero when opening a project
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [slug]);

  // Close lightbox with Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setLightboxImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Tracks the frosted sheet rising from the bottom of the screen to the top
  const { scrollYProgress } = useScroll({
    target: sheetRef,
    offset: ["start end", "start start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  if (!project) {
    return (
      <div className={styles.notFoundWrapper}>
        <Header />
        <div className={styles.notFoundContent}>
          <h2>Project not found</h2>
          <Link to="/" className={styles.backLinkDark}>
            ← Back to Works
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const categories = parseCategories(project.category);

  const resolveMediaSrc = (src) => {
    if (!src) return "";
    if (
      src.startsWith("http") ||
      src.startsWith("/") ||
      src.startsWith("data:")
    ) {
      return src;
    }
    return getAsset(src) || src;
  };

  const heroMediaSrc = resolveMediaSrc(project.hero || project.cover);

  const isCoverVideo =
    typeof heroMediaSrc === "string" &&
    heroMediaSrc.toLowerCase().endsWith(".mp4");

  const renderMediaItem = (item, key, extraClass = "") => {
    if (!item) return null;

    const rawSrc = typeof item === "string" ? item : item.src;
    const altText =
      (typeof item === "object" && item.alt) ||
      `${project.fullTitle} visual`;
    const aspect = typeof item === "object" ? item.aspect : undefined;
    const caption = typeof item === "object" ? item.caption : undefined;
    const captionLink = typeof item === "object" ? item.captionLink : undefined;
    const mediaStyle = aspect ? { aspectRatio: aspect } : undefined;
    const isExternalEmbed =
      typeof rawSrc === "string" && rawSrc.startsWith("http");
    const resolvedSrc = resolveMediaSrc(rawSrc);
    const isVideoFile =
      (typeof item === "object" && item.kind === "video") ||
      (typeof resolvedSrc === "string" &&
        resolvedSrc.toLowerCase().endsWith(".mp4"));

    let mediaElement;

    if (isExternalEmbed) {
      mediaElement = (
        <div
          className={`${styles.embedWrapper} ${
            !caption && !captionLink ? extraClass : ""
          }`}
        >
          <iframe
            src={resolvedSrc}
            title={altText}
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        </div>
      );
    } else if (isVideoFile) {
      mediaElement = (
        <video
          src={resolvedSrc}
          className={`${styles.blockMedia} ${aspect ? styles.cropped : ""} ${
            !caption && !captionLink ? extraClass : ""
          }`}
          style={mediaStyle}
          autoPlay
          loop
          muted
          playsInline
        />
      );
    } else {
      mediaElement = (
        <button
          type="button"
          className={`${styles.imageButton} ${
            aspect ? styles.imageButtonCropped : ""
          } ${!caption && !captionLink ? extraClass : ""}`}
          onClick={() => setLightboxImage({ src: resolvedSrc, alt: altText })}
          aria-label={`Enlarge ${altText}`}
        >
          <img
            src={resolvedSrc}
            alt={altText}
            className={`${styles.blockMedia} ${aspect ? styles.cropped : ""}`}
            style={mediaStyle}
            loading="lazy"
            draggable="false"
          />
        </button>
      );
    }

    if (caption || captionLink) {
      return (
        <figure key={key} className={`${styles.mediaFigure} ${extraClass}`}>
          {mediaElement}
          <figcaption className={styles.mediaCaption}>
            {caption}
            {caption && captionLink ? " " : ""}
            {captionLink && (
              <a
                href={captionLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.captionLink}
              >
                {captionLink.label}
              </a>
            )}
          </figcaption>
        </figure>
      );
    }

    return React.cloneElement(mediaElement, { key });
  };

  const renderCategoryStack = () => {
    if (categories.length === 0) return null;
    return (
      <div className={styles.categoryStack}>
        {categories.map((cat) => (
          <Link
            key={cat}
            to={`/?category=${encodeURIComponent(cat)}`}
            className={styles.categoryTag}
          >
            {cat} ({getCategoryCount(cat)})
          </Link>
        ))}
      </div>
    );
  };

  const hasBlocks = Array.isArray(project.blocks) && project.blocks.length > 0;

  return (
    <div className={styles.pageWrapper}>
      {/* Floating transparent header overlaid on top of the full-screen image */}
      <div className={styles.headerOverlay}>
        <Header />
      </div>

      {/* 1. Pinned full-screen hero (100vw x 100vh) */}
      <section className={styles.heroSection}>
        <motion.div
          className={styles.heroInner}
          style={{ opacity: heroOpacity, scale: heroScale }}
        >
          {isCoverVideo ? (
            <video
              src={heroMediaSrc}
              className={styles.heroMedia}
              autoPlay
              loop
              muted
              playsInline
            />
          ) : (
            <img
              src={heroMediaSrc}
              alt={project.fullTitle}
              className={styles.heroMedia}
              draggable="false"
            />
          )}
        </motion.div>
        <div className={styles.topGradient} />
        <div className={styles.scrollCue}>Scroll to explore ↓</div>

        {prevProject && (
          <Link
            to={`../${prevProject.slug}`}
            relative="path"
            className={`${styles.heroNavArrow} ${styles.heroNavPrev}`}
            aria-label={`Previous project: ${prevProject.hoverTitle}`}
            title={prevProject.hoverTitle}
          >
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15.5 5.5 L9.8 11.2 Q9 12 9.8 12.8 L15.5 18.5" />
            </svg>
          </Link>
        )}

        {nextProject && (
          <Link
            to={`../${nextProject.slug}`}
            relative="path"
            className={`${styles.heroNavArrow} ${styles.heroNavNext}`}
            aria-label={`Next project: ${nextProject.hoverTitle}`}
            title={nextProject.hoverTitle}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M8.5 5.5 L14.2 11.2 Q15 12 14.2 12.8 L8.5 18.5" />
            </svg>
          </Link>
        )}
      </section>

      {/* 2. Frosted editorial sheet that slides up over the pinned hero */}
      <main ref={sheetRef} className={styles.whiteSheet}>
        <div className={styles.sheetInner}>
          <Link to="/" className={styles.backLink}>
            ← Back to Works
          </Link>

          {/* Year number on the left, Stacked Categories aligned on the right across every subpage */}
          <div className={styles.metaBar}>
            <p className={styles.metaYear}>{project.year}</p>
            {renderCategoryStack()}
          </div>

          {hasBlocks ? (
            <div className={styles.modularLayout}>
              <header className={styles.projectHeader}>
                <h1 className={styles.title}>{project.fullTitle}</h1>
              </header>

              {/* Modular Content Blocks */}
              <div className={styles.blocksStack}>
                {project.blocks.map((block, index) => {
                  if (block.type === "text") {
                    const paragraphs = Array.isArray(block.body)
                      ? block.body
                      : [block.body];
                    return (
                      <section key={index} className={styles.textBlock}>
                        {block.label && (
                          <h2 className={styles.blockLabel}>{block.label}</h2>
                        )}
                        <div className={styles.blockBody}>
                          {paragraphs.map((p, i) => (
                            <p key={i}>{p}</p>
                          ))}
                        </div>
                      </section>
                    );
                  }

                  if (block.type === "split") {
                    const paragraphs = Array.isArray(block.body)
                      ? block.body
                      : [block.body];
                    const mediaItems = Array.isArray(block.media)
                      ? block.media
                      : block.media
                      ? [block.media]
                      : [];
                    const isSideBySide =
                      mediaItems.length > 1 && block.mediaLayout === "row";

                    return (
                      <section
                        key={index}
                        className={`${styles.splitBlock} ${
                          block.reverse ? styles.splitBlockReverse : ""
                        } ${
                          isSideBySide || block.wideMedia
                            ? styles.splitBlockWide
                            : ""
                        }`}
                      >
                        <div className={styles.splitText}>
                          {block.label && (
                            <h2 className={styles.blockLabel}>{block.label}</h2>
                          )}
                          <div className={styles.blockBody}>
                            {paragraphs.map((p, i) => (
                              <p key={i}>{p}</p>
                            ))}
                          </div>
                        </div>
                        <div
                          className={`${styles.splitMedia} ${
                            isSideBySide
                              ? styles.splitMediaPair
                              : mediaItems.length > 1
                              ? styles.splitMediaStack
                              : ""
                          }`}
                        >
                          {mediaItems.map((item, i) =>
                            renderMediaItem(item, `split-${index}-${i}`)
                          )}
                        </div>
                      </section>
                    );
                  }

                  if (block.type === "media" && Array.isArray(block.items)) {
                    if (
                      block.layout === "stackLeft" &&
                      block.items.length >= 3
                    ) {
                      return (
                        <section key={index} className={styles.mediaStackLeft}>
                          <div className={styles.mediaStackCol}>
                            {renderMediaItem(block.items[0], `media-${index}-0`)}
                            {renderMediaItem(block.items[1], `media-${index}-1`)}
                          </div>
                          <div className={styles.mediaTallCol}>
                            {renderMediaItem(block.items[2], `media-${index}-2`)}
                          </div>
                        </section>
                      );
                    }

                    const count = block.items.length;
                    const gridClass =
                      count === 1
                        ? styles.mediaSingle
                        : count === 2
                        ? styles.mediaPair
                        : styles.mediaMulti;

                    return (
                      <section key={index} className={gridClass}>
                        {block.items.map((item, i) =>
                          renderMediaItem(item, `media-${index}-${i}`)
                        )}
                      </section>
                    );
                  }

                  return null;
                })}
              </div>
            </div>
          ) : (
            /* Fallback layout for projects that don't have blocks yet */
            <div
              className={
                project.media && project.media.length > 0
                  ? styles.splitLayout
                  : styles.singleColumnLayout
              }
            >
              <div className={styles.textColumn}>
                <h1 className={styles.title}>{project.fullTitle}</h1>
                <div className={styles.description}>
                  {(project.description || []).map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {project.media && project.media.length > 0 && (
                <div className={styles.mediaColumn}>
                  {project.media.map((item, index) =>
                    renderMediaItem(item, `legacy-${index}`, styles.sideMedia)
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Click-to-enlarge Image Lightbox */}
      {lightboxImage && (
        <div
          className={styles.lightboxOverlay}
          onClick={() => setLightboxImage(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            className={styles.lightboxClose}
            onClick={() => setLightboxImage(null)}
            aria-label="Close preview"
          >
            ✕
          </button>
          <img
            src={lightboxImage.src}
            alt={lightboxImage.alt}
            className={styles.lightboxImg}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      <Footer />
    </div>
  );
}

export default ProjectDetail;
