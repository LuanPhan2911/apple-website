"use client";

import { RefObject, Suspense } from "react";
import * as THREE from "three";
import { ModelType } from "./model";
import {
  Html,
  OrbitControls,
  PerspectiveCamera,
  View,
} from "@react-three/drei";
import { IPhone } from "./iphone";
import { Lights } from "./lights";
type ModelViewProps = {
  groupRef: RefObject<THREE.Group<THREE.Object3DEventMap>>;
  cameraControlRef: any;
  setRotation: (val: number) => void;
  item: ModelType;
};
export const ModelView = ({
  cameraControlRef,
  groupRef,
  item,
  setRotation,
}: ModelViewProps) => {
  return (
    <View className={"w-full h-full absolute"}>
      <ambientLight intensity={0.3} />
      <PerspectiveCamera makeDefault position={[0, 0, 4]} />
      <Lights />
      <OrbitControls
        makeDefault
        ref={cameraControlRef}
        enableZoom={false}
        enablePan={false}
        rotateSpeed={0.4}
        target={new THREE.Vector3(0, 0, 0)}
        onEnd={() => setRotation(cameraControlRef.current.getAzimuthalAngle())}
      />

      <group ref={groupRef} name={"iphone"} position={[0, 0, 0]}>
        <Suspense
          fallback={
            <Html>
              <div />
            </Html>
          }
        >
          <IPhone scale={[17, 17, 17]} item={item} />
        </Suspense>
      </group>
    </View>
  );
};
