import { Component, Suspense, lazy, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, RoundedBox } from '@react-three/drei';
import { Box, Layers, Sparkles as SparklesIcon } from 'lucide-react';
import { store } from '@/config/store';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

const Spline = lazy(() => import('@splinetool/react-spline'));

class SplineErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}

function InteractiveModeMesh({ mode }) {
  const isWholesale = mode === 'wholesale';

  return (
    <group rotation={[0.15, 0.5, 0]}>
      {isWholesale ? (
        <group>
          <RoundedBox args={[1.5, 0.75, 1.5]} position={[0, -0.55, 0]} radius={0.1}>
            <meshPhysicalMaterial color="#D97706" metalness={0.45} roughness={0.25} clearcoat={0.7} />
          </RoundedBox>
          <RoundedBox args={[1.25, 0.7, 1.25]} position={[0, 0.25, 0]} radius={0.1}>
            <meshPhysicalMaterial color="#EA580C" metalness={0.35} roughness={0.24} clearcoat={0.8} />
          </RoundedBox>
          <RoundedBox args={[0.95, 0.6, 0.95]} position={[0, 0.95, 0]} radius={0.1}>
            <meshPhysicalMaterial color="#10B981" metalness={0.3} roughness={0.22} clearcoat={0.85} />
          </RoundedBox>
        </group>
      ) : (
        <group>
          <RoundedBox args={[1.25, 1.25, 1.25]} radius={0.24} smoothness={4}>
            <meshPhysicalMaterial color="#10B981" metalness={0.3} roughness={0.18} clearcoat={0.9} />
          </RoundedBox>
          <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
            <torusGeometry args={[1.35, 0.05, 18, 72]} />
            <meshStandardMaterial color="#E6B87A" metalness={0.85} roughness={0.2} />
          </mesh>
        </group>
      )}
    </group>
  );
}

function FallbackR3FStage({ mode }) {
  return (
    <Canvas camera={{ position: [0, 0.5, 4.6], fov: 42 }} dpr={[1, 2]}>
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 5, 4]} intensity={2} color="#FFF7ED" />
      <pointLight position={[-3, -2, 3]} intensity={1.5} color="#FF7A2F" />
      <Suspense fallback={null}>
        <InteractiveModeMesh mode={mode} />
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
    </Canvas>
  );
}

export default function SplineShowcase() {
  const [mode, setMode] = useState('retail');
  const hasSplineUrl = Boolean(store.splineSceneUrl && store.splineSceneUrl.trim().length > 0);

  return (
    <div className="craft-frame relative overflow-hidden rounded-3xl p-6 sm:p-8">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="gold">
              <SparklesIcon className="h-3.5 w-3.5" />
              3D Craft Stage
            </Badge>
            <Badge variant="emerald">Spline + React Three Fiber</Badge>
          </div>

          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            From Single <span className="italic gold-gradient-text">Retail Packs</span> to Full{' '}
            <span className="italic gold-gradient-text">Wholesale Pallets</span>
          </h2>

          <p className="text-sm leading-relaxed text-white/70 sm:text-base">
            Switch between retail and wholesale modes to inspect how {store.name} supplies both
            everyday households and high-volume businesses across the city.
          </p>

          <Tabs value={mode} onValueChange={setMode} className="w-full max-w-sm">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="retail" className="gap-2">
                <Box className="h-4 w-4" />
                Retail Pack
              </TabsTrigger>
              <TabsTrigger value="wholesale" className="gap-2">
                <Layers className="h-4 w-4" />
                Wholesale Bulk
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="grid grid-cols-2 gap-3 pt-2 text-xs sm:text-sm">
            <div className="rounded-2xl border border-[#E6B87A]/20 bg-white/5 p-3.5">
              <p className="font-semibold text-amber-300">
                {mode === 'retail' ? '1 kg / 1 Pack' : '25 kg – 50 kg Sacks'}
              </p>
              <p className="mt-1 text-white/60">
                {mode === 'retail' ? 'Fresh daily shelf stock' : 'Direct mandi & mill rates'}
              </p>
            </div>
            <div className="rounded-2xl border border-[#E6B87A]/20 bg-white/5 p-3.5">
              <p className="font-semibold text-emerald-300">
                {mode === 'retail' ? 'Walk-in & Local' : 'B2B, Hotels & Events'}
              </p>
              <p className="mt-1 text-white/60">
                {mode === 'retail' ? 'Instant counter billing' : 'Bulk WhatsApp quotation'}
              </p>
            </div>
          </div>
        </div>

        <div className="relative h-[300px] w-full overflow-hidden rounded-2xl border border-[#E6B87A]/20 bg-[#05110f]/90 sm:h-[340px]">
          {hasSplineUrl ? (
            <SplineErrorBoundary fallback={<FallbackR3FStage mode={mode} />}>
              <Suspense
                fallback={
                  <div className="flex h-full items-center justify-center text-sm text-white/60">
                    Loading Spline 3D Scene...
                  </div>
                }
              >
                <Spline scene={store.splineSceneUrl} />
              </Suspense>
            </SplineErrorBoundary>
          ) : (
            <FallbackR3FStage mode={mode} />
          )}
        </div>
      </div>
    </div>
  );
}
