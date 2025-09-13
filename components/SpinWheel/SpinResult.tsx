import { contractAbi } from "@/abi/abi";
import { Coins, Frown, Trophy } from "lucide-react";
import React from "react";
import { parseEther } from "viem";
import { useWriteContract } from "wagmi";
import { useFrame } from "../farcaster-provider";
import { APP_URL } from "@/lib/constants";

type SpinResultProps = {
  selectedPrize: string;
  setShowResult: (result: boolean) => void;
};

const SpinResult = ({ selectedPrize, setShowResult }: SpinResultProps) => {
  const { context, actions } = useFrame();

  const fid = context?.user?.fid;
  const username = context?.user?.username;
  const pfpUrl = context?.user?.pfpUrl;

  const { writeContract, isPending, isSuccess, isPaused, isError } =
    useWriteContract();

  const claimPrize = () => {
    if (!selectedPrize || isPending || isSuccess) return;
    const amount = selectedPrize.split(" ")[0];

    if (typeof parseFloat(amount) === "string") return;

    writeContract({
      abi: contractAbi.claimPrize.abi,
      address: contractAbi.claimPrize.address,
      functionName: "claimPrize",
      args: [parseEther(amount)],
    });
  };

  const handleGenerateCustomOGImage = () => {
    const ogImageUrl = `${APP_URL}/api/og?username=${username}&image=${pfpUrl}`;
    actions?.composeCast({
      text: `I claimed ${selectedPrize} using Monad Jam Mini App!`,
      embeds: [ogImageUrl],
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-violet-600/20 backdrop-blur-md rounded-3xl p-8 text-center max-w-md w-full transform">
        {selectedPrize === "Nothing!" ? (
          <Frown className="mx-auto mb-4 text-yellow-500" size={48} />
        ) : (
          <Trophy className="mx-auto mb-4 text-yellow-500" size={48} />
        )}
        <h2 className="text-3xl font-bold mb-4 text-white">
          {selectedPrize === "Nothing!" ? "Bad Luck!" : "Congratulations!"}
        </h2>
        {selectedPrize !== "Nothing!" && (
          <div className="flex items-center justify-center gap-2 mb-6">
            <Coins className="text-yellow-500" size={24} />
            <span className="text-2xl font-bold text-green-600">
              +{selectedPrize}
            </span>
          </div>
        )}

        {selectedPrize === "Nothing!" ? (
          "Try again!"
        ) : (
          <button
            onClick={claimPrize}
            disabled={isPending}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold hover:shadow-lg animate-bounce transition-shadow"
          >
            Claim!
          </button>
        )}

        <div className="flex justify-between items-center mt-4">
          <button onClick={() => setShowResult(false)} className="px-6 py-2">
            Close!
          </button>
          <button
            onClick={handleGenerateCustomOGImage}
            className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-blue-400 text-white rounded-full"
          >
            Share
          </button>
        </div>
      </div>
    </div>
  );
};

export default SpinResult;
