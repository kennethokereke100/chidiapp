"use client";
import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    const root = document.documentElement;
    const selector = ".hero-bottom > *, .section .label, .section .big, .steps .step, .portfolio .design, .portfolio .more, .price-tabs, .price-num, .price-copy > h3, .price-copy > .deposit, .price-list > li, .price-copy > .btn, .price-copy > .fine, .questions > details, .contact .lead, .form-grid > *, .footer";
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.dataset.reveal = "shown";
        observer.unobserve(el);
      }
    }, { rootMargin: "0px 0px -5% 0px", threshold: 0 });
    function register() {
      document.querySelectorAll<HTMLElement>(selector).forEach(el => {
        if (el.hasAttribute("data-reveal") || el.closest("[hidden]")) return;
        const r = el.getBoundingClientRect();
        if ((r.top < window.innerHeight && r.bottom > 0) || r.bottom <= 0) { el.dataset.reveal = "instant"; return; }
        const siblings = Array.from(el.parentElement?.children ?? []);
        const delay = el.matches(".step,.design,.price-list > li,.questions > details,.form-grid > *") ? Math.min(siblings.indexOf(el) % 3 * 95,190) : 0;
        el.style.setProperty("--reveal-delay", delay + "ms");
        el.dataset.reveal = "pending";
        observer.observe(el);
      });
    }
    register();
    root.classList.add("motion-ready");
    const changes = new MutationObserver(records => {
      for (const record of records) for (const node of record.removedNodes) {
        if (node instanceof Element) { observer.unobserve(node); node.querySelectorAll("[data-reveal]").forEach(el => observer.unobserve(el)); }
      }
      register();
    });
    for (const id of ["grid","price-list"]) {
      const target = document.getElementById(id);
      if (target) changes.observe(target, { childList: true });
    }
    const focus = (event: FocusEvent) => {
      const el = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-reveal="pending"]') : null;
      if (el) { el.dataset.reveal = "instant"; observer.unobserve(el); }
    };
    const cleanup = () => {
      observer.disconnect(); changes.disconnect(); root.classList.remove("motion-ready");
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach(el => {delete el.dataset.reveal; el.style.removeProperty("--reveal-delay");});
    };
    const disable = (event: MediaQueryListEvent) => { if (event.matches) cleanup(); };
    document.addEventListener("focusin",focus); motion.addEventListener("change",disable);
    return () => { cleanup(); document.removeEventListener("focusin",focus); motion.removeEventListener("change",disable); };
  }, []);
  return null;
}
