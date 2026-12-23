import { Component, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, OrbitControls, RoundedBox } from '@react-three/drei';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full items-center justify-center rounded-3xl border border-[#E6B87A]/20 bg-[#0b201d]/80 p-8 text-center">
          <div>
            <p className="font-display text-2xl font-bold text-amber-300">Chaurasiya Store 3D</p>
            <p className="mt-2 text-sm text-white/65">Retail &amp; Wholesale Daily Essentials</p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function StoreSculpture() {
  return (
    <group rotation={[0.18, 0.55, 0]}>
      {/* Central Brass & Terracotta Crate */}
      <RoundedBox args={[1.65, 1.65, 1.65]} radius={0.2} smoothness={4}>
        <meshPhysicalMaterial
          color="#D97706"
          roughness={0.28}
          metalness={0.42}
          clearcoat={0.75}
          clearcoatRoughness={0.18}
        />
      </RoundedBox>
      <RoundedBox args={[1.78, 1.78, 1.78]} radius={0.22} smoothness={2}>
        <meshStandardMaterial color="#FDE68A" wireframe transparent opacity={0.32} />
      </RoundedBox>

      {/* Brass Ring */}
      <mesh rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[2.15, 0.055, 24, 96]} />
        <meshStandardMaterial color="#E6B87A" metalness={0.85} roughness={0.22} />
      </mesh>

      {/* Hand-crafted Geometric Produce Accents */}
      <mesh position={[-1.95, 0.95, 0.6]}>
        <icosahedronGeometry args={[0.42, 0]} />
        <meshPhysicalMaterial color="#10B981" roughness={0.22} metalness={0.25} clearcoat={0.8} />
      </mesh>

      <mesh position={[1.9, -0.75, 0.75]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshPhysicalMaterial color="#FDE68A" roughness={0.18} metalness={0.72} clearcoat={0.75} />
      </mesh>

      <mesh position={[1.65, 1.2, -0.7]}>
        <octahedronGeometry args={[0.36, 0]} />
        <meshStandardMaterial color="#EA580C" metalness={0.55} roughness={0.26} />
      </mesh>

      <mesh position={[-1.6, -1.05, -0.5]}>
        <dodecahedronGeometry args={[0.34, 0]} />
        <meshStandardMaterial color="#34D399" metalness={0.4} roughness={0.3} />
      </mesh>
    </group>
  );
}

export default function Hero3DScene() {
  return (
    <WebGLErrorBoundary>
      <div className="relative h-[360px] w-full sm:h-[430px] lg:h-[480px]">
        <Canvas
          camera={{ position: [0, 0.4, 5.8], fov: 42 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.7} />
          <directionalLight position={[5, 6, 5]} intensity={2.1} color="#FFF7ED" />
          <pointLight position={[-4, -3, 3]} intensity={1.6} color="#FF7A2F" />
          <pointLight position={[4, 3, -3]} intensity={1.4} color="#10B981" />

          <Suspense fallback={null}>
            <StoreSculpture />
            <ContactShadows
              position={[0, -2.15, 0]}
              opacity={0.45}
              scale={8}
              blur={2.4}
              far={4}
              color="#000000"
            />
          </Suspense>

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={false}
            maxPolarAngle={Math.PI / 1.75}
            minPolarAngle={Math.PI / 2.6}
          />
        </Canvas>
        <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-[#E6B87A]/25 bg-[#061311]/85 px-3.5 py-1 text-[11px] font-medium text-amber-200/80">
          Drag to inspect 3D sculpture
        </div>
      </div>
    </WebGLErrorBoundary>
  );
}
