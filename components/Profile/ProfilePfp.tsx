import React, { useEffect, useState } from "react";
import { useFrame } from "../farcaster-provider";
import { tokens } from "@/lib/tokens";
import Token from "./Token";

const ProfilePfp = () => {
  const { context } = useFrame();
  const [totalSpins, setTotalSpins] = useState(0);

  useEffect(() => {
    const savedData = JSON.parse(
      localStorage.getItem("animalSpinData") || "{}"
    );

    setTotalSpins(savedData.totalSpins || 0);
  }, []);

  return (
    <div className="flex flex-col items-center gap-2 mt-6 mx-4">
      <div className="w-24 h-24 ring-1 rounded-full overflow-hidden bg-indigo-500">
        {context?.user?.pfpUrl && (
          <img
            src={context?.user?.pfpUrl}
            className="w-full h-full rounded-full"
            alt="User Profile"
            width={56}
            height={56}
          />
        )}
      </div>

      <div className="text-center">
        <p className="text-lg">{context?.user?.displayName}</p>
        <p className="text-sm text-gray-300">@{context?.user?.username}</p>
      </div>

      <div className="bg-indigo-200/20 backdrop-blur-md shadow-sm rounded-xl w-full grid grid-cols-2 gap-2 p-3">
        <div className=" backdrop-blur-md rounded-md overflow-hidden p-2 text-sm flex justify-between">
          Total spins:{" "}
          <span className="text-md font-semibold">{totalSpins}</span>
        </div>
        <div className="backdrop-blur-md rounded-md overflow-hidden p-2 text-sm flex justify-between">
          Total quiz: <span>56</span>
        </div>
        <div className="backdrop-blur-md rounded-md overflow-hidden p-2 text-sm flex justify-between">
          Mon balance: <span>56</span>
        </div>
        <div className="backdrop-blur-md rounded-md overflow-hidden p-2 text-sm flex justify-between">
          Right answer: <span>56</span>
        </div>
      </div>

      {/* Balance */}
      <div className="bg-indigo-300/20 w-full backdrop-blur-md rounded-md overflow-hidden p-2 text-sm shadow-md">
        <h2>My balance </h2>

        <div className="mt-4 flex flex-col gap-1 max-h-36 overflow-x-auto ">
          {tokens.map((token) => (
            <Token {...token} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfilePfp;
