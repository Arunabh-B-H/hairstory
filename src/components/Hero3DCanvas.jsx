import React, { useRef, useState, useEffect, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, OrbitControls, Sparkles, useTexture } from '@react-three/drei'
import * as THREE from 'three'

// 3D Rotating Brand Logo Medallion Mesh
function BrandLogoMedallion() {
  const meshRef = useRef()
  const ringRef = useRef()

  // Load the brand logo image as texture for the front and back face
  const logoTexture = useTexture('/images/hair_story_logo.jpg')

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (meshRef.current) {
      // Elegant 3D floating and rotation motion
      meshRef.current.rotation.y = Math.sin(t * 0.6) * 0.45 + t * 0.25
      meshRef.current.rotation.x = Math.sin(t * 0.4) * 0.15
      meshRef.current.position.y = Math.sin(t * 1.2) * 0.12
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.3
      ringRef.current.rotation.x = t * 0.15
    }
  })

  return (
    <group position={[0, 0, 0]}>
      <Float speed={2} rotationIntensity={0.8} floatIntensity={1.2}>
        
        {/* Central 3D Medallion Coin with Logo Texture */}
        <mesh ref={meshRef} scale={1.4}>
          <cylinderGeometry args={[1.5, 1.5, 0.15, 64]} />
          
          {/* Side Bevel Material - Gold Metal */}
          <meshStandardMaterial
            attach="material-0"
            color="#d4af37"
            metalness={0.95}
            roughness={0.15}
          />
          {/* Front Face Material - Logo Texture */}
          <meshStandardMaterial
            attach="material-1"
            map={logoTexture}
            metalness={0.4}
            roughness={0.2}
          />
          {/* Back Face Material - Logo Texture */}
          <meshStandardMaterial
            attach="material-2"
            map={logoTexture}
            metalness={0.4}
            roughness={0.2}
          />
        </mesh>

        {/* Outer Orbiting Gold Ring */}
        <mesh ref={ringRef}>
          <torusGeometry args={[2.5, 0.04, 16, 100]} />
          <meshStandardMaterial
            color="#d4af37"
            metalness={0.95}
            roughness={0.1}
          />
        </mesh>

      </Float>

      {/* Floating Accent Spheres */}
      <Float speed={3} rotationIntensity={2} floatIntensity={2} position={[-2.8, 1.6, -1]}>
        <mesh scale={0.35}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.15} />
        </mesh>
      </Float>

      <Float speed={2.5} rotationIntensity={1.5} floatIntensity={1.8} position={[2.8, -1.4, -1]}>
        <mesh scale={0.3}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial color="#e8b4b8" metalness={0.8} roughness={0.2} />
        </mesh>
      </Float>
    </group>
  )
}

export default function Hero3DCanvas() {
  const [webGlSupported, setWebGlSupported] = useState(true)

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas')
      const hasSupport = !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')))
      setWebGlSupported(hasSupport)
    } catch (e) {
      setWebGlSupported(false)
    }
  }, [])

  if (!webGlSupported) {
    return (
      <div className="w-full h-full flex items-center justify-center relative">
        <div className="w-64 h-64 rounded-full border border-[#d4af37]/40 bg-[#0B0B0E]/90 flex items-center justify-center p-3 shadow-2xl gold-glow">
          <img src="/images/hair_story_logo.jpg" alt="Hair Story Logo" className="w-full h-full object-contain rounded-full" />
        </div>
      </div>
    )
  }

  return (
    <div className="w-full h-[380px] md:h-[500px] relative pointer-events-auto">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[10, 10, 5]} intensity={1.8} color="#fff2cb" />
        <pointLight position={[-10, -10, -5]} intensity={1.2} color="#e8b4b8" />
        
        <Sparkles count={45} scale={8} size={3} speed={0.5} opacity={0.7} color="#d4af37" />
        
        <Suspense fallback={null}>
          <BrandLogoMedallion />
        </Suspense>

        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
      </Canvas>
    </div>
  )
}
