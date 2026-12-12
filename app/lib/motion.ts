import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

/**
 * Centralized Awwwards-Level Motion Token System
 * Single source of truth across GSAP, Framer Motion, and CSS.
 */
export const MOTION = {
  /** Signature Expo-Out: explosive start with silky-smooth, zero-bounce landing (reveals & UI panels) */
  signature: {
    css: "cubic-bezier(0.16, 1, 0.3, 1)",
    framer: [0.16, 1, 0.3, 1] as const,
    gsap: "signature",
    path: "M0,0 C0.16,1 0.3,1 1,1",
  },
  /** Tactile Micro-Interaction: instant response for hovers, magnetic pulls, cursors, and tabs */
  micro: {
    css: "cubic-bezier(0.22, 1, 0.36, 1)",
    framer: [0.22, 1, 0.36, 1] as const,
    spring: { type: "spring" as const, stiffness: 450, damping: 32 },
    gsap: "power3.out",
  },
  /** Fast Exit: quick departure so users are never kept waiting */
  exit: {
    css: "cubic-bezier(0.4, 0, 1, 1)",
    framer: [0.4, 0, 1, 1] as const,
    gsap: "power2.in",
  },
  /** Linear 1:1 Scroll Sync: strictly for ScrollTrigger scrub / parallax */
  scrub: {
    css: "linear",
    gsap: "none",
  },
  /** Standardized durations in seconds */
  duration: {
    micro: 0.25,
    ui: 0.38,
    reveal: 0.75,
    accordion: 0.7,
    exit: 0.3,
  },
} as const;

let registered = false;
let heroRegistered = false;

export const HERO_INTRO = {
  ease: "hop",
  bezier: "0.8, 0, 0.3, 1",
  delay: 0.12,
  heading: { offset: 115, duration: 1.35, stagger: 0.14 },
  mediaAt: 0.18,
  subtitle: { at: 0.45, offset: 105, duration: 1.25, stagger: 0.14 },
  meta: { at: 0.68, offset: 16, duration: 0.95 },
} as const;

export function registerHeroIntroEase() {
  if (heroRegistered) return;
  gsap.registerPlugin(CustomEase);
  CustomEase.create(HERO_INTRO.ease, HERO_INTRO.bezier);
  heroRegistered = true;
}

export function createHeroIntroTimeline(
  targets: { heading?: gsap.TweenTarget; subtitle?: gsap.TweenTarget; meta: gsap.TweenTarget },
  onComplete?: () => void,
) {
  registerHeroIntroEase();
  const { heading, subtitle, meta } = HERO_INTRO;
  const timeline = gsap.timeline({ delay: HERO_INTRO.delay, defaults: { ease: HERO_INTRO.ease }, onComplete });
  if (targets.heading) {
    timeline.fromTo(targets.heading, { yPercent: heading.offset, autoAlpha: 0 }, {
      yPercent: 0, autoAlpha: 1, duration: heading.duration, stagger: heading.stagger,
    }, 0);
  }
  if (targets.subtitle) {
    timeline.fromTo(targets.subtitle, { yPercent: subtitle.offset, autoAlpha: 0 }, {
      yPercent: 0, autoAlpha: 1, duration: subtitle.duration, stagger: subtitle.stagger,
    }, subtitle.at);
  }
  return timeline.fromTo(targets.meta, { y: meta.offset, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: meta.duration,
    }, meta.at);
}

/**
 * Registers the signature CustomEase with GSAP once per client session.
 */
export function registerMotionEasings() {
  if (typeof window === "undefined" || registered) return;
  gsap.registerPlugin(CustomEase);
  CustomEase.create(MOTION.signature.gsap, MOTION.signature.path);
  registered = true;
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
