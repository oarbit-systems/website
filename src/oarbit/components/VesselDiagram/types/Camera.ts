/** Where the drawing is looked at from, in radians. */
interface Camera {
  /** How far the eye sits from the origin, which sets how strong the perspective reads. */
  distance: number;
  pitch: number;
  yaw: number;
}

export default Camera;
