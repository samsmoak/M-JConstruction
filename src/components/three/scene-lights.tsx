"use client";

export default function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#BADA54" />
      <pointLight position={[-10, -10, -5]} intensity={0.3} color="#ffffff" />
      <directionalLight position={[0, 5, 5]} intensity={0.4} color="#BADA54" />
    </>
  );
}
