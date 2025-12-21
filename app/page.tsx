import { Hero } from "./_components/hero";
import { NavBar } from "./_components/navbar";

export default function Home() {
  return (
    <main className="bg-black">
      <NavBar />
      <Hero />
    </main>
  );
}
