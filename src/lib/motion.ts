"use client";

import { useEffect, useState } from "react";

export const MOTION_EVENT = "nis-motion";
export const MOTION_KEY = "nis-motion";

export function readMotionPreference() {
  if (typeof document === "undefined") return "on";
  return document.documentElement.dataset.motion === "off" ? "off" : "on";
}

export function applyMotionPreference(value: "on" | "off") {
  document.documentElement.dataset.motion = value;
  window.localStorage.setItem(MOTION_KEY, value);
  window.dispatchEvent(new Event(MOTION_EVENT));
}

export function frameOffset() {
  const header = document.querySelector<HTMLElement>(".site-frame__top");
  if (header) {
    const height = header.getBoundingClientRect().height;
    if (height > 0) return height;
  }
  const raw = getComputedStyle(document.documentElement).getPropertyValue("--frame-top");
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) ? parsed : 76;
}

export function tabInset() {
  const raw = getComputedStyle(document.documentElement).getPropertyValue("--tab-inset");
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) ? parsed : 14;
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches || readMotionPreference() === "off");
    update();
    media.addEventListener("change", update);
    window.addEventListener(MOTION_EVENT, update);
    return () => {
      media.removeEventListener("change", update);
      window.removeEventListener(MOTION_EVENT, update);
    };
  }, []);

  return reduced;
}

export function useFinePointer() {
  const [fine, setFine] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    const update = () => setFine(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return fine;
}

export function useScrollExperience() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)",
    );
    const touch = window.matchMedia("(hover: none), (pointer: coarse), (max-width: 1023px)");
    const update = () => setEnabled(media.matches && !touch.matches && readMotionPreference() !== "off");
    update();
    media.addEventListener("change", update);
    touch.addEventListener("change", update);
    window.addEventListener(MOTION_EVENT, update);
    return () => {
      media.removeEventListener("change", update);
      touch.removeEventListener("change", update);
      window.removeEventListener(MOTION_EVENT, update);
    };
  }, []);

  return enabled;
}

export async function loadGsap() {
  const gsapMod = await import("gsap");
  const triggerMod = await import("gsap/ScrollTrigger");
  const easeMod = await import("gsap/CustomEase");
  const gsap = gsapMod.default;
  const ScrollTrigger = triggerMod.ScrollTrigger;
  const CustomEase = easeMod.CustomEase;
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  if (!CustomEase.get("nis")) {
    CustomEase.create("nis", "0.22, 1, 0.36, 1");
  }
  return { gsap, ScrollTrigger };
}
