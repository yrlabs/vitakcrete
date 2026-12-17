import React from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import LogCSS from "../css/Log.module.css";
import logEntries from "../data/logData";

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
            <p
              key={index}
              className={LogCSS.paragraph}
              dangerouslySetInnerHTML={{ __html: text }}
            />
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
                src={`${import.meta.env.BASE_URL}images/${filename}`}
                alt={`${entry.title} ${index + 1}`}
                style={{ width: "100%", height: "auto", display: "block" }}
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
