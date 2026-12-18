"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The sticky "jump to" bar on the Features page. Marks the section you are reading
 * (aria-current) and keeps that link in view when the bar scrolls sideways on a phone.
 */
export default function FeatureNav({ items }: { items: { id: string; nav: string }[] }) {
  const [active, setActive] = useState<string | null>(null);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => !!el);
    let raf = 0;
    const update = () => {
      raf = 0;
      // The last section whose top has passed the sticky bars is the one being read.
      const line = (list.current?.getBoundingClientRect().bottom ?? 120) + 24;
      let current: string | null = null;
      for (const s of sections) if (s.getBoundingClientRect().top <= line) current = s.id;
      const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (end && sections.length) {
        const lastTop = sections[sections.length - 1].getBoundingClientRect().top;
        if (lastTop < window.innerHeight) current = sections[sections.length - 1].id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [items]);

  // Keep the current link visible in the sideways-scrolling bar, without moving the page.
  useEffect(() => {
    const ul = list.current;
    const a = ul?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!ul || !a) return;
    const left = a.offsetLeft - ul.offsetLeft;
    if (left < ul.scrollLeft || left + a.offsetWidth > ul.scrollLeft + ul.clientWidth) {
      ul.scrollTo({ left: Math.max(0, left - 24), behavior: "smooth" });
    }
  }, [active]);

  return (
    <nav className="fx-jump" aria-label="Features on this page">
      <div className="wrap">
        <ul ref={list}>
          {items.map((a) => (
            <li key={a.id}>
              <a href={`#${a.id}`} aria-current={active === a.id ? "location" : undefined}>
                {a.nav}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
