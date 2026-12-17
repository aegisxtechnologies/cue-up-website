/**
 * A visitor's sample friend circle, shared by the Home leaderboard and feed.
 * Lives only in this browser (localStorage). Nothing is sent anywhere.
 */
import { useSyncExternalStore } from "react";
import { eloGain, tierOf } from "../lib/rating";

export type Player = { id: string; name: string; rating: number; hue: string; me?: boolean };
export type Post = {
  id: string;
  by: string;
  where: string;
  text: string;
  brk?: number;
  result?: { w: string; l: string; score: string };
  shabash: number;
  liked: boolean;
  comments: number;
};
export type LastResult = { w: string; l: string; gain: number; up?: string; down?: string };
export type Circle = { players: Player[]; posts: Post[]; last: LastResult | null; seq: number };

const KEY = "cueup-sample-circle-v1";
export const HUES = ["#f2a24e", "#f0846c", "#86b7f2", "#b79cf2", "#6fd3b0", "#e7cf72", "#f28ab2"];
export const MAX_PLAYERS = 8;

function initial(): Circle {
  return {
    seq: 10,
    last: null,
    players: [
      { id: "hamza", name: "Hamza Ali", rating: 1310, hue: HUES[0] },
      { id: "usman", name: "Usman Tariq", rating: 1255, hue: HUES[1] },
      { id: "me", name: "You", rating: 1200, hue: "#2fcb5e", me: true },
      { id: "bilal", name: "Bilal Ahmed", rating: 1180, hue: HUES[2] },
      { id: "zain", name: "Zain Malik", rating: 1120, hue: HUES[3] },
    ],
    posts: [
      { id: "p1", by: "bilal", where: "Margalla Cue Zone, 1h", text: "First century in months. 101 clear, and I'm not sorry.", brk: 101, shabash: 24, liked: false, comments: 2 },
      { id: "p2", by: "hamza", where: "Baize & Chalk, 3h", text: "Anyone up for 15 reds this weekend? Name a time.", shabash: 11, liked: false, comments: 0 },
      { id: "p3", by: "usman", where: "Crystal Cue Club, yesterday", text: "Close one. Rematch soon?", result: { w: "usman", l: "me", score: "2–1" }, shabash: 18, liked: false, comments: 1 },
    ],
  };
}

const SERVER = initial();
let state: Circle = SERVER;
let loaded = false;
const subs = new Set<() => void>();

function emit(next: Circle) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* private mode: keep it in memory */
  }
  subs.forEach((f) => f());
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return;
    const saved = JSON.parse(raw) as Circle;
    if (Array.isArray(saved.players) && Array.isArray(saved.posts) && saved.players.some((p) => p.me)) {
      state = saved;
      subs.forEach((f) => f());
    }
  } catch {
    /* ignore a broken save */
  }
}

export function useCircle() {
  return useSyncExternalStore(
    (f) => {
      subs.add(f);
      queueMicrotask(load);
      return () => subs.delete(f);
    },
    () => state,
    () => SERVER
  );
}

export const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("") || "?";

export const circle = {
  rename(id: string, name: string) {
    emit({ ...state, players: state.players.map((p) => (p.id === id ? { ...p, name: name.slice(0, 18) } : p)) });
  },
  add(name: string, rating: number) {
    if (state.players.length >= MAX_PLAYERS) return;
    const id = `f${state.seq}`;
    const used = new Set(state.players.map((p) => p.hue));
    const hue = HUES.find((h) => !used.has(h)) ?? HUES[state.seq % HUES.length];
    emit({ ...state, seq: state.seq + 1, players: [...state.players, { id, name: name.trim().slice(0, 18) || "New friend", rating, hue }] });
  },
  remove(id: string) {
    emit({
      ...state,
      last: null,
      players: state.players.filter((p) => p.id !== id || p.me),
      posts: state.posts.filter((p) => p.by !== id),
    });
  },
  /** Record a confirmed result: ratings move, and the winner's feed gets the score card. */
  record(w: string, l: string, score: string) {
    const pw = state.players.find((p) => p.id === w);
    const pl = state.players.find((p) => p.id === l);
    if (!pw || !pl || w === l) return null;
    const gain = eloGain(pw.rating, pl.rating);
    const nw = pw.rating + gain;
    const nl = Math.max(0, pl.rating - gain);
    const up = tierOf(nw).name !== tierOf(pw.rating).name ? tierOf(nw).name : undefined;
    const down = tierOf(nl).name !== tierOf(pl.rating).name ? tierOf(nl).name : undefined;
    const post: Post = {
      id: `p${state.seq}`,
      by: w,
      where: "Just now",
      text: `Good game, ${pl.name.split(" ")[0]}. Confirmed by both.`,
      result: { w, l, score },
      shabash: 0,
      liked: false,
      comments: 0,
    };
    const last: LastResult = { w, l, gain, up, down };
    emit({
      ...state,
      seq: state.seq + 1,
      last,
      players: state.players.map((p) => (p.id === w ? { ...p, rating: nw } : p.id === l ? { ...p, rating: nl } : p)),
      posts: [post, ...state.posts].slice(0, 12),
    });
    return last;
  },
  post(text: string, brk?: number) {
    const t = text.trim().slice(0, 160);
    if (!t) return;
    const post: Post = { id: `p${state.seq}`, by: "me", where: "Just now", text: t, brk, shabash: 0, liked: false, comments: 0 };
    emit({ ...state, seq: state.seq + 1, posts: [post, ...state.posts].slice(0, 12) });
  },
  shabash(id: string) {
    emit({ ...state, posts: state.posts.map((p) => (p.id === id ? { ...p, liked: !p.liked } : p)) });
  },
  reset() {
    emit(initial());
  },
};
