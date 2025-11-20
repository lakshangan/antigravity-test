import React, { useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'

export function Model(props) {
    const { scene } = useGLTF('/iphone.glb')
    const group = useRef()

    // Gentle floating animation
    useFrame((state) => {
        const t = state.clock.getElapsedTime()
        group.current.rotation.y = Math.sin(t / 4) / 4
        group.current.rotation.x = Math.cos(t / 4) / 8
        group.current.position.y = Math.sin(t / 1.5) / 10
    })

    return (
        <group ref={group} {...props} dispose={null}>
            <primitive object={scene} />
        </group>
    )
}

useGLTF.preload('/iphone.glb')
