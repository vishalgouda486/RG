import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { useRef } from "react";
import type { Group } from "three";
import { characters } from "../config/characters";
import { pixels, quality } from "../config/performance";
type V = [number, number, number];
function Ball({ p, s, c, r = 0 }: { p: V; s: V; c: string; r?: number }) {
  return (
    <mesh position={p} scale={s} rotation-z={r}>
      <sphereGeometry args={[1, 24, 18]} />
      <meshStandardMaterial color={c} roughness={0.66} />
    </mesh>
  );
}
function Box({ p, s, c }: { p: V; s: V; c: string }) {
  return (
    <RoundedBox
      args={s}
      position={p}
      radius={Math.min(0.065, ...s.map((x) => x * 0.42))}
      smoothness={2}
    >
      <meshStandardMaterial color={c} />
    </RoundedBox>
  );
}
type State = { n: number; phase: boolean; still: boolean; tap: number };
function Doll({
  n,
  phase,
  tap,
  still,
  lady = false,
}: State & { lady?: boolean }) {
  const { skin, hair, coat, trim } = characters[+lady],
    sad = n === 2 || (n === 17 && !phase) || (n === 4 && !phase),
    old = n === 18 && phase;
  const head = useRef<Group>(null!),
    eyes = useRef<Group>(null!),
    hand = useRef<Group>(null!),
    body = useRef<Group>(null!);
  const sit = [2, 5, 11, 13].includes(n) || (n === 17 && !phase);
  useFrame(({ clock }) => {
    const t = still ? 0 : clock.elapsedTime;
    const offer = n === 20 && !lady;
    const gesture = offer ? Math.sin(t * 2.25) * 0.15 : 0;
    body.current.scale.y = 1 + 0.009 * Math.sin(t * 2.2);
    body.current.position.z = offer ? 0.24 * (1 - Math.cos(t * 2.25)) : 0;
    hand.current.rotation.x = offer || sit ? -0.96 : 0;
    head.current.rotation.set(
      sad
        ? 0.32 + 0.045 * Math.sin(t)
        : gesture + (n === 14 || n === 16 ? -0.13 : 0) + Math.sin(t) * 0.075,
      Math.sin(t * (lady && [9, 12, 20].includes(n) ? 5 : 0.85)) * 0.19,
      Math.sin(t * 1.5) * 0.055 + (tap === 1 ? 0.27 : 0),
    );
    eyes.current.scale.y = Math.max(
      0.06,
      Math.min(1, Math.abs((t % 3.6) - 2) * 14),
    );
    hand.current.rotation.z =
      n === 1
        ? 2.68 + 0.12 * Math.sin(t * 7)
        : tap === 2 || (lady && n === 3)
          ? 2.17 + 0.42 * Math.sin(t * 5)
          : (offer ? -0.45 : 0.21) + 0.08 * Math.sin(t * 2);
    body.current.position.y = tap === 3 ? Math.abs(Math.sin(t * 4)) * 0.4 : 0;
    body.current.rotation.z = n === 20 && !lady ? Math.sin(t * 3) * 0.07 : 0;
  });
  const ink = old ? "#cfccc5" : hair;
  return (
    <group ref={body}>
      <group position={[0, sit ? -0.43 : 0, 0]}>
        {lady && <Ball p={[0, 0.56, -0.24]} s={[0.8, 1, 0.45]} c={hair} />}
        {lady && (
          <>
            <Ball p={[0, -0.59, 0]} s={[0.59, 0.59, 0.43]} c={coat} />
            <Ball
              p={[0.18, -0.37, 0.362]}
              s={[0.116, 0.65, 0.087]}
              c={trim}
              r={-0.36}
            />
            {[-0.23, -0.39, -0.55].map((y) => (
              <Ball
                key={y}
                p={[-0.12, y, 0.39]}
                s={[0.025, 0.025, 0.025]}
                c={trim}
              />
            ))}
          </>
        )}
        {lady ? (
          <>
            <Ball p={[0, -0.72, 0]} s={[0.61, 0.32, 0.45]} c={coat} />
            {Array.from({ length: 9 }, (_, i) => (
              <Ball
                key={i}
                p={[(i - 4) * 0.119, -0.865, 0.392 - 0.011 * (i - 4) ** 2]}
                s={[0.031, 0.035, 0.021]}
                c={trim}
              />
            ))}
          </>
        ) : (
          <>
            <Ball p={[0, -0.8, 0]} s={[0.469, 0.1, 0.31]} c={coat} />
            <Ball p={[-0.3, -0.34, 0.302]} s={[0.073, 0.073, 0.032]} c={trim} />
          </>
        )}
        <Ball p={[0, -0.31, 0]} s={[0.52, 0.71, 0.38]} c={coat} />
        {!lady && (
          <Ball p={[0, -0.63, 0.29]} s={[0.32, 0.14, 0.081]} c={coat} />
        )}
        <Ball p={[0, 0.12, 0]} s={[0.55, 0.24, 0.42]} c={lady ? trim : coat} />
        {[-1, 1].map((i) => (
          <group key={i}>
            <group
              position={[i * 0.41, 0, 0]}
              ref={i === 1 ? hand : undefined}
              rotation-x={n === 20 && !lady ? -0.96 : sit ? -0.85 : 0}
              rotation-z={n === 20 && !lady ? -i * 0.45 : i * 0.25}
            >
              <Ball p={[0, -0.33, 0]} s={[0.17, 0.43, 0.19]} c={coat} />
              <Ball p={[0, -0.608, 0.008]} s={[0.158, 0.101, 0.185]} c={trim} />
              <Ball p={[0, -0.75, 0.02]} s={[0.14, 0.17, 0.15]} c={skin} />
            </group>
            <group
              position={[i * 0.235, -0.81, 0]}
              rotation-x={sit ? -1.28 : 0}
            >
              <Ball
                p={[0, -0.28, 0]}
                s={[0.225, 0.45, 0.26]}
                c={lady ? coat : "#29314a"}
              />
              <Ball
                p={[0, -0.71, 0.07]}
                s={[0.23, 0.16, 0.32]}
                c={lady ? trim : "#eee7d9"}
              />
            </group>
            {!lady && (
              <Ball
                p={[i * 0.12, -0.24, 0.374]}
                s={[0.018, 0.17, 0.025]}
                c={trim}
                r={i * 0.08}
              />
            )}
          </group>
        ))}
        <group ref={head} position={[0, 0.82, 0]}>
          <Ball p={[0, 0, 0]} s={[0.755, 0.741, 0.68]} c={skin} />
          <Ball p={[0, 0.21, -0.11]} s={[0.796, 0.71, 0.76]} c={ink} />
          {[-1, 1].map((i) => (
            <group key={i}>
              <Ball
                p={[i * 0.73, -0.09, 0]}
                s={[0.116, 0.158, 0.112]}
                c={skin}
              />
              {lady && (
                <Ball
                  p={[i * 0.752, -0.235, 0.08]}
                  s={[0.061, 0.089, 0.061]}
                  c={trim}
                />
              )}
              <Ball
                p={[i * 0.31, 0.125, 0.618]}
                s={[0.138, 0.029, 0.033]}
                c={ink}
                r={i * (sad ? -0.31 : 0.14)}
              />
              {lady ? (
                <Ball
                  p={[i * 0.49, 0.52, 0.37]}
                  s={[0.465, 0.24, 0.29]}
                  r={-i * 0.74}
                  c={ink}
                />
              ) : (
                Array.from({ length: 4 }, (_, j) => (
                  <Ball
                    key={j}
                    p={[i * (0.094 + j * 0.164), 0.625 - j * j * 0.023, 0.41]}
                    s={[0.22, 0.237, 0.26]}
                    c={ink}
                    r={-0.4}
                  />
                ))
              )}
              <Ball
                p={[i * 0.445, -0.212, 0.525]}
                s={[0.107, 0.06, 0.04]}
                c="#de806a"
              />
            </group>
          ))}
          <group ref={eyes} position={[0, -0.064, 0]}>
            {[-1, 1].map((i) => (
              <group
                key={i}
                position={[i * 0.293, 0, 0.617]}
                rotation-y={i * 0.36}
                rotation-z={lady ? i * 0.18 : 0}
              >
                <Ball
                  p={[0, 0, 0]}
                  s={[0.108, lady ? 0.101 : 0.13, 0.062]}
                  c="#291920"
                />
                <Ball
                  p={[-0.024, 0.039, 0.064]}
                  s={[0.025, 0.025, 0.012]}
                  c="white"
                />
                <Ball
                  p={[0.032, -0.032, 0.058]}
                  s={[0.012, 0.012, 0.008]}
                  c="#ffe3b0"
                />
                {lady && (
                  <Ball
                    p={[i * 0.079, 0.059, 0]}
                    s={[0.062, 0.015, 0.022]}
                    c={hair}
                    r={i * 0.56}
                  />
                )}
              </group>
            ))}
          </group>
          <Ball p={[0, -0.191, 0.66]} s={[0.068, 0.053, 0.066]} c={skin} />
          <mesh position={[0, -0.288, 0.624]} rotation-z={sad ? 0.71 : 3.85}>
            <torusGeometry args={[0.137, 0.016, 8, 24, 1.72]} />
            <meshStandardMaterial color="#772f32" />
          </mesh>
          {lady && (
            <Ball p={[0, 0.229, 0.654]} s={[0.029, 0.03, 0.02]} c="#a61c2a" />
          )}
        </group>
      </group>
    </group>
  );
}
function Room() {
  return (
    <group position={[0, 0, -1]}>
      <Box p={[0, -1.8, 0]} s={[6, 0.24, 4]} c="#855539" />
      {[-1, 1].map((i) => (
        <group key={i}>
          <Box p={[i * 1.46, 0.2, -0.9]} s={[0.14, 3.6, 0.18]} c="#955942" />
          <Box p={[0, 0.2 + i * 1.74, -0.9]} s={[3, 0.14, 0.18]} c="#955942" />
        </group>
      ))}
      <Box p={[0, 0.72, -1]} s={[3, 0.073, 0.12]} c="#985636" />
      <Box p={[0, -0.29, -1]} s={[3, 0.073, 0.12]} c="#985636" />
      <Box p={[2.38, -0.18, 1]} s={[0.08, 0.73, 0.08]} c="#504440" />
      <Ball p={[2.38, 0.24, 1]} s={[0.305, 0.18, 0.31]} c="#db9b4e" />
      <Ball p={[2.38, 0.1, 1]} s={[0.16, 0.12, 0.16]} c="#ffe7a3" />
      <Box p={[0, 0.2, -1]} s={[0.08, 3.4, 0.15]} c="#855539" />
      <group position={[-1.92, -0.99, 1]} rotation-y={0.35}>
        <Box p={[0, 0, 0]} s={[1.69, 1.34, 0.9]} c="#603521" />
        <Box p={[-0.135, 0, 0.46]} s={[1.19, 1.04, 0.1]} c="#242031" />
        <Ball p={[-0.13, 0, 0.51]} s={[0.56, 0.48, 0.08]} c="#93cbde" />
        {[0, 1].map((i) => (
          <Ball
            key={i}
            p={[0.63, i * 0.37 - 0.13, 0.47]}
            s={[0.1, 0.1, 0.08]}
            c="#db9c50"
          />
        ))}
      </group>
      <Box p={[1.94, -0.62, 1]} s={[1.98, 0.15, 1.42]} c="#9c6846" />
      {[1.18, 2.69].map((x) => (
        <Box key={x} p={[x, -1.18, 1]} s={[0.15, 1, 0.94]} c="#634232" />
      ))}
      {[0, 1, 2].map((i) => (
        <group key={i} rotation-y={0.17 * i}>
          <Box
            p={[1.73, -0.51 + i * 0.035, 1]}
            s={[0.88, 0.029, 0.68]}
            c="#fff4dc"
          />
        </group>
      ))}
      <Box p={[0, -1.27, 1]} s={[1.15, 0.73, 0.86]} c="#714935" />
    </group>
  );
}
function Scene(props: State) {
  const { n, phase } = props,
    split = n === 8 || n === 13,
    room = n === 2 || (n === 17 && !phase);
  useFrame(({ camera }) => {
    camera.position.z =
      7.6 + (props.still ? 0 : 0.34 * Math.cos(scrollY * 0.002));
  });
  return (
    <>
      <ambientLight intensity={1.18} />
      <directionalLight position={[2, 4, -3]} intensity={2.4} color="#ffc891" />
      <directionalLight position={[-3, 5, 4]} intensity={2.1} />
      <pointLight position={[2, 2, -1]} color="#ffb663" intensity={14} />
      {room && <Room />}
      {!room && !split && (
        <Ball
          p={[0, -1.73, 0]}
          s={[1.24, 0.073, 0.76]}
          c={n >= 10 ? "#bf9088" : "#544053"}
        />
      )}
      {split ? (
        [0, 1].map((i) => (
          <group
            key={i}
            position={[i ? 1.52 : -1.52, i ? 0.27 : -0.26, 0]}
            scale={0.73}
          >
            <Doll {...props} lady={!!i} />
            <Ball p={[0, -1.77, 0]} s={[1.56, 0.26, 1.25]} c="#9177ad" />
          </group>
        ))
      ) : (
        <group scale={room ? 0.86 : 1} position={[0, room ? -0.21 : 0, 0]}>
          <Doll
            {...props}
            lady={
              (n === 3 && phase) ||
              [9, 16].includes(n) ||
              ([12, 20].includes(n) && phase)
            }
          />
        </group>
      )}
    </>
  );
}
export default function World(props: State & { fail: () => void }) {
  return (
    <Canvas
      dpr={pixels[quality()]}
      frameloop={props.still ? "demand" : "always"}
      camera={{ position: [0, 0, 7.7], fov: 32 }}
      onCreated={({ gl }) =>
        gl.domElement.addEventListener("webglcontextlost", props.fail)
      }
    >
      <Scene {...props} />
    </Canvas>
  );
}
