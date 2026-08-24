"use client";

import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useSyncExternalStore } from "react";

gsap.registerPlugin(ScrollTrigger);

/*
 * Instance Lenis dipakai satu untuk seluruh halaman,
 * jadi disimpan di luar React dan dibagikan lewat
 * store kecil ini (bukan state) supaya section mana pun
 * bisa ikut memakai instance yang sama.
 */
let lenisInstance: Lenis | null = null;

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return lenisInstance;
}

function getServerSnapshot() {
  return null;
}

function setInstance(lenis: Lenis | null) {
  lenisInstance = lenis;

  listeners.forEach((listener) => listener());
}

export function useLenis() {
  return useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
}

export default function LenisProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    setInstance(lenis);

    /*
     * Wiring Lenis -> ScrollTrigger cukup sekali di sini,
     * dipasang ke instance yang sama untuk seluruh halaman.
     */
    lenis.on("scroll", ScrollTrigger.update);

    function raf(time: number) {
      lenis.raf(time);

      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      setInstance(null);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
