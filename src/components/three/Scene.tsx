import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { Suspense, type MutableRefObject } from "react";
import PikachuCard from "./PikachuCard";
import type { MousePosition } from "../../hooks/useMouse";

interface SceneProps {
  scrollRef: MutableRefObject<number>;
  mouseRef: MutableRefObject<MousePosition>;
}

const cameraSettings = { position: [0, 0, 6.5] as [number, number, number], fov: 42 };

const Scene = ({ scrollRef, mouseRef }: SceneProps): JSX.Element => {
  return (
    <Canvas camera={cameraSettings} dpr={[1, 2]}>
      <color attach="background" args={["#0a0a16"]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-4, 2, 3]} intensity={6} distance={18} color="#67e8f9" />

      <Suspense fallback={null}>
        {/* Environment kustom — lampu warna-warni agar foil kartu memantulkan pelangi */}
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={1.6} color="#ffffff" scale={[10, 10, 1]} position={[0, 5, -8]} />
          <Lightformer form="circle" intensity={2.2} color="#67e8f9" scale={[5, 5, 1]} position={[-6, 1, 4]} />
          <Lightformer form="circle" intensity={2.2} color="#f0abfc" scale={[5, 5, 1]} position={[6, -1, 4]} />
          <Lightformer form="rect" intensity={1.8} color="#ffe07a" scale={[6, 3, 1]} position={[0, -4, 3]} />
        </Environment>

        <PikachuCard scrollRef={scrollRef} mouseRef={mouseRef} />

        {/* Bloom lembut agar foil & pipi Pikachu bercahaya */}
        <EffectComposer>
          <Bloom intensity={0.6} luminanceThreshold={0.45} luminanceSmoothing={0.9} mipmapBlur />
        </EffectComposer>
      </Suspense>
    </Canvas>
  );
};

export default Scene;
