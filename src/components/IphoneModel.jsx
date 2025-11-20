import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';

export function IphoneModel(props) {
    const group = useRef();

    // Gentle floating animation
    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        group.current.rotation.y = Math.sin(t / 4) / 4;
        group.current.rotation.x = Math.cos(t / 4) / 8;
        group.current.position.y = Math.sin(t / 1.5) / 10;
    });

    return (
        <group ref={group} {...props} dispose={null}>
            {/* Phone Body - Gold Color */}
            <RoundedBox args={[3, 6, 0.4]} radius={0.4} smoothness={4}>
                <meshStandardMaterial
                    color="#f9d7bc" // Gold-ish color
                    metalness={0.8}
                    roughness={0.2}
                />
            </RoundedBox>

            {/* Screen - Black with Notch */}
            <mesh position={[0, 0, 0.21]}>
                <planeGeometry args={[2.8, 5.8]} />
                <meshStandardMaterial
                    color="black"
                    metalness={0.9}
                    roughness={0.1}
                    envMapIntensity={1}
                />
            </mesh>

            {/* Screen Wallpaper Placeholder (Gradient) */}
            <mesh position={[0, 0, 0.211]}>
                <planeGeometry args={[2.7, 5.7]} />
                <meshBasicMaterial color="#1a1a1a">
                    {/* We can't generate texture, so using a gradient-like effect with vertex colors or just a color for now */}
                </meshBasicMaterial>
            </mesh>

            {/* Dynamic Island / Notch - iPhone XS Style (Wider) */}
            <mesh position={[0, 2.6, 0.22]} rotation={[0, 0, Math.PI / 2]}>
                <capsuleGeometry args={[0.12, 1.2, 4, 8]} />
                <meshBasicMaterial color="black" />
            </mesh>

            {/* Back Cameras - Vertical Dual Camera (iPhone XS Style) */}
            <group position={[0.9, 2.3, -0.22]}>
                {/* Camera Bump Pill */}
                <mesh position={[0, 0, 0]} rotation={[0, 0, 0]}>
                    <capsuleGeometry args={[0.25, 0.6, 4, 8]} />
                    <meshStandardMaterial color="#000" metalness={0.5} roughness={0.5} />
                </mesh>

                {/* Top Lens */}
                <mesh position={[0, 0.2, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
                    <cylinderGeometry args={[0.15, 0.15, 0.1, 32]} />
                    <meshStandardMaterial color="#111" metalness={0.9} roughness={0.1} />
                    <mesh position={[0, 0.06, 0]}>
                        <cylinderGeometry args={[0.1, 0.1, 0.02, 32]} />
                        <meshBasicMaterial color="#333" />
                    </mesh>
                </mesh>

                {/* Bottom Lens */}
                <mesh position={[0, -0.2, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
                    <cylinderGeometry args={[0.15, 0.15, 0.1, 32]} />
                    <meshStandardMaterial color="#111" metalness={0.9} roughness={0.1} />
                    <mesh position={[0, 0.06, 0]}>
                        <cylinderGeometry args={[0.1, 0.1, 0.02, 32]} />
                        <meshBasicMaterial color="#333" />
                    </mesh>
                </mesh>
            </group>

            {/* Apple Logo */}
            <mesh position={[0, 1, -0.21]} rotation={[0, Math.PI, 0]}>
                <circleGeometry args={[0.3, 32]} />
                <meshStandardMaterial color="#f0e0d0" metalness={1} roughness={0.1} />
            </mesh>
        </group>
    );
}
