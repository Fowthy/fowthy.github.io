import React, { Suspense, useState, useRef, useEffect, Component } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Decal,
  Float,
  useTexture,
  Preload,
  Html,
} from "@react-three/drei";

import CanvasLoader from "./Loader";
import { technologies } from "../constants";

// Error boundary to catch per-ball texture/render failures
class BallErrorBoundary extends Component {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

const TechBallInner = ({ icon, position, name }) => {
  const [decal] = useTexture([icon]);
  const [hovered, setHovered] = useState(false);

  return (
    <Float speed={1.75} rotationIntensity={1} floatIntensity={2}>
      <group position={position}>
        <mesh
          castShadow
          receiveShadow
          scale={1.1}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color='#fff8eb'
            polygonOffset
            polygonOffsetFactor={-5}
            flatShading
          />
          <Decal
            position={[0, 0, 1]}
            rotation={[2 * Math.PI, 0, 6.25]}
            scale={1}
            map={decal}
            flatShading
          />
        </mesh>
        {hovered && (
          <Html center position={[0, -1.6, 0]} style={{ pointerEvents: 'none' }}>
            <span className='bg-tertiary text-white text-[12px] px-2 py-1 rounded whitespace-nowrap shadow-lg'>
              {name}
            </span>
          </Html>
        )}
      </group>
    </Float>
  );
};

const TechBall = (props) => (
  <BallErrorBoundary>
    <TechBallInner {...props} />
  </BallErrorBoundary>
);

const SPACING = 2.8;
const FOV = 50;
const PADDING = 1.8; // ball radius plus room to float

const columnsFor = (width) => {
  if (width < 480) return 3;
  if (width < 768) return 4;
  if (width < 1024) return 5;
  return 7;
};

const Tech = () => {
  const wrapperRef = useRef(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width)
    );
    observer.observe(wrapperRef.current);
    return () => observer.disconnect();
  }, []);

  const cols = columnsFor(width);
  const totalRows = Math.ceil(technologies.length / cols);

  // The canvas gets the same proportions as the grid, so no ball is cut off.
  const gridWidth = (cols - 1) * SPACING + PADDING * 2;
  const gridHeight = (totalRows - 1) * SPACING + PADDING * 2;
  const canvasWidth = Math.min(width, 1000);
  const height = (canvasWidth * gridHeight) / gridWidth;
  // +1 because the front of each ball is one unit closer to the camera
  const cameraZ = gridHeight / 2 / Math.tan(((FOV / 2) * Math.PI) / 180) + 1;

  return (
    <div ref={wrapperRef} aria-hidden='true'>
      {width > 0 && (
        <div className='mx-auto' style={{ width: canvasWidth, height }}>
          <Canvas
            key={cols}
            camera={{ position: [0, 0, cameraZ], fov: FOV }}
            dpr={[1, 2]}
          >
            <ambientLight intensity={0.25} />
            <directionalLight position={[0, 0, 5]} />
            <Suspense fallback={<CanvasLoader />}>
              {technologies.map((tech, i) => {
                const row = Math.floor(i / cols);
                const col = i % cols;
                const itemsInRow = Math.min(cols, technologies.length - row * cols);
                const rowOffset = ((cols - itemsInRow) * SPACING) / 2;
                const x = (col - (cols - 1) / 2) * SPACING + rowOffset;
                const y = ((totalRows - 1) / 2 - row) * SPACING;

                return (
                  <TechBall
                    key={tech.name}
                    icon={tech.icon}
                    position={[x, y, 0]}
                    name={tech.name}
                  />
                );
              })}
            </Suspense>
            <Preload all />
          </Canvas>
        </div>
      )}
    </div>
  );
};

// Top-level error boundary so Tech section never crashes the page
class TechErrorBoundary extends Component {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

const SafeTech = () => (
  <TechErrorBoundary>
    <Tech />
  </TechErrorBoundary>
);

export default SafeTech;
