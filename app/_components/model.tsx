"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ModelView } from "./model-view";
import { yellowImg } from "@/utils";
import { useRef, useState } from "react";
import { models } from "@/constants";

import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { View } from "@react-three/drei";

export type ModelType = {
  title: string;
  color: string[];
  img: string;
};
const Model = () => {
  const [model, setModel] = useState<ModelType>({
    title: "iPhone 15 Pro in Natural Titanium",
    color: ["#8F8A81", "#FFE7B9", "#6F6C64"],
    img: yellowImg,
  });
  const cameraControl = useRef(null);

  const groupModel = useRef(new THREE.Group());

  const [rotation, setRotation] = useState(0);
  useGSAP(() => {
    gsap.to("#heading", {
      opacity: 1,
      y: 0,
    });
  }, []);

  return (
    <section className="common-padding">
      <div className="screen-max-width">
        <h1 id="heading" className="section-heading">
          Take a closer look.
        </h1>
        <div className="flex flex-col items-center mt-5">
          <div className="w-full h-[75vh] md:h-[90vh] overflow-hidden relative">
            <ModelView
              cameraControlRef={cameraControl}
              groupRef={groupModel}
              item={model}
              setRotation={setRotation}
            />
            <Canvas
              className="w-full h-full"
              style={{
                position: "fixed",
                top: 0,
                bottom: 0,
                left: 0,
                right: 0,
                overflow: "hidden",
              }}
              eventSource={document.getElementById("root")!}
            >
              <View.Port />
            </Canvas>
          </div>

          <div className="mx-auto w-full">
            <p className="text-sm font-light text-center mb-5">{model.title}</p>
            <div className="flex-center">
              <ul className="color-container">
                {models.map((el) => {
                  return (
                    <li
                      key={el.id}
                      className="w-6 h-6 mx-2 cursor-pointer rounded-full"
                      style={{ backgroundColor: el.color[0] }}
                      onClick={() => setModel(el)}
                    ></li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Model;
