import React from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import LogCSS from "../css/Log.module.css";
import logEntries from "../data/logData";

const mediaModules = import.meta.glob(
  "../assets/images/*.{webp,png,jpg,jpeg,gif,mp4,mov,webm,WEBP,PNG,JPG,JPEG,MP4}",
  {
    eager: true,
    import: "default",
  }
);

const getMediaUrl = (filename) => {
  const match = Object.entries(mediaModules).find(([path]) =>
    path.endsWith(`/${filename}`)
  );
  return match ? match[1] : `${import.meta.env.BASE_URL}images/${filename}`;
};

const articleVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function LogDetail() {
  const { slug } = useParams();
  const entry = logEntries.find((item) => item.slug === slug);

  if (!entry) {
    return <Navigate to="/log" replace />;
  }

  return (
    <div className={LogCSS.container}>
      <Header />
      <motion.article
        className={LogCSS.article}
        variants={articleVariants}
        initial="hidden"
        animate="visible"
      >
        <Link to="/log" className={LogCSS.backLink}>
          ← Back to Log
        </Link>
        <div className={LogCSS.meta}>
          {entry.year} · {entry.context}
        </div>
        <h1 className={LogCSS.articleTitle}>{entry.title}</h1>
        <div className={LogCSS.body}>
          {entry.paragraphs.map((text, index) => (
            <React.Fragment key={index}>
              <p
                className={LogCSS.paragraph}
                dangerouslySetInnerHTML={{ __html: text }}
              />
              {entry.inlineImages?.[index] && (
                <img
                  src={getMediaUrl(entry.inlineImages[index])}
                  alt={`${entry.title} ${index + 1}`}
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                    borderRadius: "4px",
                    margin: "2rem 0",
                  }}
                />
              )}
              {entry.inlineVideos?.[index] && (
                <video
                  src={getMediaUrl(entry.inlineVideos[index])}
                  controls
                  playsInline
                  preload="metadata"
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                    borderRadius: "4px",
                    margin: "2rem 0",
                  }}
                />
              )}
            </React.Fragment>
          ))}
        </div>
        {entry.vimeoId && (
          <div
            style={{
              position: "relative",
              paddingBottom: "56.25%",
              height: 0,
              overflow: "hidden",
              marginTop: "2.5rem",
            }}
          >
            <iframe
              src={`https://player.vimeo.com/video/${entry.vimeoId}`}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                border: 0,
              }}
              referrerPolicy="strict-origin-when-cross-origin"
              allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
              allowFullScreen
              title={entry.title}
            />
          </div>
        )}
        {entry.images && entry.images.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", marginTop: "2.5rem" }}>
            {entry.images.map((filename, index) => (
              <img
                key={index}
                src={getMediaUrl(filename)}
                alt={`${entry.title} ${index + 1}`}
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            ))}
          </div>
        )}
        {entry.imageRow && entry.imageRow.length > 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "1rem",
              marginTop: "2.5rem",
            }}
          >
            {entry.imageRow.map((filename, index) => (
              <img
                key={index}
                src={getMediaUrl(filename)}
                alt={`${entry.title} ${index + 1}`}
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                  borderRadius: "4px",
                }}
              />
            ))}
          </div>
        )}
        {entry.videos && entry.videos.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", marginTop: "2.5rem" }}>
            {entry.videos.map((filename, index) => (
              <video
                key={index}
                src={getMediaUrl(filename)}
                controls
                playsInline
                preload="metadata"
                style={{ width: "100%", height: "auto", display: "block", borderRadius: "4px" }}
              />
            ))}
          </div>
        )}
      </motion.article>
      <Footer />
    </div>
  );
}

export default LogDetail;
