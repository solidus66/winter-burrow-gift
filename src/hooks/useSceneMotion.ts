import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type SceneSetup<T extends HTMLElement> = (scene: T) => void;

/** Shares GSAP context and reduced-motion handling across scroll-driven scenes. */
export function useSceneMotion<T extends HTMLElement>(
  sceneRef: RefObject<T | null>,
  setup: SceneSetup<T>,
) {
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const context = gsap.context(() => {
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => setup(scene));
      return () => media.revert();
    }, scene);

    return () => context.revert();
  }, [sceneRef, setup]);
}
