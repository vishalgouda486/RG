import { CatmullRomCurve3, Vector2, Vector3, Shape, DoubleSide } from "three";
import { characters } from "../config/characters";
const { coat, hair, trim } = characters[1];
const profile = [
  [0, -1.12],
  [0.48, -1.12],
  [0.47, -1.09],
  [0.4, -0.73],
  [0.33, -0.42],
  [0.34, -0.32],
  [0.415, -0.04],
  [0.4, 0.04],
  [0.31, 0.11],
  [0.14, 0.17],
  [0, 0.17],
].map((p) => new Vector2(...p));
const curve = (points: number[][]) =>
  new CatmullRomCurve3(points.map((p) => new Vector3(...p)));
const waves = [0, 1, 2, 3].map((j) =>
  curve([
    [-0.16, 0.7, 0.36],
    [0.22, 0.68, 0.42],
    [0.59, 0.38, 0.34 - j * 0.15],
    [0.71, -0.08, 0.12 - j * 0.15],
    [0.65, -0.46, 0.18 - j * 0.16],
    [0.73, -0.87, 0.11 - j * 0.18],
    [0.59, -1.25, 0.23 - j * 0.17],
    [0.67, -1.53, 0.16 - j * 0.2],
  ]),
);
const part = curve([
  [0, 0.73, 0.4],
  [0.25, 0.59, 0.54],
  [0.48, 0.45, 0.49],
  [0.68, 0.13, 0.3],
  [0.74, -0.22, 0.15],
]);
const scarf = curve([
  [0.42, 0.035, 0],
  [0.29, 0.052, 0.25],
  [0.1, -0.04, 0.305],
  [-0.24, -0.38, 0.245],
  [-0.32, -0.71, 0.234],
  [-0.29, -1.14, 0.34],
]);
const eye = new Shape()
  .moveTo(-0.155, -0.035)
  .bezierCurveTo(-0.072, 0.12, 0.08, 0.09, 0.167, 0.036)
  .bezierCurveTo(0.08, -0.093, -0.025, -0.111, -0.155, -0.035);
const liner = new Shape()
  .moveTo(-0.16, -0.035)
  .bezierCurveTo(-0.035, 0.17, 0.103, 0.046, 0.207, 0.082)
  .bezierCurveTo(0.09, -0.03, 0.018, 0.144, -0.16, -0.035);
export function CatEye({ side }: { side: number }) {
  return (
    <group scale-x={side} position-z={0.029}>
      <mesh>
        <shapeGeometry args={[eye]} />
        <meshBasicMaterial color="#fff6ec" side={DoubleSide} />
      </mesh>
      <mesh position-z={0.004}>
        <shapeGeometry args={[liner]} />
        <meshBasicMaterial color="#301827" side={DoubleSide} />
      </mesh>
      <mesh position={[0, -0.004, 0.009]}>
        <circleGeometry args={[0.083, 32]} />
        <meshBasicMaterial color="#553622" side={DoubleSide} />
      </mesh>
      <mesh position={[0, -0.005, 0.012]}>
        <circleGeometry args={[0.062, 32]} />
        <meshBasicMaterial color="#221521" side={DoubleSide} />
      </mesh>
    </group>
  );
}
export function Locks({ side }: { side: number }) {
  return (
    <group scale-x={side}>
      {waves.map((path, i) => (
        <mesh key={i}>
          <tubeGeometry args={[path, 36, 0.137, 10, false]} />
          <meshStandardMaterial
            color={i === 1 ? "#40252a" : hair}
            roughness={0.52}
          />
        </mesh>
      ))}
      <mesh>
        <tubeGeometry args={[part, 24, 0.115, 12, false]} />
        <meshStandardMaterial color={hair} />
      </mesh>
    </group>
  );
}
export function Kurta() {
  return (
    <group>
      <mesh scale-z={0.7}>
        <latheGeometry args={[profile, 44]} />
        <meshStandardMaterial color={coat} side={DoubleSide} />
      </mesh>
      {[-1.1, -1.05].map((y) => (
        <mesh
          key={y}
          position-y={y}
          scale-y={0.7}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[0.476, 0.013, 8, 48, Math.PI * 2]} />
          <meshStandardMaterial color={trim} />
        </mesh>
      ))}
      <mesh>
        <tubeGeometry args={[scarf, 30, 0.086, 12, false]} />
        <meshStandardMaterial color="#ffd4ab" />
      </mesh>
      {Array.from({ length: 15 }, (_, j) => (
        <mesh
          key={j}
          position={[
            0.44 * Math.sin((j - 7) * 0.193),
            -0.969,
            0.313 * Math.cos((j - 7) * 0.193),
          ]}
          scale={[0.019, 0.034, 0.017]}
        >
          <octahedronGeometry />
          <meshStandardMaterial color={trim} />
        </mesh>
      ))}
    </group>
  );
}
