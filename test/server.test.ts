import { effectScope } from '@usevibejs/ui';
import { expect, it, vi } from 'vitest';
import {
  useDrag,
  useHover,
  useInView,
  useMotion,
  usePresenceList,
  usePress,
  useScroll,
  useScrollAnimation,
} from '../src/index.ts';
import { frames } from './media.ts';

it.each<[string, (el: HTMLElement) => unknown]>([
  ['useMotion', (el) => useMotion(el, { animate: { opacity: 0.5 }, inView: { x: 1 } })],
  ['useHover', (el) => useHover(el)],
  ['usePress', (el) => usePress(el)],
  ['useDrag', (el) => useDrag(el)],
  ['useInView', (el) => useInView(el)],
  ['useScroll', (el) => useScroll({ container: el })],
  ['useScrollAnimation', (el) => useScrollAnimation(el, { opacity: [0, 0.5] })],
  ['usePresenceList', (el) => usePresenceList(['a'], { key: (item) => item }).bind('a', el)],
])('%s leaves its element alone without a window', async (_name, use) => {
  // A server render has a document with elements, but not these.
  for (const name of ['window', 'IntersectionObserver', 'NodeList']) vi.stubGlobal(name, undefined);
  const error = vi.spyOn(console, 'error').mockImplementation(() => {});
  const el = document.body.appendChild(document.createElement('div'));
  const listen = vi.spyOn(el, 'addEventListener');
  const scope = effectScope();
  scope.run(() => use(el));
  await frames(30);
  scope.stop();
  expect(error).not.toHaveBeenCalled();
  expect(listen).not.toHaveBeenCalled();
  expect(el.outerHTML).toBe('<div></div>');
});
