import { startMotionKit } from './kit';
import { startScenes } from './scenes';

let started = false;

export function startMotion() {
  if (started) return;
  started = true;
  startScenes(startMotionKit());
}
