import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, PerspectiveCamera } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

const FloatingPlanets = () => {
    const planet1Ref = useRef<THREE.Mesh>(null);
    const planet2Ref = useRef<THREE.Mesh>(null);
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state: any) => {
        const time = state.clock.getElapsedTime();
        if (planet1Ref.current) {
            planet1Ref.current.rotation.y = time * 0.1;
            planet1Ref.current.position.y = Math.sin(time * 0.5) * 0.5;
        }
        if (planet2Ref.current) {
            planet2Ref.current.rotation.y = -time * 0.15;
            planet2Ref.current.position.y = Math.cos(time * 0.4) * 0.3;
            planet2Ref.current.position.x = -6 + Math.sin(time * 0.2) * 2;
        }
        if (groupRef.current) {
            groupRef.current.rotation.y = time * 0.05;
        }
    });

    return (
        <group ref={groupRef}>
            {/* Huge subtle planet in the background */}
            <mesh ref={planet1Ref} position={[8, -2, -15]}>
                <sphereGeometry args={[5, 64, 64]} />
                <meshStandardMaterial
                    color="#1a1130"
                    roughness={0.7}
                    metalness={0.2}
                    emissive="#2a1a4a"
                    emissiveIntensity={0.3}
                    wireframe={false}
                />
            </mesh>
            {/* Rings for the big planet */}
            <mesh position={[8, -2, -15]} rotation={[Math.PI / 3, 0, 0]}>
                <torusGeometry args={[8, 0.05, 16, 100]} />
                <meshStandardMaterial color="#d4af37" emissive="#d4af37" emissiveIntensity={0.5} />
            </mesh>

            {/* Smaller foreground gold planet */}
            <mesh ref={planet2Ref} position={[-6, 4, -8]}>
                <sphereGeometry args={[1.5, 64, 64]} />
                <meshStandardMaterial
                    color="#d4af37"
                    roughness={0.4}
                    metalness={0.8}
                />
            </mesh>
        </group>
    );
};

export default function CosmicBackground() {
    return (
        <div className="fixed inset-0 w-full h-full z-0 pointer-events-none bg-background">
            <Canvas>
                <PerspectiveCamera makeDefault position={[0, 0, 10]} />
                <fog attach="fog" args={['#04040a', 15, 30]} />
                <ambientLight intensity={0.3} />
                <directionalLight position={[10, 10, 5]} intensity={2} color="#ffffff" />
                <pointLight position={[-10, 10, -10]} intensity={10} color="#5a3b8c" />
                <pointLight position={[10, -10, 5]} intensity={10} color="#d4af37" />

                <Stars
                    radius={50}
                    depth={50}
                    count={7000}
                    factor={4}
                    saturation={0.5}
                    fade
                    speed={1.5}
                />
                <FloatingPlanets />
            </Canvas>
            {/* Nebula Overlay with gradient blending */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/10 via-background/60 to-background pointer-events-none mix-blend-color-dodge" />
        </div>
    );
}
