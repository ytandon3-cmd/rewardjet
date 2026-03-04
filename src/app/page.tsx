"use client";
import dynamic from "next/dynamic";

const RewardJet = dynamic(() => import("../components/RewardJet"), {
  ssr: false,
});

export default function Home() {
  return <RewardJet />;
}
