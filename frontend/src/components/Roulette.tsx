import { useState } from "react";
import { motion, useAnimation } from "framer-motion";
import type { Comment } from "../types";
import confetti from "canvas-confetti";

interface Props {
  participants: Comment[];
  onFinish: (winner: Comment) => void;
}

const ITEM_HEIGHT = 120;

const Roulette = ({ participants, onFinish }: Props) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const controls = useAnimation();

  // Create a very long list for a realistic spin effect
  const repeats = Math.max(10, Math.ceil(100 / participants.length));
  const displayList: Comment[] = [];
  for (let i = 0; i < repeats; i++) {
    displayList.push(...participants);
  }

  const startSpin = async () => {
    if (isSpinning || participants.length === 0) return;
    setIsSpinning(true);

    // Initial position reset
    await controls.set({ y: 0 });

    // Pick a random winner and find its position near the end of the list
    const realWinnerIndex = Math.floor(Math.random() * participants.length);
    const winnerItemIndex =
      (repeats - 2) * participants.length + realWinnerIndex;

    const targetY = -(winnerItemIndex * ITEM_HEIGHT);

    // Dynamic duration based on distance
    const duration = 6;

    await controls.start({
      y: targetY,
      transition: {
        duration: duration,
        ease: [0.15, 0, 0.1, 1], // Custom "Strong slow down" cubic-bezier
      },
    });

    // Fireworks!
    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.5 },
      colors: ["#FF0000", "#FFD700", "#00FF00", "#0000FF", "#FF00FF"],
    });

    setTimeout(() => {
      onFinish(participants[realWinnerIndex]);
    }, 1500);
  };

  return (
    <div>
      <h2>두구두구... 누가 당첨될까요?</h2>

      <div className="roulette-container">
        <div className="pointer"></div>
        <motion.div
          className="roulette-strip"
          animate={controls}
          initial={{ y: 0 }}
        >
          {displayList.map((p, idx) => (
            <div key={idx} className="roulette-item">
              @{p.username}
            </div>
          ))}
        </motion.div>
      </div>

      <button
        onClick={startSpin}
        disabled={isSpinning}
        style={{ width: "100%", fontSize: "1.2rem", padding: "1rem" }}
      >
        {isSpinning ? "추첨 중..." : "START!"}
      </button>
    </div>
  );
};

export default Roulette;
