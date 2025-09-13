"use client";

import { Demo } from "@/components/Home";
import { useFrame } from "@/components/farcaster-provider";
import { SafeAreaContainer } from "@/components/safe-area-container";
import Image from "next/image";

export default function Home() {
  const { context, isLoading, isSDKLoaded } = useFrame();

  if (isLoading) {
    return (
      <SafeAreaContainer insets={context?.client.safeAreaInsets}>
        <div className="flex w-full min-h-screen bg-gradient-to-tr from-violet-800 via-purple-800 to-indigo-800 flex-col items-center justify-center p-4 space-y-8">
          <Image
            src="/images/splash2.png"
            alt="loading image"
            width={150}
            height={150}
            className="animate-pulse"
          />
        </div>
      </SafeAreaContainer>
    );
  }

  if (!isSDKLoaded) {
    return (
      <SafeAreaContainer insets={context?.client.safeAreaInsets}>
        <div className="flex min-h-screen flex-col items-center justify-center p-4 space-y-8">
          <h1 className="text-3xl font-bold text-center">
            No farcaster SDK found, please use this miniapp in the farcaster app
          </h1>
        </div>
      </SafeAreaContainer>
    );
  }

  return (
    <SafeAreaContainer insets={context?.client.safeAreaInsets}>
      <Demo />
    </SafeAreaContainer>
  );
}
