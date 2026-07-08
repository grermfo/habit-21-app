import type { Challenge } from "../types/challenge";

const STORAGE_KEY = "challenges";

export function getChallenges(): Challenge[] {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveChallenges(challenges: Challenge[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(challenges));
}