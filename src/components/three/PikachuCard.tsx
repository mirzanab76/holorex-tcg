import { useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { MousePosition } from "../../hooks/useMouse";

interface PikachuCardProps {
  scrollRef: MutableRefObject<number>;
  mouseRef: MutableRefObject<MousePosition>;
}

const PikachuCard = ({ scrollRef, mouseRef }: PikachuCardProps): JSX.Element => {
  const groupRef = useRef<THREE.Group>(null!);
  const pikaRef = useRef<THREE.Group>(null!);
  const tailRef = useRef<THREE.Group>(null!);
  const cheekLeftRef = useRef<THREE.MeshStandardMaterial>(null!);
  const cheekRightRef = useRef<THREE.MeshStandardMaterial>(null!);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    // f = "fokus" (0 → 1): puncak hanya saat Showcase di tengah layar,
    // lalu kembali 0 di section sebelum & sesudahnya → kartu tidak tetap besar.
    const f = THREE.MathUtils.clamp(scrollRef.current, 0, 1);
    const { x: mx, y: my } = mouseRef.current;
    const influence = 1 - f * 0.3;
    const t = state.clock.elapsedTime;

    // ROTASI: tilt kursor (efek foil) + ayunan idle + putaran penuh 360° saat fokus
    // (di puncak f=1 spin = 2π → menghadap depan; saat menjauh, spin meng-unwind ke 0)
    const spin = f * Math.PI * 2;
    const targetRotY = mx * 0.45 * influence + Math.sin(t * 0.4) * 0.08 + spin;
    const targetRotX = -my * 0.32 * influence + Math.sin(t * 0.5) * 0.04;
    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetRotY, 3, delta);
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, targetRotX, 3, delta);

    // SKALA & MAJU ke kamera — rentang lebih kecil agar tidak terlalu besar
    const targetScale = THREE.MathUtils.lerp(0.9, 1.02, f);
    group.scale.setScalar(THREE.MathUtils.damp(group.scale.x, targetScale, 3, delta));
    group.position.z = THREE.MathUtils.damp(group.position.z, THREE.MathUtils.lerp(0, 0.45, f), 3, delta);

    // GESER mengikuti kursor (parallax) — lebih interaktif
    group.position.x = THREE.MathUtils.damp(group.position.x, mx * 0.18 * influence, 3, delta);

    // PIKACHU menyembul keluar (pop-out) saat fokus
    const pika = pikaRef.current;
    if (pika) {
      pika.position.z = THREE.MathUtils.damp(pika.position.z, THREE.MathUtils.lerp(0.2, 0.5, f), 3, delta);
      const pikaScale = THREE.MathUtils.lerp(1, 1.1, f);
      pika.scale.setScalar(THREE.MathUtils.damp(pika.scale.x, pikaScale, 3, delta));
    }

    // EKOR PETIR bergoyang halus + ikut menyembul saat fokus
    const tail = tailRef.current;
    if (tail) {
      tail.rotation.z = -0.3 + Math.sin(t * 0.6) * 0.12;
      tail.position.z = THREE.MathUtils.damp(tail.position.z, THREE.MathUtils.lerp(0.12, 0.32, f), 3, delta);
    }

    // PIPI menyala makin terang seiring fokus (+ denyut lembut)
    const glow = THREE.MathUtils.lerp(0.25, 0.85, f) + Math.sin(t * 2) * 0.1 * f;
    if (cheekLeftRef.current) cheekLeftRef.current.emissiveIntensity = glow;
    if (cheekRightRef.current) cheekRightRef.current.emissiveIntensity = glow;
  });

  return (
    <group ref={groupRef}>
      <Float speed={1} rotationIntensity={0.1} floatIntensity={0.4}>
        {/* Badan kartu — border kuning dengan foil holografik */}
        <RoundedBox args={[3, 4.2, 0.1]} radius={0.16} smoothness={5}>
          <meshPhysicalMaterial
            color="#f2c84b"
            metalness={0.6}
            roughness={0.25}
            clearcoat={1}
            clearcoatRoughness={0.15}
            iridescence={1}
            iridescenceIOR={1.3}
            envMapIntensity={1.6}
          />
        </RoundedBox>

        {/* Jendela ilustrasi */}
        <RoundedBox args={[2.5, 2.0, 0.06]} radius={0.08} smoothness={4} position={[0, 0.6, 0.06]}>
          <meshStandardMaterial color="#8fe0f5" roughness={0.4} metalness={0.2} />
        </RoundedBox>

        {/* Panel deskripsi bawah */}
        <RoundedBox args={[2.5, 1.1, 0.05]} radius={0.06} smoothness={4} position={[0, -1.2, 0.06]}>
          <meshStandardMaterial color="#f6edc8" roughness={0.6} />
        </RoundedBox>
        {/* Garis teks dekoratif */}
        <mesh position={[0, -0.95, 0.1]}>
          <boxGeometry args={[2.0, 0.06, 0.01]} />
          <meshStandardMaterial color="#b9a66a" />
        </mesh>
        <mesh position={[0, -1.2, 0.1]}>
          <boxGeometry args={[2.0, 0.06, 0.01]} />
          <meshStandardMaterial color="#cabd86" />
        </mesh>
        <mesh position={[0, -1.45, 0.1]}>
          <boxGeometry args={[1.6, 0.06, 0.01]} />
          <meshStandardMaterial color="#cabd86" />
        </mesh>

        {/* Ekor petir (di dalam jendela art, di belakang Pikachu) */}
        <group ref={tailRef} position={[0.78, 0.95, 0.12]} rotation={[0, 0, -0.3]}>
          <mesh rotation={[0, 0, 0.4]}>
            <boxGeometry args={[0.5, 0.22, 0.08]} />
            <meshStandardMaterial color="#ffd23f" emissive="#ffcf33" emissiveIntensity={0.3} roughness={0.4} />
          </mesh>
          <mesh position={[0.28, 0.26, 0]} rotation={[0, 0, -0.5]}>
            <boxGeometry args={[0.5, 0.22, 0.08]} />
            <meshStandardMaterial color="#ffd23f" emissive="#ffcf33" emissiveIntensity={0.3} roughness={0.4} />
          </mesh>
          <mesh position={[0.5, 0.52, 0]} rotation={[0, 0, 0.5]}>
            <boxGeometry args={[0.45, 0.2, 0.08]} />
            <meshStandardMaterial color="#ffd23f" emissive="#ffcf33" emissiveIntensity={0.3} roughness={0.4} />
          </mesh>
        </group>

        {/* Pikachu (kepala ikonik) — menyembul keluar saat fokus */}
        <group ref={pikaRef} position={[0, 0.5, 0.2]}>
          {/* Wajah */}
          <mesh scale={[1, 1, 0.7]}>
            <sphereGeometry args={[0.62, 48, 48]} />
            <meshStandardMaterial color="#ffd23f" roughness={0.5} />
          </mesh>

          {/* Telinga kiri */}
          <group position={[-0.34, 0.62, 0]} rotation={[0, 0, 0.35]}>
            <mesh>
              <capsuleGeometry args={[0.11, 0.5, 8, 16]} />
              <meshStandardMaterial color="#ffd23f" roughness={0.5} />
            </mesh>
            <mesh position={[0, 0.34, 0]}>
              <capsuleGeometry args={[0.115, 0.16, 8, 16]} />
              <meshStandardMaterial color="#3a3a3a" roughness={0.5} />
            </mesh>
          </group>

          {/* Telinga kanan */}
          <group position={[0.34, 0.62, 0]} rotation={[0, 0, -0.35]}>
            <mesh>
              <capsuleGeometry args={[0.11, 0.5, 8, 16]} />
              <meshStandardMaterial color="#ffd23f" roughness={0.5} />
            </mesh>
            <mesh position={[0, 0.34, 0]}>
              <capsuleGeometry args={[0.115, 0.16, 8, 16]} />
              <meshStandardMaterial color="#3a3a3a" roughness={0.5} />
            </mesh>
          </group>

          {/* Mata */}
          <mesh position={[-0.22, 0.12, 0.5]}>
            <sphereGeometry args={[0.09, 24, 24]} />
            <meshStandardMaterial color="#1a1a1a" roughness={0.3} />
          </mesh>
          <mesh position={[0.22, 0.12, 0.5]}>
            <sphereGeometry args={[0.09, 24, 24]} />
            <meshStandardMaterial color="#1a1a1a" roughness={0.3} />
          </mesh>
          {/* Kilau mata */}
          <mesh position={[-0.19, 0.15, 0.57]}>
            <sphereGeometry args={[0.03, 16, 16]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.4} />
          </mesh>
          <mesh position={[0.25, 0.15, 0.57]}>
            <sphereGeometry args={[0.03, 16, 16]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.4} />
          </mesh>

          {/* Hidung */}
          <mesh position={[0, 0.0, 0.56]}>
            <sphereGeometry args={[0.025, 12, 12]} />
            <meshStandardMaterial color="#2a2a2a" />
          </mesh>

          {/* Pipi merah — menyala saat fokus */}
          <mesh position={[-0.42, -0.05, 0.42]} scale={[1, 1, 0.4]}>
            <sphereGeometry args={[0.14, 24, 24]} />
            <meshStandardMaterial ref={cheekLeftRef} color="#ff5252" emissive="#ff5252" emissiveIntensity={0.25} roughness={0.5} />
          </mesh>
          <mesh position={[0.42, -0.05, 0.42]} scale={[1, 1, 0.4]}>
            <sphereGeometry args={[0.14, 24, 24]} />
            <meshStandardMaterial ref={cheekRightRef} color="#ff5252" emissive="#ff5252" emissiveIntensity={0.25} roughness={0.5} />
          </mesh>
        </group>
      </Float>
    </group>
  );
};

export default PikachuCard;
