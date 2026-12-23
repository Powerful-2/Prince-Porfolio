import { motion } from "framer-motion";
import { aboutSection, twoWorlds } from "../data/portfolioData";
import {
  EDITORIAL_EASE,
  SPRING_TACTILE,
  staggerContainer,
  staggerItem,
} from "../utils/motion";
import "./About.css";

export default function About() {
  return (
    <>
      {/* ABOUT SECTION */}
      <section
        id="about"
        className="editorial-section container"
        aria-labelledby="about-heading"
      >
        <motion.div
          className="section-header-split"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
        >
          <div>
            <span className="editorial-eyebrow">{aboutSection.eyebrow}</span>
            <h2 id="about-heading" className="editorial-h2">
              {aboutSection.headline}
            </h2>
          </div>

          <div className="about-paragraphs">
            {aboutSection.paragraphs.map((paragraph, i) => (
              <p key={i} className="editorial-lead-story">
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>

        {/* 01 Understand · 02 Build · 03 Improve */}
        <motion.div
          className="pillars-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {aboutSection.pillars.map((pillar) => (
            <motion.article
              key={pillar.num}
              className="pillar-card"
              variants={staggerItem}
              whileHover={{ y: -5, transition: SPRING_TACTILE }}
            >
              <span className="pillar-num">{pillar.num} —</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </section>

      {/* TWO WORLDS. ONE MINDSET. */}
      <section
        id="journey"
        className="two-worlds-wrapper"
        aria-labelledby="worlds-heading"
      >
        <div className="container">
          <motion.div
            className="worlds-top"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          >
            <span className="editorial-eyebrow">{twoWorlds.eyebrow}</span>
            <h2 id="worlds-heading" className="editorial-h2">
              {twoWorlds.headline}
            </h2>
          </motion.div>

          <motion.div
            className="worlds-grid"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {twoWorlds.worlds.map((world) => (
              <motion.div
                key={world.title}
                className="world-card"
                variants={staggerItem}
                whileHover={{ y: -5, transition: SPRING_TACTILE }}
              >
                <span className="world-sub">{world.subtitle}</span>
                <h3>{world.title}</h3>
                <p className="world-summary">{world.summary}</p>
                <ul className="world-traits">
                  {world.traits.map((trait) => (
                    <li key={trait}>{trait}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>

          <motion.p
            className="worlds-closing"
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
          >
            “{twoWorlds.closing}”
          </motion.p>

          <motion.div
            className="proof-strip"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {twoWorlds.proofSignals.map((signal) => (
              <motion.div
                key={signal.label}
                className="proof-item"
                variants={staggerItem}
              >
                <span className="proof-value">{signal.value}</span>
                <span className="proof-label">{signal.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
