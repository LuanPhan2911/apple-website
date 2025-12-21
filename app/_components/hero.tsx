"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import { heroVideo, smallHeroVideo } from "@/utils";
import { useEffect, useState } from "react";
import Link from "next/link";

export const Hero = () => {
  useGSAP(() => {
    gsap.to(".hero-title", {
      opacity: 1,
      delay: 1.5,
    });
    gsap.to("#action", {
      opacity: 1,
      y: -50,
      delay: 1.5,
    });
  }, []);

  const [videoSrc, setVideoSrc] = useState<string | undefined>();

  const handleVideoSrcSet = () => {
    if (window.innerWidth < 760) {
      setVideoSrc(smallHeroVideo);
    } else {
      setVideoSrc(heroVideo);
    }
  };
  useEffect(() => {
    handleVideoSrcSet();
    window.addEventListener("resize", handleVideoSrcSet);
    return () => {
      window.removeEventListener("resize", handleVideoSrcSet);
    };
  }, []);

  return (
    <section className="w-full nav-height bg-black relative">
      <div className="h-5/6 w-full flex-center flex-col">
        <p className="hero-title">iPhone 15 Pro</p>
        <div className="md:w-10/12 w-9/12">
          <video autoPlay muted playsInline key={videoSrc}>
            <source src={videoSrc} type="video/mp4"></source>
          </video>
        </div>
      </div>
      <div
        id="action"
        className="flex flex-col items-center opacity-0 translate-y-20"
      >
        <Link href={"#highlight"} className="btn">
          Buy
        </Link>
        <p className="font-normal text-xl">From $199/month or $999</p>
      </div>
    </section>
  );
};
