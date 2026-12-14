"use client";

import {
  Component,
  Suspense,
  useRef,
  useState,
  type ComponentRef,
  type ReactNode,
} from "react";
import { Canvas } from "@react-three/fiber";
import {
  Center,
  ContactShadows,
  Gltf,
  Html,
  OrbitControls,
  Resize,
  useProgress,
} from "@react-three/drei";

type Props = {
  name?: string;
  price?: number;
  model?: string; // public folder er vitorer path, "public" chara
  rotation?: [number, number, number]; // model baka thakle soja korar jonno
  minOrder?: string;
  location?: string;
  date?: string;
};

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <span className="whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#0f7448] shadow">
        Loading {Math.round(progress)}%
      </span>
    </Html>
  );
}

// model file na pele puro page jate na bhange
class ModelError extends Component<
  { children: ReactNode; path: string },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <p className="grid h-full place-items-center break-all p-6 text-center text-sm text-stone-600">
        3D model load hoyni. File ache kina dekhun: public{this.props.path}
      </p>
    );
  }
}

export default function ProductCardV2({
  name = "Pumpkin",
  price = 80,
  model = "/assets/product-3d-models/pumpkin_scaniverse.glb",
  rotation = [0, 0, 0],
  minOrder = "1 KG",
  location = "Dhaka",
  date = "2024-06-03",
}: Props) {
  const controls = useRef<ComponentRef<typeof OrbitControls>>(null);
  const [spin, setSpin] = useState(true);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const change = (step: number) => {
    setQty((q) => Math.max(1, q + step));
    setAdded(false);
  };
  const tool =
    "rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#0f7448] shadow transition hover:scale-105";
  const step =
    "grid h-10 w-10 place-items-center rounded-full text-lg disabled:opacity-30";

  return (
    <article className="w-full max-w-sm rounded-[2rem] bg-[image:var(--frame,linear-gradient(135deg,#a6d42a,#e4f3bc,#0f7448))] p-[2px] text-[var(--text,#1c1917)] shadow-xl">
      <div className="rounded-[1.9rem] bg-[image:var(--card,linear-gradient(180deg,#fff,#f4fae6))] p-3">
        <div
          className="relative h-80 cursor-grab overflow-hidden rounded-3xl active:cursor-grabbing"
          style={{
            background:
              "var(--stage, linear-gradient(150deg, #fbfef3, #e3f2bd 60%, #c4e27c))",
          }}
        >
          <ModelError key={model} path={model}>
            <Canvas
              camera={{ position: [0, 1.2, 4.3], fov: 40 }}
              aria-label={`${name} 3D view`}
            >
              <ambientLight intensity={1.6} />
              <directionalLight position={[3, 4, 5]} intensity={1.5} />
              <directionalLight position={[-4, 2, -3]} intensity={1} />
              <Suspense fallback={<Loader />}>
                <Center>
                  <Resize scale={2.4}>
                    <group rotation={rotation}>
                      <Gltf src={model} />
                    </group>
                  </Resize>
                </Center>
                <ContactShadows
                  position={[0, -1.25, 0]}
                  opacity={0.4}
                  blur={2.5}
                  scale={5}
                  frames={1}
                />
              </Suspense>
              <OrbitControls
                ref={controls}
                enablePan={false}
                enableZoom={false}
                autoRotate={spin}
                autoRotateSpeed={1.5}
              />
            </Canvas>
          </ModelError>

          <span className="absolute left-4 top-4 rounded-full bg-gradient-to-r from-[#0f7448] to-[#4f9612] px-3 py-1 text-xs font-semibold text-white">
            Real 3D scan
          </span>
          <div className="absolute bottom-3 right-3 flex gap-2">
            <button
              type="button"
              className={tool}
              onClick={() => setSpin(!spin)}
            >
              {spin ? "Pause" : "Rotate"}
            </button>
            <button
              type="button"
              className={tool}
              onClick={() => controls.current?.reset()}
            >
              Reset view
            </button>
          </div>
        </div>

        <div className="space-y-4 px-3 pb-2 pt-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold text-[var(--title,#0f7448)]">
                {name}
              </h2>
              <p className="mt-1 text-sm text-[var(--muted,#78716c)]">
                From {location}, listed {date}
              </p>
            </div>
            <p className="text-right">
              <span className="block text-2xl font-bold text-[var(--price,#4d8500)]">
                {price} TK
              </span>
              <span className="text-xs text-[var(--muted,#78716c)]">
                Min. order: {minOrder}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-full border border-[var(--line,#cfe59a)] bg-[var(--control,#fff)] p-1">
              <button
                type="button"
                className={step}
                onClick={() => change(-1)}
                disabled={qty === 1}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="w-12 text-center text-sm font-semibold">
                {qty} KG
              </span>
              <button
                type="button"
                className={step}
                onClick={() => change(1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <button
              type="button"
              onClick={() => setAdded(true)}
              className="h-12 flex-1 rounded-full bg-[image:var(--btn,linear-gradient(90deg,#0f7448,#5c9e0a))] text-sm font-semibold text-[var(--btn-text,#fff)] shadow-lg transition hover:brightness-110 active:scale-95"
            >
              {added ? "✓ Added to cart" : `Add to cart ${price * qty} TK`}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
