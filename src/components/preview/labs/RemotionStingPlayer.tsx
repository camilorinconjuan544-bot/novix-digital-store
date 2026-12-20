"use client";

import dynamic from "next/dynamic";
import { NovixSting } from "@/remotion/NovixSting";

const Player = dynamic(() => import("@remotion/player").then((mod) => mod.Player), { ssr: false });

export function RemotionStingPlayer({ controls = true }: { controls?: boolean }) {
  return (
    <Player
      component={NovixSting}
      durationInFrames={180}
      compositionWidth={1080}
      compositionHeight={1080}
      fps={30}
      controls={controls}
      loop
      autoPlay
      style={{ width: "100%", aspectRatio: "1 / 1" }}
    />
  );
}
