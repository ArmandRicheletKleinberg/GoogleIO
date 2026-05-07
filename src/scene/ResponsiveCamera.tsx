import { useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function ResponsiveCamera() {
  const { size, camera } = useThree();

  useFrame(() => {
    if (camera instanceof THREE.PerspectiveCamera) {
      const aspect = size.width / size.height;
      
      // We want to fit a vertical range of ~6.5 units (from Y=-1.75 to Y=4.75)
      // and a horizontal range of ~4.2 units (to fit the 3.0 wide tray + margins)
      const targetVHeight = 6.8;
      const targetHWidth = 4.2;
      
      const MathUtils = THREE.MathUtils;
      const tanFov = Math.tan((camera.fov * Math.PI) / 360);
      const distH = targetVHeight / (2 * tanFov);
      const distW = targetHWidth / (2 * tanFov * aspect);
      
      const targetZ = Math.max(distH, distW);
      
      // Smoothly animate the camera to frame everything
      camera.position.z = MathUtils.lerp(camera.position.z, targetZ, 0.1);
      // Center the camera slightly higher to account for the Marquee and top flares
      camera.position.y = MathUtils.lerp(camera.position.y, 1.5, 0.1);
      
      camera.updateProjectionMatrix();
    }
  });

  return null;
}
