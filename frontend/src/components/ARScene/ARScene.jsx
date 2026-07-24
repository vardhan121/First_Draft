import { Canvas } from "@react-three/fiber";
import { Sphere, Box, Cylinder, MeshDistortMaterial,Torus } from "@react-three/drei";
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {Center, useGLTF } from "@react-three/drei";





function AutoFitModel({ path, targetSize = 1.5 }) {
  const { scene } = useGLTF(path);

  const clonedScene = useMemo(() => {
    const clone = scene.clone();

    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();

    box.getSize(size);
    box.getCenter(center);

    // Largest dimension of model
    const maxDim = Math.max(size.x, size.y, size.z);

    // Auto scale to target size
    const scale = targetSize / maxDim;

    clone.scale.setScalar(scale);

    // Center model at origin
    clone.position.set(
      -center.x ,
      -center.y * scale,
      -center.z * scale
    );

    return clone;
  }, [scene, targetSize]);

  return <primitive object={clonedScene} />;
}







function GlassFace() {
  return (
    <AutoFitModel
      path="/assets/models/Aero.glb"
      targetSize={1.5}
    />
  );
}




function RobotFace({ config }){
const { scene } = useGLTF("/assets/models/glass_bottle.glb");

  return (
     <Center>
      <primitive
        object={scene}
        scale={config.scale || 0.7}
      />
    </Center>
  );
}

function FireFace({ config = {} }) {
  const flame1 = useRef();
  const flame2 = useRef();
  const light = useRef();

  // Create ember particles
  const particles = useMemo(() => {
    return new Array(150).fill().map(() => ({
      x: (Math.random() - 0.5) * 1.5,
      y: Math.random() * 2 - 1,
      z: (Math.random() - 0.5) * 1.5,
      speed: 0.005 + Math.random() * 0.015,
      size: 0.015 + Math.random() * 0.025,
    }));
  }, []);

  const particleRefs = useRef([]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;

    // Flickering flames
    flame1.current.scale.set(
      1 + Math.sin(t * 7) * 0.08,
      1.2 + Math.sin(t * 11) * 0.18,
      1 + Math.cos(t * 8) * 0.08
    );

    flame2.current.scale.set(
      0.8 + Math.sin(t * 9) * 0.05,
      1.5 + Math.cos(t * 10) * 0.15,
      0.8
    );

    

    flame1.current.rotation.z = Math.sin(t * 5) * 0.04;
    flame2.current.rotation.z = Math.cos(t * 6) * 0.05;

    // Flickering light
    light.current.intensity = 3 + Math.sin(t * 30) * 0.5 + Math.random() * 0.5;

    // Animate embers
    particleRefs.current.forEach((p, i) => {
      if (!p) return;

      p.position.y += particles[i].speed;
      p.position.x += Math.sin(t + i) * 0.0008;

      if (p.position.y > 1.5) {
        p.position.y = -0.8;
        p.position.x = particles[i].x;
      }
    });
  });

  return (
    <group>

      {/* Outer Flame */}
      <mesh ref={flame1}>
        <sphereGeometry args={[0.9, 64, 64]} />
        <meshBasicMaterial
          color="#ff3c00"
          transparent
          opacity={0.22}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Middle Flame */}
      <mesh ref={flame2}>
        <sphereGeometry args={[0.65, 64, 64]} />
        <meshBasicMaterial
          color="#ff8800"
          transparent
          opacity={0.42}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      

      {/* Embers */}
      {particles.map((p, i) => (
        <mesh
          key={i}
          ref={(el) => (particleRefs.current[i] = el)}
          position={[p.x, p.y, p.z]}
        >
          <sphereGeometry args={[p.size, 8, 8]} />
          <meshBasicMaterial
            color="#ff5500"
            transparent
            opacity={0.8}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}

      {/* Flickering Light */}
      <pointLight
        ref={light}
        position={[0, 0.5, 1]}
        color="#ff6600"
        intensity={3}
        distance={10}
      />

    </group>
  );
}


function DefaultFace() {
  return null;
}



export default function ARScene({ filterConfig = { effect: "robot" }, faceBox = null }){

const effect = filterConfig.effect || "robot";

const overlayStyle = faceBox ? {
left: `${Math.round(faceBox.centerX )}px`,
	top: `${Math.round(faceBox.centerY)}px`,
	width: `${Math.round(faceBox.width * 1.15)}px`,
	height: `${Math.round(faceBox.height * 1.25)}px`,
	transform: "translate(-50%, -70%)"
} : {
left: "50%",
	top: "50%",
	width: "220px",
	height: "260px",
	transform: "translate(-50%, -50%)"
};

function renderEffect(){

switch(effect){

case "fire":
return <FireFace config={filterConfig}/>


case "robot":
return <RobotFace config={filterConfig} />

case "glass":
return <GlassFace config={filterConfig}/>

default:
return <DefaultFace/>

}

}


return(

<div

style={{

position:"absolute",
	top:0,
	left:0,
	inset:0,
	pointerEvents:"none"

}}

>

<div style={{position:"absolute", top:12, left:12, zIndex:10, color:"white", background:"rgba(0,0,0,0.5)", padding:"6px 10px", borderRadius:"8px"}}>
{filterConfig.effect || "robot"}
</div>

<div
style={{
position:"absolute",
...overlayStyle,
zIndex:5,
borderRadius:"999px",
overflow:"hidden"
}}
>

<Canvas

camera={{
position:[0,0,5],
	fov: 18
}}
style={{ width:"100%", height:"100%" }}
>

<ambientLight intensity={2}/>

{renderEffect()}


</Canvas>

</div>

</div>


)

}

useGLTF.preload("/assets/models/glass_bottle.glb");
useGLTF.preload("/assets/models/Aero.glb");