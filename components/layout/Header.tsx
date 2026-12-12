"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  ChevronDown,
  ClipboardList,
  Code2,
  Headset,
  Megaphone,
  Plane,
} from "lucide-react";
import { useMagnetic } from "@/app/lib/use-magnetic";
import { MOTION } from "@/app/lib/motion";
import { serviceCategories } from "@/app/lib/services";

const EASE = MOTION.signature.css;
const CURVE_EASE = MOTION.signature.framer;
const SERVICES_NAV_WIDTH = 630;

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "About us", href: "/about" },
  { label: "Referrals", href: "/referrals" },
  { label: "Contact", href: "/contact" },
];
const SERVICE_TILES = [
  { icon: Headset, tone: "bg-[#e7efdc]" },
  { icon: ClipboardList, tone: "bg-[#f0eadb]" },
  { icon: Code2, tone: "bg-[#e3edf0]" },
  { icon: Megaphone, tone: "bg-[#eee7ed]" },
];


const smoothScrollTo = (target: string, e?: React.MouseEvent) => {
  if (!target || !target.startsWith("#")) return;
  if (e) e.preventDefault();
  const targetMap: Record<string, string> = {
    "#work": "#process",
    "#metrics": "#results",
    "#infrastructure": "#infrastructure",
  };
  const resolvedTarget = targetMap[target] || target;
  const el =
    document.querySelector(resolvedTarget) || document.querySelector(target);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
};

const getIsDarkUnderHeader = (): boolean => {
  if (typeof window === "undefined") return true;
  const headerY = 50;
  const sections = document.querySelectorAll("main > section");
  for (let i = 0; i < sections.length; i++) {
    const section = sections[i] as HTMLElement;
    const rect = section.getBoundingClientRect();
    if (rect.top <= headerY && rect.bottom > headerY) {
      const cls = section.className || "";
      if (section.id === "services") {
        const face = document.elementsFromPoint(rect.left + rect.width / 2, headerY)
          .map(el => el.closest<HTMLElement>("[data-service-face]")).find(Boolean);
        if (face) {
          const rgb = getComputedStyle(face).color.match(/\d+/g)?.map(Number);
          if (rgb) return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2] > 150;
        }
      }
      if (
        cls.includes("bg-accent") ||
        cls.includes("bg-canvas") ||
        cls.includes("bg-background") ||
        section.id === "process" ||
        section.id === "results" ||
        section.id === "faq" ||
        section.id === "infrastructure" ||
        section.id === "craft"
      ) {
        return false;
      }
      return true;
    }
  }
  return true;
};

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("/");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const servicesTimeoutRef = useRef<number | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const navLinksRef = useRef<HTMLDivElement>(null);
  const [navWidth, setNavWidth] = useState<number>();

  useEffect(() => {
    const nav = navRef.current;
    const row = navLinksRef.current;
    if (!nav || !row) return;

    const measure = () => {
      if (row.offsetWidth === 0) return;
      const surface = getComputedStyle(nav);
      const inset = [surface.paddingLeft, surface.paddingRight, surface.borderLeftWidth, surface.borderRightWidth]
        .reduce((total, value) => total + parseFloat(value), 0);
      setNavWidth(Math.ceil(row.getBoundingClientRect().width + inset));
    };

    const observer = new ResizeObserver(measure);
    observer.observe(row);
    measure();
    return () => observer.disconnect();
  }, [pathname]);

  const handleServicesEnter = () => {
    if (servicesTimeoutRef.current) {
      window.clearTimeout(servicesTimeoutRef.current);
      servicesTimeoutRef.current = null;
    }
    setIsServicesOpen(true);
  };

  const handleServicesLeave = () => {
    if (servicesTimeoutRef.current) {
      window.clearTimeout(servicesTimeoutRef.current);
    }
    servicesTimeoutRef.current = window.setTimeout(() => {
      setIsServicesOpen(false);
    }, 180);
  };
  const [isDarkTheme, setIsDarkTheme] = useState(true);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const ctaRef = useMagnetic<HTMLAnchorElement>(0.38);

  // Dynamic theme detection based on current section under the header
  useEffect(() => {
    const updateTheme = () => {
      setIsDarkTheme(getIsDarkUnderHeader());
    };
    updateTheme();
    window.addEventListener("scroll", updateTheme, { passive: true });
    window.addEventListener("resize", updateTheme, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateTheme);
      window.removeEventListener("resize", updateTheme);
    };
  }, []);

  // Scroll compaction: header rises and logo / CTA pull in toward the nav
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const header = headerRef.current;
    const container = containerRef.current;
    if (!header || !container) return;

    const mm = gsap.matchMedia();
    mm.add(
      {
        desktop: "(min-width: 1024px)",
        mobile: "(max-width: 1023px)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (ctx) => {
        const { desktop, reduced } = ctx.conditions as {
          desktop: boolean;
          reduced: boolean;
        };
        if (reduced) return;

        const pull = container.offsetWidth * (desktop ? 0.05 : 0.02);
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "+=320",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        tl.to(header, { paddingTop: 14, ease: MOTION.scrub.gsap }, 0)
          .to(logoRef.current, { x: () => pull, ease: MOTION.scrub.gsap }, 0)
          .to(rightRef.current, { x: () => -pull, ease: MOTION.scrub.gsap }, 0);
      },
    );
    return () => mm.revert();
  }, []);

  // Scroll Spy: accurately track active section if on page with section hash links
  useEffect(() => {
    const handleScrollSpy = () => {
      const scrollPos = window.scrollY + 220;

      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const link = NAV_LINKS[i];
        if (!link.href.startsWith("#")) continue;
        const selector =
          link.href === "#work"
            ? "#process"
            : link.href === "#metrics"
              ? "#results"
              : link.href;
        try {
          const el = document.querySelector(selector) as HTMLElement | null;
          if (el && el.offsetTop <= scrollPos) {
            setActiveSection(link.href);
            break;
          }
        } catch {
          // ignore invalid selectors
        }
      }
    };

    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    handleScrollSpy();
    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, []);

  // Mobile drawer: close on Escape or click outside
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        menuBtnRef.current &&
        !menuBtnRef.current.contains(target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  // Close services mega pill on Escape or click outside
  useEffect(() => {
    if (!isServicesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsServicesOpen(false);
      }
    };
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (navRef.current && !navRef.current.contains(target)) {
        setIsServicesOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [isServicesOpen]);

  // Close the mobile drawer if the viewport grows to desktop
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      {/* Mobile-only dim overlay */}
      <div
        id="header-background"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        style={{ transitionTimingFunction: EASE }}
        aria-hidden="true"
      />

      <header
        ref={headerRef}
        id="header"
        className="fixed top-0 left-0 w-full z-50 px-5 sm:px-8 lg:px-16 py-5 sm:py-8 lg:py-10 pointer-events-none"
      >
        <div
          ref={containerRef}
          className="mx-auto w-full max-w-site relative pointer-events-auto"
        >
          <div
            id="header-container"
            className="relative flex items-center justify-between gap-6 min-h-11"
          >
            {/* Logo — far left */}
            <Link
              ref={logoRef}
              id="header-logo"
              href="/"
              aria-label="NexG — Home"
              className="group flex shrink-0 items-center gap-2.5 transition-opacity duration-300 hover:opacity-85 z-10"
            >
              <Image
                src={isDarkTheme ? "/logos/logo-light.svg" : "/logos/logo-dark.svg"}
                alt=""
                width={416}
                height={120}
                loading="eager"
                className="h-6 w-auto md:h-7"
              />
            </Link>

            {/* Dynamic Morphing Capsule: compact pill initially, smoothly expanding in width & height on Services hover */}
            <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 top-0 items-start justify-center z-30 pointer-events-auto">
              <motion.nav
                ref={navRef}
                id="header-nav"
                aria-label="Primary"
                initial={false}
                animate={{
                  width: isServicesOpen ? Math.max(SERVICES_NAV_WIDTH, navWidth ?? 0) : navWidth ?? "auto",
                  boxShadow: isServicesOpen
                    ? "0 24px 60px -12px rgba(0, 0, 0, 0.32), 0 0 0 1px rgba(255, 255, 255, 0.06)"
                    : "0 4px 14px -2px rgba(0, 0, 0, 0.12)",
                }}
                transition={{
                  width: { duration: 0.38, ease: CURVE_EASE },
                  boxShadow: { duration: 0.38, ease: CURVE_EASE },
                }}
                onMouseLeave={() => {
                  setHoveredIndex(null);
                  handleServicesLeave();
                }}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setIsServicesOpen(false);
                  }
                }}
                className="relative overflow-hidden rounded-[calc(var(--nav-item-radius)+var(--nav-inset)+1px)] border border-line/40 bg-surface/95 p-(--nav-inset) backdrop-blur-2xl transition-colors duration-300 [--nav-inset:0.355rem] [--nav-item-radius:1.125rem]"
              >
                {/* Top Row: 5 nav links stably centered with matching horizontal and vertical padding */}
                <div ref={navLinksRef} className="mx-auto flex h-9 w-max items-center gap-(--nav-inset)">
                  {NAV_LINKS.map((link, idx) => {
                    const isHovered = hoveredIndex === idx;
                    const isActive =
                      link.href.startsWith("#")
                        ? activeSection === link.href
                        : pathname === link.href ||
                          (link.href !== "/" && pathname.startsWith(link.href));
                    const isServicesLink = link.label === "Services";

                    return (
                      <Link
                        key={link.label}
                        href={link.href}
                        onFocus={() => {
                          if (isServicesLink) handleServicesEnter();
                        }}
                        onMouseEnter={() => {
                          setHoveredIndex(idx);
                          if (isServicesLink) {
                            handleServicesEnter();
                          } else {
                            if (servicesTimeoutRef.current) {
                              window.clearTimeout(servicesTimeoutRef.current);
                              servicesTimeoutRef.current = null;
                            }
                            setIsServicesOpen(false);
                          }
                        }}
                        onClick={(e) => {
                          setIsServicesOpen(false);
                          if (link.href.startsWith("#")) {
                            smoothScrollTo(link.href, e);
                          }
                        }}
                        className="group relative z-1 flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-(--nav-item-radius) px-3 text-[13px] font-medium uppercase tracking-wider transition-colors duration-200"
                        style={{ transitionTimingFunction: MOTION.micro.css }}
                      >
                        {/* Smooth Sliding Hover / Active Pill via Framer Motion layoutId */}
                        {(isHovered || (isActive && hoveredIndex === null)) && (
                          <motion.span
                            layoutId="nav-indicator-pill"
                            className="absolute inset-0 -z-1 rounded-[inherit] bg-accent/50"
                            transition={MOTION.micro.spring}
                          />
                        )}

                        <span className="relative block h-4 overflow-hidden whitespace-nowrap">
                          <span
                            className={`block leading-4 whitespace-nowrap transition-transform duration-400 group-hover:-translate-y-full ${
                              isActive ? "text-primary font-semibold" : "text-foreground"
                            }`}
                            style={{ transitionTimingFunction: MOTION.micro.css }}
                          >
                            {link.label}
                          </span>
                          <span
                            className="absolute top-0 left-0 block leading-4 whitespace-nowrap translate-y-full transition-transform duration-400 group-hover:translate-y-0 text-primary font-semibold"
                            style={{ transitionTimingFunction: MOTION.micro.css }}
                            aria-hidden="true"
                          >
                            {link.label}
                          </span>
                        </span>

                        {/* Animated Chevron for Services */}
                        {isServicesLink && (
                          <ChevronDown
                            size={13}
                            className={`transition-transform duration-300 opacity-60 group-hover:opacity-100 ${
                              isServicesOpen ? "rotate-180 text-primary" : "rotate-0 text-foreground"
                            }`}
                          />
                        )}
                      </Link>
                    );
                  })}
                </div>

                {/* Vertical Expansion: Height animates smoothly downwards with reference curve easing */}
                <AnimatePresence>
                  {isServicesOpen && (
                    <motion.div
                      key="services-dropdown"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{
                        height: { duration: 0.38, ease: CURVE_EASE },
                        opacity: { duration: 0.25, ease: CURVE_EASE },
                      }}
                      className="relative left-1/2 -translate-x-1/2 overflow-hidden"
                      style={{
                        width: `calc(${Math.max(SERVICES_NAV_WIDTH, navWidth ?? 0)}px - 2 * var(--nav-inset) - 2px)`,
                      }}
                      onMouseEnter={handleServicesEnter}
                      onMouseLeave={handleServicesLeave}
                    >
                      <div className="mt-1.5 grid grid-cols-[0.9fr_2fr] gap-2 border-t border-line/40 px-1.5 pt-2.5">
                        <Link
                          href={`/services#${serviceCategories[0].id}`}
                          onClick={() => setIsServicesOpen(false)}
                          className="group/feature relative isolate flex min-h-52 flex-col justify-between gap-6 overflow-hidden rounded-2xl bg-primary p-4 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        >
                          <Image
                            src="/images/about/port-aerial.jpg"
                            alt=""
                            fill
                            sizes="200px"
                            className="-z-20 object-cover transition-transform duration-500 ease-(--ease-signature) motion-safe:group-hover/feature:scale-105"
                          />
                          <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-primary/75 via-primary/60 to-[#0a211a]" />
                          <span className="grid size-9 place-items-center rounded-full bg-accent text-primary">
                            <Plane aria-hidden="true" size={17} strokeWidth={1.8} />
                          </span>
                          <span className="flex items-end gap-2">
                            <span className="font-bricolage text-[1.2rem] font-semibold leading-[1.05] tracking-tight">
                              {serviceCategories[0].title}
                            </span>
                            <ArrowUpRight aria-hidden="true" size={16} className="shrink-0 transition-transform motion-safe:group-hover/feature:-translate-y-0.5 motion-safe:group-hover/feature:translate-x-0.5" />
                          </span>
                        </Link>
                        <div className="grid grid-cols-2 gap-2">
                          {serviceCategories.slice(1).map((category, index) => {
                            const { icon: Icon, tone } = SERVICE_TILES[index];
                            return (
                              <Link
                                key={category.id}
                                href={`/services#${category.id}`}
                                onClick={() => setIsServicesOpen(false)}
                                className={`group/item relative flex min-w-0 flex-col items-start justify-between gap-3 rounded-2xl p-3 text-primary transition-colors duration-300 hover:bg-accent/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${tone}`}
                              >
                                <span className="grid size-8 place-items-center rounded-full bg-white/75">
                                  <Icon aria-hidden="true" size={16} strokeWidth={1.8} />
                                </span>
                                <ArrowUpRight aria-hidden="true" size={15} className="absolute right-3 top-3 opacity-50 transition-opacity duration-300 group-hover/item:opacity-100 group-focus-visible/item:opacity-100" />
                                <span className="font-bricolage text-sm font-semibold leading-[1.15] tracking-tight">
                                  {category.title}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                      <div className="flex justify-end px-3 pb-2 pt-2">
                        <Link
                          href="/services"
                          onClick={() => setIsServicesOpen(false)}
                          className="group/all inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold text-primary transition-colors hover:bg-accent/25 focus-visible:outline-2 focus-visible:outline-primary"
                        >
                          Explore all services
                          <ArrowUpRight aria-hidden="true" size={14} className="transition-transform motion-safe:group-hover/all:-translate-y-0.5 motion-safe:group-hover/all:translate-x-0.5" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.nav>
            </div>

            {/* Right controls — CTA always far right */}
            <div
              ref={rightRef}
              id="header-right"
              className="flex shrink-0 items-center gap-3 z-10"
            >
              {/* Mobile-only menu toggle */}
              <button
                id="header-right-menu-btn"
                ref={menuBtnRef}
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                aria-label="Menu button"
                aria-expanded={open}
                aria-controls="header-menu"
                className={`group relative flex lg:hidden h-11 items-center overflow-hidden rounded-full px-6 pr-4 text-sm font-bold uppercase tracking-wider transition-colors duration-300 cursor-pointer border-none shadow-none ${
                  isDarkTheme
                    ? "bg-accent text-primary hover:bg-primary hover:text-accent"
                    : "bg-primary text-background hover:bg-accent hover:text-primary"
                }`}
              >
                <div className="relative flex items-center justify-center overflow-hidden gap-2">
                  <span className="relative block h-5 w-12 overflow-hidden text-left">
                    <span
                      className="absolute inset-0 block transition-transform duration-300"
                      style={{
                        transform: open
                          ? "translateY(-100%)"
                          : "translateY(0%)",
                        transitionTimingFunction: EASE,
                      }}
                    >
                      Menu
                    </span>
                    <span
                      className="absolute inset-0 block transition-transform duration-300"
                      style={{
                        transform: open ? "translateY(0%)" : "translateY(100%)",
                        transitionTimingFunction: EASE,
                      }}
                    >
                      Close
                    </span>
                  </span>
                  <div
                    className="flex items-center gap-1 transition-transform duration-400"
                    style={{
                      transform: open ? "rotate(270deg)" : "rotate(0deg)",
                      transitionTimingFunction: EASE,
                    }}
                    aria-hidden="true"
                  >
                    <span className="size-1 rounded-full bg-current block" />
                    <span className="size-1 rounded-full bg-current block" />
                  </div>
                </div>
              </button>

              {/* Feature 3 & Mobile Opt 1: Desktop-only "Let's talk" CTA with 24/7 Live Beacon Pulse */}
              <a
                ref={ctaRef}
                id="header-right-talk-btn"
                href="#contact"
                onClick={(e) => {
                  setOpen(false);
                  smoothScrollTo("#contact", e);
                }}
                className={`group relative hidden lg:flex h-11 items-center overflow-hidden rounded-full px-6 pr-4 text-sm font-medium uppercase tracking-wider transition-colors duration-500 ease-(--ease-micro) border-none shadow-none cursor-pointer ${
                  isDarkTheme
                    ? "bg-accent text-primary hover:bg-primary hover:text-accent"
                    : "bg-primary text-background hover:bg-accent hover:text-primary"
                }`}
              >
                {/* Sliding arrow on hover */}
                <span
                  className="absolute left-4 top-1/2 -translate-y-1/2 -translate-x-9 transition-transform duration-500 group-hover:translate-x-0 text-current"
                  style={{ transitionTimingFunction: MOTION.micro.css }}
                  aria-hidden="true"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 16 16"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M2.343 8h11.314m0 0-4.984 4.984M13.657 8 8.673 3.016"
                    />
                  </svg>
                </span>

                <span
                  className="transition-transform duration-500 group-hover:translate-x-4"
                  style={{ transitionTimingFunction: MOTION.micro.css }}
                >
                  Let&rsquo;s talk
                </span>

                {/* Feature 3: Dynamic 24/7 Live Operations Beacon Pulse matching button theme */}
                <span
                  className="relative ml-2.5 flex size-1.5 items-center justify-center transition-transform duration-400 group-hover:scale-0"
                  style={{ transitionTimingFunction: MOTION.micro.css }}
                  aria-label="24/7 Live Support"
                >
                  <span
                    className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 transition-colors duration-300 [animation-duration:700ms] ${
                      isDarkTheme
                        ? "bg-primary group-hover:bg-accent"
                        : "bg-accent group-hover:bg-primary"
                    }`}
                  />
                  <span
                    className={`relative inline-flex size-1.5 rounded-full transition-colors duration-300 ${
                      isDarkTheme
                        ? "bg-primary group-hover:bg-accent"
                        : "bg-accent group-hover:bg-primary"
                    }`}
                  />
                </span>
              </a>
            </div>
          </div>

          {/* Mobile Option 1: Mobile Drawer with Navigation, Full CTA & Direct Support */}
          <div
            ref={menuRef}
            id="header-menu"
            className={`absolute top-16 right-0 w-[min(calc(100vw-2.5rem),21rem)] z-50 lg:hidden ${
              open ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <div
              id="header-menu-links"
              className="bg-surface text-foreground border border-line rounded-2xl p-4 sm:p-5 shadow-2xl origin-bottom-right space-y-4"
              style={{
                transition: `transform 0.5s ${EASE}, opacity 0.5s ${EASE}`,
                transform: open
                  ? "translate3d(0px, 0px, 0px) rotate(0deg)"
                  : "translate3d(0px, 5.5em, 0px) rotate(4deg)",
                opacity: open ? 1 : 0,
                willChange: "transform, opacity",
              }}
            >
              {/* Navigation Links with Cascade delay */}
              <div className="space-y-1">
                {NAV_LINKS.map((link, lIdx) => {
                  const isActive =
                    link.href.startsWith("#")
                      ? activeSection === link.href
                      : pathname === link.href ||
                        (link.href !== "/" && pathname.startsWith(link.href));
                  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      tabIndex={open ? 0 : -1}
                      onClick={(e) => {
                        setOpen(false);
                        if (link.href.startsWith("#")) {
                          smoothScrollTo(link.href, e);
                        }
                      }}
                      className={`group relative flex items-center justify-between rounded-xl px-4 py-2.5 transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "bg-accent/20 text-primary font-semibold"
                          : "text-foreground hover:bg-accent/15"
                      }`}
                      style={{
                        transitionDelay: open ? `${lIdx * 35}ms` : "0ms",
                      }}
                    >
                    <div className="relative block h-7 overflow-hidden whitespace-nowrap">
                      <span
                        className="block text-xl leading-7 font-medium uppercase tracking-tight text-foreground whitespace-nowrap transition-transform duration-400 group-hover:-translate-y-full"
                        style={{ transitionTimingFunction: EASE }}
                      >
                        {link.label}
                      </span>
                      <span
                        className="absolute top-0 left-0 block text-xl leading-7 font-medium uppercase tracking-tight text-primary whitespace-nowrap transition-transform duration-400 translate-y-full group-hover:translate-y-0"
                        style={{ transitionTimingFunction: EASE }}
                        aria-hidden="true"
                      >
                        {link.label}
                      </span>
                    </div>
                    <svg
                      className="size-5 transition-transform duration-300 group-hover:translate-x-1 text-muted group-hover:text-primary shrink-0"
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      fill="none"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M3.515 12h16.97m0 0L13.01 4.525M20.485 12l-7.475 7.476"
                      />
                    </svg>
                  </Link>
                );
              })}
              </div>

              {/* Mobile Drawer Bottom: Full-Width Prominent "Let's talk" CTA + Support */}
              <div className="border-t border-line/30 pt-3.5 space-y-2.5">
                <a
                  href="#contact"
                  tabIndex={open ? 0 : -1}
                  onClick={(e) => {
                    setOpen(false);
                    smoothScrollTo("#contact", e);
                  }}
                  className="group relative flex w-full h-11 items-center justify-between rounded-full bg-accent px-5 text-sm font-bold uppercase tracking-wider text-primary transition-all duration-300 hover:bg-accent-hover shadow-md cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <span className="relative flex size-1.5 items-center justify-center">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75 [animation-duration:700ms]" />
                      <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
                    </span>
                    Let&rsquo;s talk
                  </span>

                  <span className="grid size-7 place-items-center rounded-full bg-primary text-accent transition-transform duration-300 group-hover:rotate-45">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      fill="none"
                      viewBox="0 0 16 16"
                    >
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M2.343 8h11.314m0 0-4.984 4.984M13.657 8 8.673 3.016"
                      />
                    </svg>
                  </span>
                </a>

                {/* 24/7 Operations Support Contact */}
                <div className="flex items-center justify-between px-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-muted">
                  <span>24/7 Operations</span>
                  <a
                    href="tel:+18005927489"
                    className="hover:text-primary transition-colors duration-200"
                  >
                    +1 (800) 592-7489
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
export { Header as SiteHeader };
