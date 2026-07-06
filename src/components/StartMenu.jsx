

import { motion } from "framer-motion";
import "../styles/StartMenu.css";

export default function StartMenu({
  onStart,
  difficulty,
  setDifficulty,
}) {
  return (
    <div className="start-screen">

      <motion.div
        className="menu-card"
        initial={{
          opacity: 0,
          scale: 0.9,
          y: 30,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
        }}
      >

        {/* Logo */}

        <div className="logo-wrapper">

          <span className="dot left-dot"></span>

          <motion.h1
            className="game-logo"
            animate={{
              textShadow: [
                "0 0 12px rgba(0,229,255,.4)",
                "0 0 28px rgba(0,229,255,.7)",
                "0 0 12px rgba(0,229,255,.4)",
              ],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          >
            PONG
          </motion.h1>

          <span className="dot right-dot"></span>

        </div>

        <p className="subtitle">

Healthy Gaming Edition
        </p>

        <div className="title-line">

          <span className="blue-line"></span>

          <span className="orange-line"></span>

        </div>

        {/* Difficulty */}

        <div className="difficulty-box">

          <label>
            DIFFICULTY
          </label>

          <div className="select-wrapper">

            <select
              value={difficulty}
              onChange={(e) =>
                setDifficulty(e.target.value)
              }
            >
              <option value="easy">
                Easy
              </option>

              <option value="medium">
                Medium
              </option>

              <option value="hard">
                Hard
              </option>

              <option value="insane">
                Insane
              </option>

            </select>

          </div>

        </div>

        {/* Button */}

        <motion.button
          className="play-btn"
          whileHover={{
            scale: 1.02,
          }}
          whileTap={{
            scale: 0.98,
          }}
          onClick={onStart}
        >
          ▶ START MATCH
        </motion.button>

        {/* Footer */}

        <div className="menu-footer">

          <div className="footer-item">

            <span className="footer-icon">
              🎮
            </span>

            <span>
              Control with Mouse or
              <span className="key">
                ↑ ↓
              </span>
              Keys
            </span>

          </div>

          <div className="footer-divider"></div>

          <div className="footer-item">

            <span className="footer-icon trophy">
              🏆
            </span>

            <span>
              First to 5 points wins
            </span>

          </div>

        </div>

      </motion.div>

    </div>
  );
}