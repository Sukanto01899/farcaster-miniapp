"use client";

import { FarcasterActions } from "@/components/Home/FarcasterActions";
import { User } from "@/components/Home/User";
import { WalletActions } from "@/components/Home/WalletActions";
import { NotificationActions } from "./NotificationActions";
import CustomOGImageAction from "./CustomOGImageAction";
import { Haptics } from "./Haptics";
import { Menu } from "../common/Menu";
import SpinWheelGame from "../SpinWheel";
import ConnectedAddress from "../common/ConnectedAddress";
import { useFrame } from "../farcaster-provider";
import Quiz from "../Quiz";
import { Profile } from "../Profile";
const background =
  "radial-gradient(circle at 30% 40%, rgba(139,92,246,0.2) 0%, transparent 60%),radial-gradient(circle at 70% 60%, rgba(59,130,246,0.1) 0%, transparent 50%),conic-gradient(from 180deg at 50% 50%, #000000 0deg, #1A1A2E 60deg, #16213E 120deg, #0F3460 180deg, #000000 240deg, #1A1A2E 300deg, #000000 360deg)";

export function Demo() {
  const { route } = useFrame();
  return (
    <div
      style={{
        background: background,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="w-full flex flex-col items-center overflow-x-hidden"
    >
      <ConnectedAddress />
      <div className="flex flex-col w-full h-screen items-center justify-center">
        {/* <User />
          <FarcasterActions />
          <NotificationActions />
          <WalletActions />
          <CustomOGImageAction />
          <Haptics /> */}
        {route === "spin" && <SpinWheelGame />}
        {route === "quiz" && <Quiz />}
        {route === "profile" && <Profile />}
      </div>
      <Menu />
    </div>
  );
}
