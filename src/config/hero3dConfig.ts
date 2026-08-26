/**
 * Single source of truth for the Hero 3D scene.
 * Adjust model size, position, rotation, camera and lighting here without
 * touching the Three.js component.
 */
export const hero3dConfig = {
  // All configurable rotation values in this file use degrees.
  assets: {
    model: '/hero3d/character/scene.gltf',
    background: '/hero3d/background/toronto-summer.webp',
  },

  model: {
    targetHeight: 5.5,
    scaleMultiplier: 5,
    maxFitScale: 1.7,
    fitPadding: 0.000006,
    position: { x: 3.5, y: -0.1, z: -2 },
    rotation: { x: 1.43, y: -126.76, z: -0.69 },
    tablet: {
      targetHeight: 4.7,
      scaleMultiplier: 1.6,
      maxFitScale: 1.9,
      fitPadding: 0.025,
      position: { x: 0.12, y: 0.02, z: 0 },
      rotation: { x: 1.2, y: -124, z: -0.5 },
    },
    mobile: {
      targetHeight: 5.2,
      scaleMultiplier: 1.18,
      maxFitScale: 2.5,
      fitPadding: 0.01,
      position: { x: 2, y: 2, z: -2 },
      // Keep the same readable front/side view as desktop on narrow screens.
      rotation: { x: 1.2, y: -122, z: -15 },
    },
  },

  animation: {
    entrance: {
      duration: 1.62,
      desktop: { x: '44%', midX: '13%', y: '-10%', midY: '2%', scale: 0.5, midScale: 0.84, rotationZ: -2.2, midRotationZ: 0.8 },
      tablet: { x: '31%', midX: '9%', y: '-7%', midY: '1%', scale: 0.58, midScale: 0.87, rotationZ: -1.4, midRotationZ: 0.45 },
      mobile: { x: '24%', midX: '7%', y: '-4%', midY: '1%', scale: 0.68, midScale: 0.9, rotationZ: -0.8, midRotationZ: 0.2 },
    },
    suspension: {
      y: 0.055,
      rotationX: 0.46,
      rotationZ: 0.69,
      duration: 1.05,
    },
    wheels: {
      duration: 1.08,
    },
  },

  camera: {
    fov: 32,
    near: 0.1,
    far: 100,
    position: { x: 0, y: 0.35, z: 11.5 },
    lookAt: { x: 0, y: 0.1, z: 0 },
  },

  renderer: {
    minPixelRatio: 1,
    maxPixelRatio: 1.75,
    tabletMaxPixelRatio: 1.5,
    mobileMaxPixelRatio: 1.35,
    exposure: 1.34,
    clearAlpha: 0,
  },

  lights: {
    ambient: { color: 0xb8dcff, groundColor: 0xc17b4f, intensity: 1.55 },
    key: {
      color: 0xffc783,
      intensity: 4.35,
      position: { x: -6.5, y: 3.2, z: 6.5 },
      target: { x: 0, y: -0.2, z: 0 },
    },
    sky: {
      color: 0xb9ddff,
      intensity: 3.8,
      angle: 68,
      penumbra: 0.92,
      position: { x: 2.5, y: 6.5, z: 5.5 },
      target: { x: 0, y: 0, z: 0 },
    },
    horizon: {
      color: 0xffad70,
      intensity: 3.1,
      angle: 52,
      penumbra: 0.96,
      position: { x: -5.5, y: 1.15, z: 5 },
      target: { x: 0, y: -0.25, z: 0 },
    },
    rim: {
      color: 0xf39bd2,
      intensity: 1.35,
      position: { x: 5, y: 3.4, z: -5 },
      target: { x: 0, y: 0.15, z: 0 },
    },
  },

  interaction: {
    pointerRotation: { x: 2.01, y: 4.58 },
    pointerPosition: { x: 0.13, y: 0.07 },
    damping: 0.045,
  },
} as const;

export type Hero3DConfig = typeof hero3dConfig;
