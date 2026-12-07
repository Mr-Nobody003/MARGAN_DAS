import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { getLargeAssetUrl } from "../utils/assetUrl";

const MODEL_URL = getLargeAssetUrl("models/combat_robot.glb");

const Robot = () => {
  const group = useRef();
  const { scene } = useGLTF(MODEL_URL);

  useFrame(({ mouse }) => {
    if (group.current) {
      group.current.rotation.y = mouse.x * 0.8;
      group.current.rotation.x = -mouse.y * 0.5;
    }
  });

  return <primitive ref={group} object={scene} scale={0.3} position={[3, 0, 0]} />;
};

export default Robot;
