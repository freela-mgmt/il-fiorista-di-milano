import { AbstractFactory, JsonConfigManager } from '@milan/core';
import type { MotionPort } from '../../../domain/ports/motion/motion.port';
import { GsapMotionAdapter } from '../../adapters/motion/gsap-motion.adapter';
import settings from '../../../../config/default.json';

class MotionFactory extends AbstractFactory<MotionPort, MotionPort> {
  protected makeInfra() {
    const provider = this.config.get().infra.motion.provider;
    const registry: Record<string, () => MotionPort> = { gsap: () => new GsapMotionAdapter() };
    if (!registry[provider]) throw new Error('Unknown motion provider');
    return registry[provider]();
  }
  protected makeService(adapter: MotionPort) { return adapter; }
}
export function makeMotion() { return new MotionFactory(new JsonConfigManager(settings)).make(); }
