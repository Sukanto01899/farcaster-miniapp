import App from "@/components/pages/app";
import { APP_URL } from "@/lib/constants";
import type { Metadata } from "next";

const frame = {
  version: "next",
  imageUrl: `${APP_URL}/images/feed.png`,
  button: {
    title: "Play",
    action: {
      type: "launch_frame",
      name: "MonadJam Game",
      url: APP_URL,
      splashImageUrl: `${APP_URL}/images/splash2.png`,
      splashBackgroundColor: "#f7f7f7",
    },
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "MonadJam MiniGame",
    openGraph: {
      title: "MonadJam Farcaster MiniGame",
      description: "A monad ecosystem mini game for fun and earn!",
    },
    other: {
      "fc:frame": JSON.stringify(frame),
    },
  };
}

export default function Home() {
  return <App />;
}
