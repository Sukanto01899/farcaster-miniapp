import Image from "next/image";
import React from "react";
import { formatUnits, parseEther } from "viem";
import { useAccount, useBalance } from "wagmi";

type TokenProps = {
  name: string;
  code: string;
  img: string;
  address: `0x${string}` | undefined;
  decimal: number;
};

const Token = ({ name, code, img, address, decimal }: TokenProps) => {
  const { address: userAddress } = useAccount();
  const { data: balance } = useBalance({
    address: userAddress,
    token: address,
  });
  return (
    <div className="flex justify-between p-2 bg-indigo-200-20 backdrop-blur-md rounded-md">
      <div className="flex items-center gap-2">
        <Image
          className="rounded-full"
          src={img}
          alt="token img"
          width={24}
          height={24}
        />
        <div>
          <h2 className="text-sm">{name}</h2>
          <p className="text-xs">{code}</p>
        </div>
      </div>

      <div>{balance ? balance.formatted.slice(0, 6) : "0.00"}</div>
    </div>
  );
};

export default Token;
