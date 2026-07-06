import React from "react";
import "../styles/HydrationPopup.css";
import girl from "../assets/girl.svg";
import HydrationGirl from "./HydrationGirl";
const HydrationPopup = ({ onResume }) => {
  return (
    <div className="hydration-overlay">
      <div className="hydration-card">

        {/* <img
          src={girl}
          alt="Girl"
          className="girl-image"
        /> */}
        {/* <HydrationGirl show={true} /> */}

        <h2>💧 Hydration Time!</h2>

        <p>
          Hey Gamer! 👋
          <br />
          You've been playing for <b>5 minutes</b>.
          <br />
          Please drink some water and stay healthy.
        </p>

        <div className="button-group">

          <button
            className="water-btn"
            onClick={onResume}
          >
            🥤 I Drank Water
          </button>

          <button
            className="resume-btn"
            onClick={onResume}
          >
            ▶ Resume Game
          </button>

        </div>

      </div>
    </div>
  );
};

export default HydrationPopup;