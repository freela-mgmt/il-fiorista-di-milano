import { makeMotion } from '../../infra/factories/motion/motion.factory';
export function mountMotion(root: HTMLElement) { return makeMotion().mount(root); }
