import { motion } from "framer-motion";
import { strengthList, processSteps } from "../data/portfolioData";
import {
  EDITORIAL_EASE,
  SPRING_TACTILE,
  staggerContainer,
  staggerItem,
} from "../utils/motion";
import "./CapabilitiesProcess.css";

export default function CapabilitiesProcess() {
  return (
    <>
      {/* STRENGTHS */}
      <section
        id="skills"
        className="editorial-section container"
        aria-labelledby="capabilities-heading"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
        >
          <span className="editorial-eyebrow">CORE STRENGTHS</span>
          <h2 id="capabilities-heading" className="editorial-h2">
            STRENGTHS
          </h2>
        </motion.div>

        <motion.div
          className="capabilities-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {strengthList.map((item) => (
            <motion.div
              key={item.num}
              className="capability-card"
              variants={staggerItem}
              whileHover={{ y: -5, transition: SPRING_TACTILE }}
            >
              <span className="cap-index">{item.num} —</span>
              <h3>{item.title}</h3>
              <p className="cap-desc">{item.description}</p>
              <ul className="cap-tech-list">
                {item.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* METHODOLOGY */}
      <section
        className="editorial-section container"
        aria-labelledby="process-heading"
      >
        <motion.div
          className="process-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
        >
          <span className="editorial-eyebrow">METHODOLOGY</span>
          <h2 id="process-heading" className="editorial-h2">
            HOW I THINK
          </h2>
        </motion.div>

        <motion.div
          className="process-list"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {processSteps.map((step, idx) => (
            <motion.div
              key={step.num}
              className="process-row"
              variants={staggerItem}
            >
              <span className="process-num">
                {step.num} {idx < processSteps.length - 1 ? "↓" : ""}
              </span>
              <h3 className="process-title">{step.title}</h3>
              <p className="process-detail">{step.detail}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </>
  );
}
