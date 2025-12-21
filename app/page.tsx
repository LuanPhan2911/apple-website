import { Hero } from "./_components/hero";
import { HighLights } from "./_components/highlights";
import { NavBar } from "./_components/navbar";

export default function Home() {
  return (
    <main className="bg-black">
      <NavBar />
      <Hero />
      <HighLights />
    </main>
  );
}
