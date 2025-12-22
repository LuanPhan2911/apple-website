"use client";
import dynamic from "next/dynamic";
import { Hero } from "./_components/hero";
import { HighLights } from "./_components/highlights";

import { NavBar } from "./_components/navbar";
const Model = dynamic(() => import("./_components/model"), {
  ssr: false,
});
export default function Home() {
  return (
    <main className="bg-black" id="root">
      <NavBar />
      <Hero />
      <HighLights />
      <Model />
    </main>
  );
}
