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
export type LastResult = { w: string; l: string; gain: number; score: string; up?: string; down?: string };
export type Circle = { players: Player[]; posts: Post[]; last: LastResult | null; seq: number };

const KEY = "cueup-sample-circle-v2";
const OLD_KEYS = ["cueup-sample-circle-v1"];
export const HUES = ["#f2a24e", "#f0846c", "#86b7f2", "#b79cf2", "#6fd3b0", "#e7cf72", "#f28ab2"];
export const MAX_PLAYERS = 8;

/**
 * The sample circle starts just after the match in the hero card: you beat Hamza 3–1,
 * he confirmed, and you went from 1200 to 1216 (he went from 1310 to 1294).
 */
function initial(): Circle {
  return {
    seq: 10,
    last: { w: "me", l: "hamza", gain: 16, score: "3–1" },
    players: [
      { id: "hamza", name: "Hamza Ali", rating: 1294, hue: HUES[0] },
      { id: "usman", name: "Usman Tariq", rating: 1255, hue: HUES[1] },
      { id: "me", name: "You", rating: 1216, hue: "#2fcb5e", me: true },
      { id: "bilal", name: "Bilal Ahmed", rating: 1180, hue: HUES[2] },
      { id: "zain", name: "Zain Malik", rating: 1120, hue: HUES[3] },
    ],
    posts: [
      { id: "p0", by: "me", where: "Baize & Chalk, 20m", text: "Good game, Hamza. Confirmed by both.", result: { w: "me", l: "hamza", score: "3–1" }, shabash: 9, liked: false, comments: 2 },
      { id: "p1", by: "bilal", where: "Margalla Cue Zone, 1h", text: "First century in months. 101 clear, and I'm not sorry.", brk: 101, shabash: 24, liked: false, comments: 2 },
      { id: "p2", by: "hamza", where: "Baize & Chalk, 3h", text: "Anyone up for 15 reds tonight? Name a time.", shabash: 11, liked: false, comments: 3 },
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
    OLD_KEYS.forEach((k) => localStorage.removeItem(k));
    const raw = localStorage.getItem(KEY);
    if (!raw) return;
    const saved = JSON.parse(raw) as Circle;
    if (
      Array.isArray(saved.players) &&
      Array.isArray(saved.posts) &&
      saved.players.some((p) => p.me) &&
      (saved.last === null || typeof saved.last?.score === "string")
    ) {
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
  /** Removes a friend and their posts. Returns the new state, so the caller can offer Undo. */
  remove(id: string) {
    const touched = state.last && (state.last.w === id || state.last.l === id);
    const next: Circle = {
      ...state,
      last: touched ? null : state.last,
      players: state.players.filter((p) => p.id !== id || p.me),
      posts: state.posts.filter((p) => p.by !== id && p.result?.w !== id && p.result?.l !== id),
    };
    emit(next);
    return next;
  },
  /** Puts back a saved state (Undo). */
  restore(snapshot: Circle) {
    emit(snapshot);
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
    // The winner posts it. Thanking "You" by name reads oddly, so the default name is left out.
    const loserName = pl.me && /^you$/i.test(pl.name.trim()) ? "" : pl.name.trim().split(/\s+/)[0];
    const post: Post = {
      id: `p${state.seq}`,
      by: w,
      where: "Just now",
      text: loserName ? `Good game, ${loserName}. Confirmed by both.` : "Good game. Confirmed by both.",
      result: { w, l, score },
      shabash: 0,
      liked: false,
      comments: 0,
    };
    const last: LastResult = { w, l, gain, score, up, down };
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
