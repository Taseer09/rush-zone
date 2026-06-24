import { tournaments } from '../data/mock.js';

export async function getTournaments() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(tournaments), 400);
  });
}

export async function getTournamentById(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const t = tournaments.find(x => x.id === id || String(x.id) === id);
      resolve(t || null);
    }, 200);
  });
}
