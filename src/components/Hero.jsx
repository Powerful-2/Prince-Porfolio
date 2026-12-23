import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from "framer-motion";
import { personalInfo } from "../data/portfolioData";
import { EDITORIAL_EASE } from "../utils/motion";
import princePhoto from "../assets/Prince.jpg";
import "./Hero.css";

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Subtle vertical parallax on scroll
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const bgTypeParallaxY = useTransform(scrollYProgress, [0, 1], [0, -35]);

  // Cursor 3D spring tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 95, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 95, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const words = [
    { text: "UNDERSTAND.", accent: false },
    { text: "BUILD.", accent: false },
    { text: "IMPROVE.", accent: true },
  ];

  return (
    <section ref={sectionRef} id="home" className="editorial-hero container">
      {/* LEFT 55% — Masked Line Reveals */}
      <div className="hero-left">
        <motion.span
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
        >
          {personalInfo.eyebrow}
        </motion.span>

        <h1 className="hero-display-title">
          {words.map((word, idx) => (
            <span key={word.text} className="title-line-mask">
              <motion.span
                className={word.accent ? "accent-word" : ""}
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.1 + idx * 0.11,
                  ease: EDITORIAL_EASE,
                }}
              >
                {word.text}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="hero-supporting-text"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.45, ease: EDITORIAL_EASE }}
        >
          {personalInfo.supportingCopy}
        </motion.p>

        <motion.div
          className="hero-btn-group"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.58, ease: EDITORIAL_EASE }}
        >
          <a href="#work" className="btn-editorial-primary">
            VIEW MY WORK <span aria-hidden="true">→</span>
          </a>
          <a href="#contact" className="btn-editorial-secondary">
            LET'S TALK <span aria-hidden="true">→</span>
          </a>
        </motion.div>
      </div>

      {/* RIGHT 45% — Parallax & Spring Tilt Portrait */}
      <motion.div
        className="hero-right"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          y: portraitParallaxY,
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.2, ease: EDITORIAL_EASE }}
      >
        <motion.div
          className="portrait-bg-type"
          style={{ y: bgTypeParallaxY }}
          aria-hidden="true"
        >
          SYS // 01
        </motion.div>

        <div className="editorial-portrait-frame">
          <div className="orange-light-streak" aria-hidden="true" />
          <div className="editorial-grid-lines" aria-hidden="true" />

          <img
            src={princePhoto}
            alt="Prince Chinonso — Engineering-minded Frontend Developer"
            className="editorial-portrait-img"
          />

          <div className="tech-spec-tag top-left">
            <span>LOC // LAGOS, NG</span>
          </div>
          <div
            className="tech-spec-tag bottom-right"
            style={{ transform: "translateZ(25px)" }}
          >
            <span className="spec-dot" /> {personalInfo.portraitBadge}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
