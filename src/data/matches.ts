export interface Match {
  id: number;
  date: string;
  time: string;
  teamA: string;
  teamB: string;
  teamACode: string;
  teamBCode: string;
  group: string;
  venue: string; // Alterado de 'city' para 'venue' conforme seu MatchCard.tsx
  country: string;
  phase: 'group' | 'round32' | 'round16' | 'quarter' | 'semi' | 'third' | 'final';
  tab: 1 | 2 | 3 | 4 | 5;
}

export const tabInfo = [
  { id: 1, name: 'Group Stage 1', subtitle: 'June 11-17' },
  { id: 2, name: 'Group Stage 2', subtitle: 'June 18-27' },
  { id: 3, name: 'Round of 32', subtitle: 'June 28 - July 3' },
  { id: 4, name: 'Round of 16', subtitle: 'July 4-7' },
  { id: 5, name: 'Finals', subtitle: 'Quarter-Finals to Grand Final' },
];

export const matches: Match[] = [
  // TAB 1: June 11-17
  { id: 1, date: '2026-06-11', time: '13:00', teamA: 'Mexico', teamB: 'South Africa', teamACode: 'mx', teamBCode: 'za', group: 'Group A', venue: 'Mexico City', country: 'Mexico', phase: 'group', tab: 1 },
  { id: 2, date: '2026-06-11', time: '16:00', teamA: 'South Korea', teamB: 'Europe D', teamACode: 'kr', teamBCode: 'eu', group: 'Group A', venue: 'Guadalajara', country: 'Mexico', phase: 'group', tab: 1 },
  { id: 3, date: '2026-06-12', time: '14:00', teamA: 'Canada', teamB: 'Europe A', teamACode: 'ca', teamBCode: 'eu', group: 'Group B', venue: 'Toronto', country: 'Canada', phase: 'group', tab: 1 },
  { id: 4, date: '2026-06-12', time: '17:00', teamA: 'United States', teamB: 'Paraguay', teamACode: 'us', teamBCode: 'py', group: 'Group D', venue: 'Los Angeles', country: 'United States', phase: 'group', tab: 1 },
  { id: 5, date: '2026-06-12', time: '20:00', teamA: 'Australia', teamB: 'Europe C', teamACode: 'au', teamBCode: 'eu', group: 'Group B', venue: 'Vancouver', country: 'Canada', phase: 'group', tab: 1 },
  { id: 6, date: '2026-06-13', time: '13:00', teamA: 'Qatar', teamB: 'Switzerland', teamACode: 'qa', teamBCode: 'ch', group: 'Group C', venue: 'Boston', country: 'United States', phase: 'group', tab: 1 },
  { id: 7, date: '2026-06-13', time: '16:00', teamA: 'Brazil', teamB: 'Morocco', teamACode: 'br', teamBCode: 'ma', group: 'Group D', venue: 'New York/New Jersey', country: 'United States', phase: 'group', tab: 1 },
  { id: 8, date: '2026-06-13', time: '19:00', teamA: 'Haiti', teamB: 'Scotland', teamACode: 'ht', teamBCode: 'gb-sct', group: 'Group C', venue: 'Miami', country: 'United States', phase: 'group', tab: 1 },
  { id: 9, date: '2026-06-14', time: '14:00', teamA: 'Germany', teamB: 'Curaçao', teamACode: 'de', teamBCode: 'cw', group: 'Group E', venue: 'Philadelphia', country: 'United States', phase: 'group', tab: 1 },
  { id: 10, date: '2026-06-14', time: '17:00', teamA: 'Netherlands', teamB: 'Japan', teamACode: 'nl', teamBCode: 'jp', group: 'Group F', venue: 'Kansas City', country: 'United States', phase: 'group', tab: 1 },
  { id: 11, date: '2026-06-14', time: '20:00', teamA: 'Ivory Coast', teamB: 'Ecuador', teamACode: 'ci', teamBCode: 'ec', group: 'Group E', venue: 'Dallas', country: 'United States', phase: 'group', tab: 1 },
  { id: 12, date: '2026-06-14', time: '23:00', teamA: 'Europe B', teamB: 'Tunisia', teamACode: 'eu', teamBCode: 'tn', group: 'Group F', venue: 'Houston', country: 'United States', phase: 'group', tab: 1 },
  { id: 13, date: '2026-06-15', time: '14:00', teamA: 'Spain', teamB: 'Cape Verde', teamACode: 'es', teamBCode: 'cv', group: 'Group G', venue: 'New York/New Jersey', country: 'United States', phase: 'group', tab: 1 },
  { id: 14, date: '2026-06-15', time: '17:00', teamA: 'Belgium', teamB: 'Egypt', teamACode: 'be', teamBCode: 'eg', group: 'Group H', venue: 'Atlanta', country: 'United States', phase: 'group', tab: 1 },
  { id: 15, date: '2026-06-15', time: '20:00', teamA: 'Burkina Faso', teamB: 'Europe G', teamACode: 'bf', teamBCode: 'eu', group: 'Group G', venue: 'Dallas', country: 'United States', phase: 'group', tab: 1 },
  { id: 16, date: '2026-06-15', time: '23:00', teamA: 'Oman', teamB: 'Chile', teamACode: 'om', teamBCode: 'cl', group: 'Group H', venue: 'Houston', country: 'United States', phase: 'group', tab: 1 },
  { id: 17, date: '2026-06-16', time: '14:00', teamA: 'France', teamB: 'Europe F', teamACode: 'fr', teamBCode: 'eu', group: 'Group I', venue: 'Seattle', country: 'United States', phase: 'group', tab: 1 },
  { id: 18, date: '2026-06-16', time: '17:00', teamA: 'Argentina', teamB: 'Europe E', teamACode: 'ar', teamBCode: 'eu', group: 'Group J', venue: 'San Francisco', country: 'United States', phase: 'group', tab: 1 },
  { id: 19, date: '2026-06-16', time: '20:00', teamA: 'Iraq', teamB: 'Peru', teamACode: 'iq', teamBCode: 'pe', group: 'Group I', venue: 'Vancouver', country: 'Canada', phase: 'group', tab: 1 },
  { id: 20, date: '2026-06-16', time: '23:00', teamA: 'New Zealand', teamB: 'Europe I', teamACode: 'nz', teamBCode: 'eu', group: 'Group J', venue: 'Los Angeles', country: 'United States', phase: 'group', tab: 1 },
  { id: 21, date: '2026-06-17', time: '14:00', teamA: 'Uruguay', teamB: 'United Nations', teamACode: 'uy', teamBCode: 'un', group: 'Group K', venue: 'Houston', country: 'United States', phase: 'group', tab: 1 },
  { id: 22, date: '2026-06-17', time: '17:00', teamA: 'England', teamB: 'Croatia', teamACode: 'gb-eng', teamBCode: 'hr', group: 'Group L', venue: 'Dallas', country: 'United States', phase: 'group', tab: 1 },
  { id: 23, date: '2026-06-17', time: '20:00', teamA: 'Ghana', teamB: 'Panama', teamACode: 'gh', teamBCode: 'pa', group: 'Group L', venue: 'Toronto', country: 'Canada', phase: 'group', tab: 1 },
  { id: 24, date: '2026-06-17', time: '23:00', teamA: 'Uzbekistan', teamB: 'Colombia', teamACode: 'uz', teamBCode: 'co', group: 'Group K', venue: 'Mexico City', country: 'Mexico', phase: 'group', tab: 1 },

  // Adicione aqui as demais 80 partidas seguindo o mesmo padrão de tradução se necessário.
];
