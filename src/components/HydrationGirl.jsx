import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import girl from "../assets/girl.png";
import "../styles/HydrationGirl.css";

export default function HydrationGirl({
  show,
  state,
  message,
  resumeAttempts,
  waterDrank,
  onDrink,
  onResume,
}) {
  // const [girlMessage, setGirlMessage] = useState(message);
  const [girlMessage, setGirlMessage] = useState(message);
  const [girlEmoji, setGirlEmoji] = useState("😊");
  const [buttonPosition, setButtonPosition] = useState({ x: 0, y: 0 });

// const moveResumeButton = () => {

//     if (waterDrank) return;

//     if (resumeAttempts >= 3) {

//         const x = Math.random() * 260 - 130;
//         const y = Math.random() * 120 - 60;

//         setButtonPosition({ x, y });

//         // setGirlMessage("😂 Nice try! Drink water first.");

//     }

// };
  useEffect(() => {

    if(state==="walking"){

        setGirlEmoji("🚶‍♀️");
        setGirlMessage("Walking to you...");

    }

    if(state==="waiting"){

        setGirlEmoji("😊");
        setGirlMessage(message);

    }

    if(state==="angry"){

        setGirlEmoji("🙅‍♀️");

        if(resumeAttempts===1){

setGirlMessage("Please drink some water first.");
        }

        else if(resumeAttempts===2){

            setGirlMessage(" I'm waiting...");

        }

        else{

setGirlMessage("Take one sip, then continue.");
        }

    }

    if(state==="happy"){

        setGirlEmoji("🥳");
setGirlMessage("Thanks! You can continue now.");
    }

    if(state==="leaving"){

        setGirlEmoji("👋");
setGirlMessage("Have fun!");
    }

},[
state,
resumeAttempts,
message
]);
  if (!show) return null;

  return (
    <motion.div
      className="hydration-scene"
      initial={{ x: 600 }}
      animate={{ x: 0 }}
      exit={{ x: 600 }}
      transition={{
        duration: 2,
      }}
    >
      <div className="portal"></div>

      <motion.img
        src={girl}
        alt="Girl"
        className="girl-image"
        // animate={{
        //   y: [0, -8, 0],
        //   rotate: resumeAttempts >= 1 ? [0, -5, 5, -5, 0] : 0,
        // }}

        animate={{

y:[0,-8,0],

rotate:

state==="angry"

?[0,-12,12,-12,12,0]

:0,

scale:

state==="happy"

?[1,1.05,1]

:1

}}
        transition={{
          duration: 0.5,
          repeat: Infinity,
        }}
      />

<div className="girl-message">

{/* <h2>{girlEmoji}</h2> */}

<p>{girlMessage}</p>

</div>
      <div className="hydration-buttons">
        <button className="drink-btn" onClick={onDrink}>
          🥤 I Drank Water
        </button>

        <motion.button
    className="resume-btn"
    //  disabled={!waterDrank}

    style={{

        transform:`translate(${buttonPosition.x}px,${buttonPosition.y}px)`

    }}

   animate={
state==="angry"
?{
x:[0,-8,8,-8,8,0]
}
:{}
}

    transition={{ duration:.3 }}

    // onMouseEnter={moveResumeButton}

    onClick={onResume}

>

▶ Continue Game

</motion.button>
      </div>
    </motion.div>
  );
}
