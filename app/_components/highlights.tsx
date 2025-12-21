"use client";

import { rightImg, watchImg } from "@/utils";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import dynamic from "next/dynamic";
import Image from "next/image";
const VideoCarousel = dynamic(
  () => import("@/app/_components/video-carousel"),
  {
    ssr: false,
  }
);

export const HighLights = () => {
  useGSAP(() => {
    gsap.to("#title", { opacity: 1, y: 0 });
    gsap.to(".link", { opacity: 1, y: 0, duration: 1, stagger: 0.25 });
  }, []);
  return (
    <section
      id="highlights"
      className="w-screen h-full bg-zinc overflow-hidden common-padding"
    >
      <div className="screen-max-width">
        <div className="mb-12 w-full md:flex justify-between items-center">
          <h1 id="title" className="section-heading">
            Get the highlights.
          </h1>
          <div className="flex flex-wrap gap-5">
            <p className="link">
              Watch the film{" "}
              <Image
                src={watchImg}
                alt="Watch"
                width={18}
                height={18}
                className="ml-2"
              />
            </p>
            <p className="link">
              Watch the event{" "}
              <Image
                src={rightImg}
                alt="Right"
                width={12}
                height={12}
                className="ml-2"
              />
            </p>
          </div>
        </div>
        <VideoCarousel />
      </div>
    </section>
  );
};
