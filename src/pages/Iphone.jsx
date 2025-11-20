import React, { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ScrollControls, Scroll, useScroll, Environment, Sparkles, Float, Loader } from '@react-three/drei'
import { Model } from '../components/Model'
import { motion } from 'framer-motion'

function Experience() {
    const scroll = useScroll()
    const modelRef = useRef()

    useFrame((state, delta) => {
        if (modelRef.current) {
            // Rotate model based on scroll
            modelRef.current.rotation.y = 4 + scroll.offset * Math.PI * 2
            modelRef.current.rotation.x = scroll.offset * Math.PI * 0.2
        }
    })

    return (
        <group ref={modelRef}>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                <Model scale={[1.8, 1.8, 1.8]} />
            </Float>
        </group>
    )
}

export function Iphone() {
    return (
        <div style={{ width: '100vw', height: '100vh', background: '#000', position: 'relative' }}>

            {/* Background Gradient for "Attractive" look */}
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '80vw',
                height: '80vh',
                background: 'radial-gradient(circle, rgba(40,40,60,0.4) 0%, rgba(0,0,0,0) 70%)',
                pointerEvents: 'none',
                zIndex: 0
            }} />

            <Canvas camera={{ position: [0, 0, 5], fov: 40 }}>
                <color attach="background" args={['#000']} />
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
                <pointLight position={[-10, -10, -10]} intensity={0.5} />

                <Suspense fallback={null}>
                    <Environment preset="city" />

                    <ScrollControls pages={3} damping={0.2}>
                        {/* 3D Content */}
                        <Experience />
                        <Sparkles count={50} scale={5} size={2} speed={0.4} opacity={0.5} color="#fff" />

                        <Scroll html speed={0.2} style={{ opacity: 0.05, pointerEvents: 'none' }}>
                            <h1 style={{ fontSize: '20vw', fontWeight: '900', position: 'absolute', top: '10vh', left: '5vw', color: 'white' }}>IPHONE</h1>
                            <h1 style={{ fontSize: '20vw', fontWeight: '900', position: 'absolute', top: '110vh', right: '5vw', color: 'white' }}>TITANIUM</h1>
                            <h1 style={{ fontSize: '20vw', fontWeight: '900', position: 'absolute', top: '210vh', left: '5vw', color: 'white' }}>PRO</h1>
                        </Scroll>

                        {/* HTML Content (Overlay) */}
                        <Scroll html style={{ width: '100%' }}>

                            {/* Section 1 */}
                            <section className="section section-center">
                                <motion.h1
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 1 }}
                                    className="hero-title"
                                >
                                    iPhone 15 Pro
                                </motion.h1>
                                <motion.p
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    transition={{ delay: 0.5, duration: 1 }}
                                    className="hero-subtitle"
                                >
                                    Titanium. So strong. So light. So Pro.
                                </motion.p>
                            </section>

                            {/* Section 2 */}
                            <section className="section section-left">
                                <div className="text-container">
                                    <motion.h2
                                        initial={{ opacity: 0, x: -50 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.8 }}
                                        className="section-title"
                                    >
                                        A17 Pro Chip.
                                    </motion.h2>
                                    <motion.p
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        transition={{ delay: 0.3, duration: 0.8 }}
                                        className="section-desc"
                                    >
                                        A monster win for gaming. The biggest redesign in the history of Apple GPUs.
                                    </motion.p>
                                </div>
                            </section>

                            {/* Section 3 */}
                            <section className="section section-right">
                                <div className="text-container right">
                                    <motion.h2
                                        initial={{ opacity: 0, x: 50 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.8 }}
                                        className="section-title"
                                    >
                                        Titanium.
                                    </motion.h2>
                                    <motion.p
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        transition={{ delay: 0.3, duration: 0.8 }}
                                        className="section-desc"
                                    >
                                        New premium finish. The lightest Pro model ever.
                                    </motion.p>
                                    <button className="buy-btn">
                                        Buy Now
                                    </button>
                                </div>
                            </section>

                        </Scroll>
                    </ScrollControls>
                </Suspense>
            </Canvas>
            <Loader />
        </div>
    )
}
