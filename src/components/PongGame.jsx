import React, { useEffect, useRef, useState } from "react";
// import HydrationPopup from "./HydrationPopup";
import StartMenu from "./StartMenu";
import "../styles/PongGame.css";
import HydrationGirl from "./HydrationGirl";

const WIDTH = 900;
const HEIGHT = 500;

const PADDLE_WIDTH = 15;
const PADDLE_HEIGHT = 110;
const BALL_SIZE = 14;
const WIN_SCORE = 5;

export default function PongGame() {
  const canvasRef = useRef(null);

  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState("");
  const [showReminder, setShowReminder] = useState(false);

  const [playerScore, setPlayerScore] = useState(0);

  const [aiScore, setAiScore] = useState(0);
  const reminderRef = useRef(false);
  const gameOverRef = useRef(false);
  const gamePausedRef = useRef(true);
  const [resumeAttempts, setResumeAttempts] = useState(0);
  const [waterDrank, setWaterDrank] = useState(false);
  const [message, setMessage] = useState("Stay Hydrated 💙");
  const [showGirl, setShowGirl] = useState(false);
  const [girlState, setGirlState] = useState("walking");
  // walking | waiting | angry | happy | leaving

  const [gameStarted, setGameStarted] = useState(false);
const [difficulty, setDifficulty] = useState("medium");
const [countdown, setCountdown] = useState(3);
const [gamePaused, setGamePaused] = useState(true);

  const messages = [
    "💙 Stay Hydrated!",
    "🏆 Champions Drink Water",
    "🧠 Your Brain Needs Water",
    "💧 Health Comes First",
    "⚡ Water Makes You Faster",
    "😊 Take Care of Yourself",
  ];

  //   const handleDrinkWater = () => {
  //     setWaterDrank(true);
  // };

  const handleDrinkWater = () => {
    setWaterDrank(true);

    setGirlState("happy");
  };
 

  const handleResume = () => {
    if (!waterDrank) {
      setResumeAttempts((prev) => prev + 1);

      setGirlState("angry");
      setTimeout(()=>{

        setGirlState("waiting");

    },1200);


      return;
    }

    setGirlState("leaving");

    setTimeout(() => {
      setShowGirl(false);
      setShowReminder(false);
    }, 2000);
  };

const startGame = () => {

    setGameStarted(true);

    setGamePaused(true);

    setCountdown(3);

    let count = 3;

    const timer = setInterval(() => {

        count--;

        if (count > 0) {

            setCountdown(count);

        } else {

            setCountdown("GO!");

            setTimeout(() => {

    setGamePaused(false);

    setCountdown("");

},800);

            clearInterval(timer);

        }

    }, 1000);

};

useEffect(() => {
    reminderRef.current = showReminder;
    gameOverRef.current = gameOver;
    gamePausedRef.current = gamePaused;
}, [showReminder, gameOver, gamePaused]);
  useEffect(() => {
    const reminderTimer = setInterval(
      () => {
        // setShowReminder(true);
        setShowReminder(true);
        // setShowGirl(true);
        setShowGirl(true);
        setGirlState("walking");

        setTimeout(() => {
          setGirlState("waiting");
        }, 2200);
        setWaterDrank(false);
        setResumeAttempts(0);

        const random = messages[Math.floor(Math.random() * messages.length)];

        setMessage(random);
      },
      1 * 60 * 1000,
    ); // 5 minutes
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const left = {
      x: 20,
      y: HEIGHT / 2 - PADDLE_HEIGHT / 2,
      speed: 8,
    };

  const difficultySpeed = {
    easy:3,
    medium:5,
    hard:7,
    insane:9
};

const right = {
    x: WIDTH - 35,
    y: HEIGHT / 2 - PADDLE_HEIGHT / 2,
    speed: difficultySpeed[difficulty],
};

   const difficultyBall = {
    easy:5,
    medium:6,
    hard:7,
    insane:9,
};

const ball = {

    x: WIDTH/2,

    y: HEIGHT/2,

    vx:difficultyBall[difficulty],

    vy:4,

};

    // let playerScore = 0;
    // let aiScore = 0;

    const keys = {};

    function resetBall(direction = 1) {
      ball.x = WIDTH / 2;
      ball.y = HEIGHT / 2;
      // ball.vx = direction * 6;
      ball.vx = direction * difficultyBall[difficulty];
      ball.vy = Math.random() * 6 - 3;
    }

    function drawRect(x, y, w, h, color) {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    }

    function drawBall() {
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, BALL_SIZE / 2, 0, Math.PI * 2);
      ctx.fillStyle = "#fff";
      ctx.fill();
    }

    function drawCenterLine() {
      ctx.setLineDash([10, 10]);
      ctx.strokeStyle = "#777";
      ctx.beginPath();
      ctx.moveTo(WIDTH / 2, 0);
      ctx.lineTo(WIDTH / 2, HEIGHT);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    function draw() {
      ctx.fillStyle = "#111";
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      drawCenterLine();

      drawRect(left.x, left.y, PADDLE_WIDTH, PADDLE_HEIGHT, "#00e5ff");
      drawRect(right.x, right.y, PADDLE_WIDTH, PADDLE_HEIGHT, "#ff5252");

      drawBall();

      // drawScore();
    }

    function update() {
      // Keyboard movement
      if (keys["ArrowUp"]) {
        left.y -= left.speed;
      }

      if (keys["ArrowDown"]) {
        left.y += left.speed;
      }

      left.y = Math.max(0, Math.min(HEIGHT - PADDLE_HEIGHT, left.y));

      // AI follows ball
      const target = ball.y - PADDLE_HEIGHT / 2;

      if (right.y < target) {
        right.y += right.speed;
      } else {
        right.y -= right.speed;
      }

      right.y = Math.max(0, Math.min(HEIGHT - PADDLE_HEIGHT, right.y));

      // Ball movement
      ball.x += ball.vx;
      ball.y += ball.vy;

      // Top/bottom collision
      if (ball.y <= BALL_SIZE / 2 || ball.y >= HEIGHT - BALL_SIZE / 2) {
        ball.vy *= -1;
      }

      // Left paddle collision
      if (
        ball.x - BALL_SIZE / 2 <= left.x + PADDLE_WIDTH &&
        ball.y >= left.y &&
        ball.y <= left.y + PADDLE_HEIGHT &&
        ball.vx < 0
      ) {
        ball.vx *= -1.05;

        const delta = ball.y - (left.y + PADDLE_HEIGHT / 2);

        ball.vy = delta * 0.2;
      }

      // Right paddle collision
      if (
        ball.x + BALL_SIZE / 2 >= right.x &&
        ball.y >= right.y &&
        ball.y <= right.y + PADDLE_HEIGHT &&
        ball.vx > 0
      ) {
        ball.vx *= -1.05;

        const delta = ball.y - (right.y + PADDLE_HEIGHT / 2);

        ball.vy = delta * 0.2;
      }

      // Player missed
      if (ball.x < 0) {
        // aiScore++;
        // setAiScore((prev) => prev + 1);
        setAiScore((prev) => {
          const score = prev + 1;

          if (score >= WIN_SCORE) {
            setWinner("AI");

            setGameOver(true);
            gameOverRef.current = true;
          }

          return score;
        });
        resetBall(1);
      }

      // AI missed
      if (ball.x > WIDTH) {
        // playerScore++;
        // setPlayerScore((prev) => prev + 1);
        setPlayerScore((prev) => {
          const score = prev + 1;

          if (score >= WIN_SCORE) {
            setWinner("PLAYER");

            setGameOver(true);
            gameOverRef.current = true;
          }

          return score;
        });
        resetBall(-1);
      }
    }

    function gameLoop() {
      if (!reminderRef.current) {
        // update();
if (!gameOverRef.current && !gamePausedRef.current) {
    update();
}
      }

      draw();

      animationId = requestAnimationFrame(gameLoop);
    }

    function handleMouse(e) {
      const rect = canvas.getBoundingClientRect();
      const y = e.clientY - rect.top;

      left.y = y - PADDLE_HEIGHT / 2;

      left.y = Math.max(0, Math.min(HEIGHT - PADDLE_HEIGHT, left.y));
    }

    const keyDown = (e) => {
      keys[e.key] = true;
    };

    const keyUp = (e) => {
      keys[e.key] = false;
    };

    canvas.addEventListener("mousemove", handleMouse);

    window.addEventListener("keydown", keyDown);
    window.addEventListener("keyup", keyUp);

    let animationId = requestAnimationFrame(gameLoop);

    return () => {
      clearInterval(reminderTimer);
      cancelAnimationFrame(animationId);

      canvas.removeEventListener("mousemove", handleMouse);

      window.removeEventListener("keydown", keyDown);
      window.removeEventListener("keyup", keyUp);
    };
  }, []);

  return (
    <div className="game-container">
      {
    !gameStarted && (
        <StartMenu
            onStart={startGame}
            difficulty={difficulty}
            setDifficulty={setDifficulty}
        />
    )
}
     {gameStarted && (

<div className="score-board">
        <div>
          <span>PLAYER</span>

          <br />

          <strong>{playerScore}</strong>
        </div>

        <div>
          <span>AI</span>

          <br />

          <strong>{aiScore}</strong>
        </div>
      </div>
      )}

      {gameStarted && (

<div className="game-title">🏓 React Pong Game</div>)}

      <canvas
        ref={canvasRef}
        width={WIDTH}
        height={HEIGHT}
        className="game-canvas"
      />
      {
gameOver && (

<div className="game-over">

<h1>

{winner==="PLAYER"
?"🏆 YOU WIN"
:"🤖 AI WINS"}

</h1>

<button
onClick={()=>window.location.reload()}
>

Play Again

</button>

</div>

)
}

      {
    gameStarted &&
    gamePaused &&
    !gameOver && (
        <div className="countdown">

            {countdown}

        </div>
    )
}

      {gameStarted && showReminder && (
  <HydrationGirl
          show={showGirl}
          state={girlState}
          message={message}
          resumeAttempts={resumeAttempts}
          waterDrank={waterDrank}
          onDrink={handleDrinkWater}
          onResume={handleResume}
        />
      )}
    </div>
  );
}
