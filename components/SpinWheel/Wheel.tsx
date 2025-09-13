import React, { useEffect, useRef, useState } from "react";
import { Wheel } from "react-custom-roulette";
import SpinButton from "./SpinButton";

const data = [
  {
    option: "0.0005 MON",
    style: { backgroundColor: "#8E44AD", textColor: "#F8FAFC" },
  },
  {
    option: "0.002 MON",
    style: { backgroundColor: "#7D3C98", textColor: "#FFFFFF" },
  },
  {
    option: "0.1 MON",
    style: { backgroundColor: "#6C3483", textColor: "#F9FAFB" },
  },
  {
    option: "0.001 MON",
    style: { backgroundColor: "#5B2C6F", textColor: "#FFFBEB" },
  },
  {
    option: "0.003 MON",
    style: { backgroundColor: "#4A235A", textColor: "#F0F9FF" },
  },
  {
    option: "Nothing!",
    style: { backgroundColor: "#391B46", textColor: "#f9fafa" },
  },
];

type WheelSpinProps = {
  setShowResult: (result: boolean) => void;
  setDailySpins: (spins: number) => void;
  setTotalSpins: (spins: number) => void;
  setWinDetails: (win: string) => void;
  canSpin: boolean;
  totalSpins: number;
  dailySpins: number;
  saveData: (totalSpins: number, dailySpin: number) => void;
};

const WheelSpin = ({
  setShowResult,
  setWinDetails,
  dailySpins,
  totalSpins,
  canSpin,
  saveData,
}: WheelSpinProps) => {
  const [mustSpin, setMustSpin] = useState(false);
  const [prizeNumber, setPrizeNumber] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleSpinClick = () => {
    if (!mustSpin && canSpin) {
      const newPrizeNumber = Math.floor(Math.random() * data.length);
      setPrizeNumber(newPrizeNumber);
      setWinDetails(data[newPrizeNumber].option);
      setMustSpin(true);

      if (audioRef.current && !isPlaying) {
        audioRef.current.play();
      }
    }
  };

  const handleStopSpin = () => {
    setMustSpin(false);
    setShowResult(true);

    if (audioRef.current && isPlaying) {
      audioRef.current.pause();
    }

    // Update statistics
    const newDailySpins = dailySpins + 1;
    const newTotalSpins = totalSpins + 1;

    saveData(newDailySpins, newTotalSpins);
  };

  // useEffect(() => {
  //   if (audioRef.current) {
  //     if (isPlaying) {
  //       audioRef.current.play();
  //     } else {
  //       audioRef.current.pause();
  //     }
  //   }
  // }, [isPlaying]);

  return (
    <div className="w-full flex flex-col items-center justify-center mb-4">
      <audio
        className="hidden"
        ref={audioRef}
        src="/wheel-sound.mp3"
        // onTimeUpdate={handleTimeUpdate}
        // onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => setIsPlaying(false)}
      />
      <div className="relative">
        <Wheel
          outerBorderColor="#3498DB"
          mustStartSpinning={mustSpin}
          prizeNumber={prizeNumber}
          data={data}
          onStopSpinning={handleStopSpin}
          pointerProps={{ style: {} }}
          innerBorderColor="blue"
          outerBorderWidth={8}
          radiusLineColor="#3498DB"
        />
      </div>

      <SpinButton
        canSpin={canSpin}
        handleSpinClick={handleSpinClick}
        mustSpin={mustSpin}
      />
    </div>
  );
};

export default WheelSpin;
