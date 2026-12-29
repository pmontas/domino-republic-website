/**
 * Dominó Republic — Interactive Player Rankings, Bilingual (EN/ES) & UI Controls
 *
 * LIVE BACKEND INTEGRATION:
 * Replace RANKINGS_API_URL with your iOS/Android backend endpoint (e.g. Firebase Functions,
 * Supabase REST, PlayFab, or custom JSON API) returning the schema in ./data/rankings.json.
 */
const RANKINGS_API_URL = './data/rankings.json';

// Fallback dataset so the site works seamlessly even when opened locally via file://
const FALLBACK_DATA = {
  season: 'Season 12 — Caribbean Cup',
  updatedAt: '2026-12-28T22:00:00Z',
  totalRankedPlayers: 48290,
  players: [
    { id: 'p-001', username: 'ElCapicuaRD', tag: '#8091', country: 'DO', countryName: 'Dominican Republic', flag: '🇩🇴', platform: 'ios', mode: 'rd', rating: 2485, monthlyRating: 1140, weeklyRating: 395, wins: 1482, losses: 318, capicuas: 214, trancas: 97, streak: 11, bestStreak: 24, tier: 'Grandmaster', favoriteTile: 'Gold & Obsidian', recentForm: ['W', 'W', 'W', 'W', 'W'] },
    { id: 'p-002', username: 'BoricuaDoble6', tag: '#7874', country: 'PR', countryName: 'Puerto Rico', flag: '🇵🇷', platform: 'android', mode: 'pr', rating: 2430, monthlyRating: 1095, weeklyRating: 410, wins: 1356, losses: 344, capicuas: 188, trancas: 112, streak: 7, bestStreak: 19, tier: 'Grandmaster', favoriteTile: 'Royal Cobalt', recentForm: ['W', 'W', 'L', 'W', 'W'] },
    { id: 'p-003', username: 'LaReinaDelDomino', tag: '#3052', country: 'US', countryName: 'United States', flag: '🇺🇸', platform: 'ios', mode: 'latino', rating: 2392, monthlyRating: 1185, weeklyRating: 370, wins: 1290, losses: 362, capicuas: 176, trancas: 84, streak: 5, bestStreak: 18, tier: 'Grandmaster', favoriteTile: 'Caribbean Purple', recentForm: ['W', 'L', 'W', 'W', 'W'] },
    { id: 'p-004', username: 'NestorCibao', tag: '#8290', country: 'DO', countryName: 'Dominican Republic', flag: '🇩🇴', platform: 'android', mode: 'rd', rating: 2348, monthlyRating: 980, weeklyRating: 325, wins: 1178, losses: 359, capicuas: 161, trancas: 91, streak: 4, bestStreak: 16, tier: 'Grandmaster', favoriteTile: 'Classic Ivory', recentForm: ['W', 'W', 'W', 'L', 'W'] },
    { id: 'p-005', username: 'RohannaMix', tag: '#2129', country: 'US', countryName: 'United States', flag: '🇺🇸', platform: 'ios', mode: 'individual', rating: 2310, monthlyRating: 1060, weeklyRating: 430, wins: 1044, losses: 310, capicuas: 143, trancas: 73, streak: 9, bestStreak: 21, tier: 'Maestro', favoriteTile: 'Gold & Obsidian', recentForm: ['W', 'W', 'W', 'W', 'W'] },
    { id: 'p-006', username: 'TrancaMasterPR', tag: '#9391', country: 'PR', countryName: 'Puerto Rico', flag: '🇵🇷', platform: 'ios', mode: 'pr', rating: 2274, monthlyRating: 940, weeklyRating: 290, wins: 998, losses: 342, capicuas: 119, trancas: 136, streak: 2, bestStreak: 14, tier: 'Maestro', favoriteTile: 'Royal Cobalt', recentForm: ['L', 'W', 'L', 'W', 'W'] },
    { id: 'p-007', username: 'CaribeKingVE', tag: '#5841', country: 'VE', countryName: 'Venezuela', flag: '🇻🇪', platform: 'android', mode: 'latino', rating: 2245, monthlyRating: 1015, weeklyRating: 355, wins: 965, losses: 338, capicuas: 128, trancas: 82, streak: 6, bestStreak: 15, tier: 'Maestro', favoriteTile: 'Classic Ivory', recentForm: ['W', 'W', 'W', 'W', 'L'] },
    { id: 'p-008', username: 'RafaelSantoD', tag: '#8095', country: 'DO', countryName: 'Dominican Republic', flag: '🇩🇴', platform: 'android', mode: 'rd', rating: 2212, monthlyRating: 890, weeklyRating: 310, wins: 912, losses: 348, capicuas: 134, trancas: 79, streak: 3, bestStreak: 13, tier: 'Maestro', favoriteTile: 'Gold & Obsidian', recentForm: ['L', 'W', 'W', 'W', 'L'] },
    { id: 'p-009', username: 'Cartagena28', tag: '#5710', country: 'CO', countryName: 'Colombia', flag: '🇨🇴', platform: 'android', mode: 'latino', rating: 2180, monthlyRating: 925, weeklyRating: 275, wins: 874, losses: 351, capicuas: 105, trancas: 64, streak: 1, bestStreak: 12, tier: 'Maestro', favoriteTile: 'Caribbean Purple', recentForm: ['W', 'L', 'W', 'L', 'W'] },
    { id: 'p-010', username: 'HenryBronx', tag: '#7182', country: 'US', countryName: 'United States', flag: '🇺🇸', platform: 'ios', mode: 'rd', rating: 2149, monthlyRating: 870, weeklyRating: 340, wins: 842, losses: 345, capicuas: 112, trancas: 70, streak: 4, bestStreak: 14, tier: 'Campeón', favoriteTile: 'Classic Ivory', recentForm: ['W', 'W', 'W', 'W', 'L'] },
    { id: 'p-011', username: 'HavanaSlam', tag: '#5307', country: 'CU', countryName: 'Cuba', flag: '🇨🇺', platform: 'android', mode: 'individual', rating: 2116, monthlyRating: 965, weeklyRating: 385, wins: 798, losses: 312, capicuas: 96, trancas: 58, streak: 8, bestStreak: 17, tier: 'Campeón', favoriteTile: 'Royal Cobalt', recentForm: ['W', 'W', 'W', 'W', 'W'] },
    { id: 'p-012', username: 'MadridFichas', tag: '#3491', country: 'ES', countryName: 'Spain', flag: '🇪🇸', platform: 'ios', mode: 'latino', rating: 2084, monthlyRating: 830, weeklyRating: 260, wins: 760, losses: 329, capicuas: 89, trancas: 62, streak: 2, bestStreak: 11, tier: 'Campeón', favoriteTile: 'Classic Ivory', recentForm: ['L', 'W', 'W', 'L', 'W'] },
    { id: 'p-013', username: 'PuntaCanaPro', tag: '#8493', country: 'DO', countryName: 'Dominican Republic', flag: '🇩🇴', platform: 'ios', mode: 'rd', rating: 2048, monthlyRating: 810, weeklyRating: 295, wins: 731, losses: 340, capicuas: 94, trancas: 55, streak: 3, bestStreak: 10, tier: 'Campeón', favoriteTile: 'Gold & Obsidian', recentForm: ['W', 'L', 'W', 'W', 'W'] },
    { id: 'p-014', username: 'SanJuanSlick', tag: '#7879', country: 'PR', countryName: 'Puerto Rico', flag: '🇵🇷', platform: 'android', mode: 'pr', rating: 2015, monthlyRating: 790, weeklyRating: 245, wins: 689, losses: 331, capicuas: 81, trancas: 74, streak: 1, bestStreak: 9, tier: 'Campeón', favoriteTile: 'Royal Cobalt', recentForm: ['L', 'L', 'W', 'W', 'W'] },
    { id: 'p-015', username: 'CDMXDomino', tag: '#5255', country: 'MX', countryName: 'Mexico', flag: '🇲🇽', platform: 'android', mode: 'individual', rating: 1978, monthlyRating: 755, weeklyRating: 280, wins: 642, losses: 318, capicuas: 77, trancas: 49, streak: 5, bestStreak: 12, tier: 'Veterano', favoriteTile: 'Caribbean Purple', recentForm: ['W', 'W', 'W', 'W', 'W'] },
    { id: 'p-016', username: 'PanamaMesa', tag: '#5072', country: 'PA', countryName: 'Panama', flag: '🇵🇦', platform: 'ios', mode: 'latino', rating: 1942, monthlyRating: 720, weeklyRating: 230, wins: 605, losses: 310, capicuas: 68, trancas: 44, streak: 2, bestStreak: 9, tier: 'Veterano', favoriteTile: 'Classic Ivory', recentForm: ['W', 'L', 'L', 'W', 'W'] }
  ]
};

const MODE_LABELS = {
  rd: '🇩🇴 Rep. Dominicana',
  pr: '🇵🇷 Puerto Rico',
  latino: '🌎 Latino',
  individual: '⚡ Individual'
};

const TRANSLATIONS = {
  en: {
    'nav.rankings': 'Rankings',
    'nav.modes': 'Game Modes',
    'nav.features': 'Features',
    'nav.gallery': 'Gallery',
    'nav.download': 'Download',
    'nav.cta': 'Play Free',
    'hero.badge': 'Free on iOS & Android · Cross-Platform Multiplayer',
    'hero.title': 'Slam the Table.<br />Rule the <span class="text-gradient">Dominoes</span> World.',
    'hero.subtitle': 'Play authentic Dominican, Puerto Rican, and Latino dominoes with friends anywhere in the world—anytime. Customize your tiles, join private tables, and climb the official global rankings.',
    'hero.rankingsCta': 'View Rankings →',
    'hero.stat1': 'Ranked Players',
    'hero.stat2': 'Regional Modes',
    'hero.stat3': 'Cross-Play',
    'hero.topPlayerLabel': '#1 Global Leader',
    'store.iosSmall': 'Download on the',
    'store.androidSmall': 'Get it on',
    'rankings.kicker': 'Official Leaderboard',
    'rankings.title': 'Global Player Rankings',
    'rankings.desc': 'Track the top Dominó Republic players across iOS and Android. Filter by regional ruleset, timeframe, or search for your friends.',
    'rankings.synced': 'Last synced:',
    'rankings.searchPlaceholder': 'Search player or #tag...',
    'rankings.allTime': 'All-Time',
    'rankings.monthly': 'This Month',
    'rankings.weekly': 'This Week',
    'rankings.allPlatforms': 'iOS & Android',
    'rankings.clickHint': 'Click any player to inspect their full stats, capicúas, and recent match form.',
    'modes.all': 'All Modes',
    'modes.individual': 'Solo / Individual',
    'table.rank': 'Rank',
    'table.player': 'Player',
    'table.mode': 'Specialty',
    'table.platform': 'Platform',
    'table.wins': 'Wins',
    'table.winRate': 'Win Rate',
    'table.streak': 'Streak',
    'table.rating': 'Rating',
    'modesSection.kicker': 'Four Authentic Ways to Play',
    'modesSection.title': 'Choose Your Rules. Own the Table.',
    'modesSection.desc': 'Every region plays dominoes with its own pride and strategy. Dominó Republic brings all four signature rulesets into one smooth cross-platform app.',
    'modesSection.rd': 'Classic Dominican 2v2 tabletop energy. Fast turns, strategic passes, bonus points, and thrilling capicúa finishes.',
    'modesSection.pr': 'Authentic Boricua ruleset with tactical blocking, partner synergy, and high-stakes trancas down to the last pip.',
    'modesSection.latino': 'The beloved pan-Latin format uniting players from Miami to Bogotá, Caracas, Mexico City, and Madrid.',
    'modesSection.soloTitle': 'Individual Mode',
    'modesSection.solo': 'Every player for themselves. Pure individual calculation with no partner to bail you out—win on your own reads.',
    'features.kicker': 'Built for Real Dominoes Fans',
    'features.title': 'Everything You Need at the Table',
    'features.f1Title': 'Live Voice & Table Chat',
    'features.f1Desc': 'Talk trash, celebrate a capicúa, and laugh with friends in real time using built-in voice and text chat.',
    'features.f2Title': 'Custom Tiles & Backgrounds',
    'features.f2Desc': 'Unlock classic ivory, black-and-gold, royal blue, and vibrant purple domino sets plus custom table wallpapers.',
    'features.f3Title': 'Private & Public Rooms',
    'features.f3Desc': 'Jump into instant matchmaking, host a public room, or create a private password-protected table for family night.',
    'features.f4Title': 'iOS & Android Cross-Play',
    'features.f4Desc': 'No device barriers—invite friends on iPhone, iPad, or any Android phone to sit at the exact same table.',
    'gallery.kicker': 'Inside the App',
    'gallery.title': 'See Dominó Republic in Action',
    'gallery.desc': 'Click any screenshot to inspect the in-game table, custom tile shop, game modes, and multiplayer lobby.',
    'gallery.c1Title': 'Play With Your Friends',
    'gallery.c1Sub': '4-player tables with voice & chat',
    'gallery.c2Title': 'Choose Your Domino Style',
    'gallery.c2Sub': 'Classic, gold, cobalt, purple & more',
    'gallery.c3Title': 'Pick Your Game Mode',
    'gallery.c3Sub': 'RD, Puerto Rico, Latino & Solo',
    'gallery.c4Title': 'Challenge Anyone Worldwide',
    'gallery.c4Sub': 'Matchmaking, public & private rooms',
    'cta.kicker': 'Free Download',
    'cta.title': 'Ready to Claim the #1 Spot?',
    'cta.desc': 'Download Dominó Republic for free on iOS or Android, invite your crew, and start climbing the leaderboard tonight.',
    'footer.tagline': 'Bringing friends and family together over classic Caribbean dominoes on iOS and Android.',
    'footer.game': 'Game',
    'footer.download': 'Download',
    'footer.legal': 'Support & Legal',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'footer.support': 'Contact Support',
    'footer.rights': 'All rights reserved.'
  },
  es: {
    'nav.rankings': 'Ranking',
    'nav.modes': 'Modos de Juego',
    'nav.features': 'Funciones',
    'nav.gallery': 'Galería',
    'nav.download': 'Descargar',
    'nav.cta': 'Jugar Gratis',
    'hero.badge': 'Gratis en iOS y Android · Multijugador Multiplataforma',
    'hero.title': 'Tira la Ficha.<br />Domina el <span class="text-gradient">Dominó</span> Mundial.',
    'hero.subtitle': 'Juega auténtico dominó Dominicano, Puertorriqueño y Latino con tus amigos en cualquier lugar del mundo. Personaliza tus fichas, crea salas privadas y sube en el ranking global.',
    'hero.rankingsCta': 'Ver Ranking →',
    'hero.stat1': 'Jugadores en Ranking',
    'hero.stat2': 'Modos Regionales',
    'hero.stat3': 'Juego Cruzado',
    'hero.topPlayerLabel': 'Líder Global #1',
    'store.iosSmall': 'Descárgalo en el',
    'store.androidSmall': 'Disponible en',
    'rankings.kicker': 'Tabla Oficial',
    'rankings.title': 'Ranking Global de Jugadores',
    'rankings.desc': 'Sigue a los mejores jugadores de Dominó Republic en iOS y Android. Filtra por modo regional, temporada o busca a tus amigos.',
    'rankings.synced': 'Última actualización:',
    'rankings.searchPlaceholder': 'Buscar jugador o #tag...',
    'rankings.allTime': 'Histórico',
    'rankings.monthly': 'Este Mes',
    'rankings.weekly': 'Esta Semana',
    'rankings.allPlatforms': 'iOS y Android',
    'rankings.clickHint': 'Haz clic en cualquier jugador para ver sus estadísticas, capicúas y racha reciente.',
    'modes.all': 'Todos los Modos',
    'modes.individual': 'Juego Individual',
    'table.rank': 'Pos.',
    'table.player': 'Jugador',
    'table.mode': 'Especialidad',
    'table.platform': 'Plataforma',
    'table.wins': 'Victorias',
    'table.winRate': '% Vic.',
    'table.streak': 'Racha',
    'table.rating': 'Puntos',
    'modesSection.kicker': 'Cuatro Formas Auténticas de Jugar',
    'modesSection.title': 'Elige Tus Reglas. Domina la Mesa.',
    'modesSection.desc': 'Cada región juega el dominó con su propio estilo y estrategia. Dominó Republic reúne los cuatro modos favoritos en una sola app.',
    'modesSection.rd': 'Auténtica energía dominicana 2v2. Jugadas rápidas, pases estratégicos, bonos y emocionantes cierres con capicúa.',
    'modesSection.pr': 'Reglas boricuas auténticas con bloqueos tácticos, química de pareja y trancas de alto voltaje.',
    'modesSection.latino': 'El clásico formato pan-latino que une mesas desde Miami hasta Bogotá, Caracas, Ciudad de México y Madrid.',
    'modesSection.soloTitle': 'Juego Individual',
    'modesSection.solo': 'Cada jugador por su cuenta. Puro cálculo individual sin pareja que te salve—gana con tu propia lectura.',
    'features.kicker': 'Hecho para Amantes del Dominó',
    'features.title': 'Todo lo que Necesitas en la Mesa',
    'features.f1Title': 'Voz en Vivo y Chat de Mesa',
    'features.f1Desc': 'Celebra una capicúa, bromea y disfruta con tus amigos en tiempo real usando voz y chat integrados.',
    'features.f2Title': 'Fichas y Fondos Personalizados',
    'features.f2Desc': 'Desbloquea fichas marfil, negro y oro, azul real y morado, además de fondos exclusivos para tu mesa.',
    'features.f3Title': 'Salas Públicas y Privadas',
    'features.f3Desc': 'Entra a matchmaking al instante, abre una sala pública o crea una mesa privada con código para tu grupo.',
    'features.f4Title': 'Juego Cruzado iOS y Android',
    'features.f4Desc': 'Sin barreras de dispositivo—invita a amigos en iPhone, iPad o Android a sentarse en la misma mesa.',
    'gallery.kicker': 'Dentro de la App',
    'gallery.title': 'Mira Dominó Republic en Acción',
    'gallery.desc': 'Haz clic en cualquier captura para ver la mesa en vivo, la tienda de fichas, los modos y el lobby multijugador.',
    'gallery.c1Title': 'Juega con Tus Amigos',
    'gallery.c1Sub': 'Mesas de 4 jugadores con voz y chat',
    'gallery.c2Title': 'Elige el Color de Tus Fichas',
    'gallery.c2Sub': 'Clásico, oro, azul, morado y más',
    'gallery.c3Title': 'Elige Tu Modo de Juego',
    'gallery.c3Sub': 'RD, Puerto Rico, Latino e Individual',
    'gallery.c4Title': 'Reta a Quien Quieras',
    'gallery.c4Sub': 'Matchmaking, salas públicas y privadas',
    'cta.kicker': 'Descarga Gratis',
    'cta.title': '¿Listo para Tomar el Puesto #1?',
    'cta.desc': 'Descarga Dominó Republic gratis en iOS o Android, invita a tu coro y empieza a escalar el ranking hoy mismo.',
    'footer.tagline': 'Uniendo amigos y familia alrededor del clásico dominó caribeño en iOS y Android.',
    'footer.game': 'Juego',
    'footer.download': 'Descargar',
    'footer.legal': 'Soporte y Legal',
    'footer.privacy': 'Política de Privacidad',
    'footer.terms': 'Términos de Servicio',
    'footer.support': 'Contactar Soporte',
    'footer.rights': 'Todos los derechos reservados.'
  }
};

const state = {
  lang: 'en',
  mode: 'all',
  timeframe: 'all',
  platform: 'all',
  search: '',
  sortBy: 'rating',
  sortDir: 'desc',
  data: FALLBACK_DATA
};

function getInitials(name) {
  return name.replace(/[^a-zA-Z0-9]/g, '').slice(0, 2).toUpperCase() || 'DR';
}

function getWinRate(player) {
  const total = player.wins + player.losses;
  if (!total) return 0;
  return (player.wins / total) * 100;
}

function getScoreByTimeframe(player) {
  if (state.timeframe === 'monthly') return player.monthlyRating;
  if (state.timeframe === 'weekly') return player.weeklyRating;
  return player.rating;
}

function formatNumber(n) {
  return new Intl.NumberFormat(state.lang === 'es' ? 'es-ES' : 'en-US').format(n);
}

function getFilteredPlayers() {
  const query = state.search.trim().toLowerCase();

  const filtered = state.data.players.filter((p) => {
    if (state.mode !== 'all' && p.mode !== state.mode) return false;
    if (state.platform !== 'all' && p.platform !== state.platform) return false;
    if (query) {
      const hay = `${p.username} ${p.tag} ${p.countryName} ${p.country} ${p.tier}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  filtered.sort((a, b) => {
    let valA, valB;
    switch (state.sortBy) {
      case 'wins':
        valA = a.wins;
        valB = b.wins;
        break;
      case 'winRate':
        valA = getWinRate(a);
        valB = getWinRate(b);
        break;
      case 'streak':
        valA = a.streak;
        valB = b.streak;
        break;
      case 'rating':
      default:
        valA = getScoreByTimeframe(a);
        valB = getScoreByTimeframe(b);
        break;
    }
    return state.sortDir === 'desc' ? valB - valA : valA - valB;
  });

  return filtered;
}

function renderPodium(players) {
  const podiumGrid = document.getElementById('podiumGrid');
  if (!podiumGrid) return;

  const top3 = players.slice(0, 3);
  if (top3.length === 0) {
    podiumGrid.innerHTML = '';
    return;
  }

  const medals = ['👑 #1', '🥈 #2', '🥉 #3'];
  const ptsLabel = state.lang === 'es' ? 'Puntos' : 'Rating';
  const winsLabel = state.lang === 'es' ? 'Victorias' : 'Wins';
  const wrLabel = state.lang === 'es' ? '% Vic.' : 'Win Rate';

  podiumGrid.innerHTML = top3
    .map((p, i) => {
      const rank = i + 1;
      const score = getScoreByTimeframe(p);
      const wr = getWinRate(p).toFixed(1);
      return `
        <article class="podium-card rank-${rank}" data-player-id="${p.id}" tabindex="0" role="button" aria-label="View ${p.username} profile">
          <div class="podium-top">
            <span class="podium-medal">${medals[i]}</span>
            <span class="tier-chip tier-${p.tier}">${p.tier}</span>
          </div>
          <div class="podium-player">
            <div class="avatar-circle">${getInitials(p.username)}</div>
            <div>
              <div class="podium-name">${p.flag} ${p.username}</div>
              <div class="podium-meta">${p.tag} · ${MODE_LABELS[p.mode]} · ${p.platform === 'ios' ? 'iOS' : 'Android'}</div>
            </div>
          </div>
          <div class="podium-stats">
            <div class="podium-stat podium-stat-rating">
              <small>${ptsLabel}</small>
              <strong>${formatNumber(score)}</strong>
            </div>
            <div class="podium-stat">
              <small>${winsLabel}</small>
              <strong>${formatNumber(p.wins)}</strong>
            </div>
            <div class="podium-stat">
              <small>${wrLabel}</small>
              <strong>${wr}%</strong>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderTable(players) {
  const tbody = document.getElementById('rankingsBody');
  const resultsCount = document.getElementById('resultsCount');
  if (!tbody) return;

  if (players.length === 0) {
    const emptyMsg = state.lang === 'es'
      ? 'No se encontraron jugadores con esos filtros.'
      : 'No players matched your current filters.';
    tbody.innerHTML = `<tr><td colspan="8" class="empty-state">${emptyMsg}</td></tr>`;
    if (resultsCount) resultsCount.textContent = state.lang === 'es' ? '0 jugadores' : '0 players';
    return;
  }

  tbody.innerHTML = players
    .map((p, idx) => {
      const rank = idx + 1;
      const topClass = rank <= 3 ? `top-${rank}` : '';
      const wr = getWinRate(p).toFixed(1);
      const score = getScoreByTimeframe(p);
      return `
        <tr data-player-id="${p.id}">
          <td><span class="rank-badge ${topClass}">#${rank}</span></td>
          <td>
            <div class="player-cell">
              <div class="avatar-sm">${getInitials(p.username)}</div>
              <div>
                <div class="player-name">
                  <span>${p.flag}</span>
                  <span>${p.username}</span>
                  <span class="tier-chip tier-${p.tier}">${p.tier}</span>
                </div>
                <div class="player-tag">${p.tag} · ${p.countryName}</div>
              </div>
            </div>
          </td>
          <td>${MODE_LABELS[p.mode]}</td>
          <td>
            <span class="platform-pill ${p.platform}">
              ${p.platform === 'ios' ? ' iOS' : '🤖 Android'}
            </span>
          </td>
          <td class="mono-num">${formatNumber(p.wins)}</td>
          <td class="mono-num">${wr}%</td>
          <td><span class="streak-pill">🔥 ${p.streak}</span></td>
          <td class="rating-cell">${formatNumber(score)}</td>
        </tr>
      `;
    })
    .join('');

  if (resultsCount) {
    resultsCount.textContent = state.lang === 'es'
      ? `Mostrando ${players.length} jugadores`
      : `Showing ${players.length} players`;
  }
}

function renderLeaderboard() {
  const players = getFilteredPlayers();
  renderPodium(players);
  renderTable(players);

  // Update Hero Top Player badge based on global #1
  const globalTop = [...state.data.players].sort((a, b) => b.rating - a.rating)[0];
  const heroTop = document.getElementById('heroTopPlayer');
  if (globalTop && heroTop) {
    heroTop.textContent = `${globalTop.flag} ${globalTop.username} · ${formatNumber(globalTop.rating)} PTS`;
  }
}

function openPlayerModal(playerId) {
  const player = state.data.players.find((p) => p.id === playerId);
  if (!player) return;

  const modal = document.getElementById('playerModal');
  const body = document.getElementById('playerModalBody');
  const wr = getWinRate(player).toFixed(1);
  const isEs = state.lang === 'es';

  body.innerHTML = `
    <div class="pm-header">
      <div class="avatar-circle">${getInitials(player.username)}</div>
      <div>
        <h3 id="modalPlayerName" style="margin:0;font-family:var(--font-display);font-size:1.35rem;">
          ${player.flag} ${player.username} <span class="player-tag">${player.tag}</span>
        </h3>
        <div style="margin-top:6px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <span class="tier-chip tier-${player.tier}">${player.tier}</span>
          <span class="platform-pill ${player.platform}">${player.platform === 'ios' ? ' iOS' : '🤖 Android'}</span>
          <span style="font-size:0.82rem;color:var(--text-muted);">${MODE_LABELS[player.mode]}</span>
        </div>
      </div>
    </div>

    <div class="pm-grid">
      <div class="pm-stat">
        <small>${isEs ? 'Puntos Globales' : 'Global Rating'}</small>
        <strong style="color:var(--gold);">${formatNumber(player.rating)}</strong>
      </div>
      <div class="pm-stat">
        <small>${isEs ? 'Victorias / Derrotas' : 'Wins / Losses'}</small>
        <strong>${formatNumber(player.wins)} / ${formatNumber(player.losses)}</strong>
      </div>
      <div class="pm-stat">
        <small>${isEs ? '% de Victoria' : 'Win Rate'}</small>
        <strong style="color:var(--emerald);">${wr}%</strong>
      </div>
      <div class="pm-stat">
        <small>Capicúas</small>
        <strong>${formatNumber(player.capicuas)}</strong>
      </div>
      <div class="pm-stat">
        <small>Trancas</small>
        <strong>${formatNumber(player.trancas)}</strong>
      </div>
      <div class="pm-stat">
        <small>${isEs ? 'Mejor Racha' : 'Best Streak'}</small>
        <strong>🔥 ${player.bestStreak}</strong>
      </div>
    </div>

    <div class="form-row">
      <div>
        <div style="font-size:0.74rem;text-transform:uppercase;color:var(--text-muted);font-weight:700;">
          ${isEs ? 'Fichas Favoritas' : 'Favorite Domino Set'}
        </div>
        <div style="font-weight:700;font-size:0.94rem;margin-top:2px;">🎲 ${player.favoriteTile}</div>
      </div>
      <div>
        <div style="font-size:0.74rem;text-transform:uppercase;color:var(--text-muted);font-weight:700;text-align:right;margin-bottom:6px;">
          ${isEs ? 'Últimas 5 Partidas' : 'Recent Form'}
        </div>
        <div class="form-pills">
          ${player.recentForm.map((r) => `<span class="form-pill ${r}">${r}</span>`).join('')}
        </div>
      </div>
    </div>
  `;

  modal.hidden = false;
}

function applyTranslations(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  const dict = TRANSLATIONS[lang];

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      // Preserve live-dot inside nav rankings link if present
      const liveDot = el.querySelector('.live-dot');
      if (liveDot) {
        el.innerHTML = '';
        el.appendChild(liveDot);
        el.appendChild(document.createTextNode(' ' + dict[key]));
      } else {
        el.textContent = dict[key];
      }
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key]) el.innerHTML = dict[key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) el.setAttribute('placeholder', dict[key]);
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  renderLeaderboard();
}

function openLegalModal(type) {
  const modal = document.getElementById('legalModal');
  const title = document.getElementById('legalModalTitle');
  const body = document.getElementById('legalModalBody');
  const isEs = state.lang === 'es';

  const content = {
    privacy: {
      title: isEs ? 'Política de Privacidad' : 'Privacy Policy',
      html: isEs
        ? '<p style="color:var(--text-secondary);">Dominó Republic (SLH Apps) respeta tu privacidad. Solo utilizamos tu nombre de jugador, plataforma y estadísticas de partidas para mostrar tu posición en el ranking global y habilitar partidas multijugador.</p><p style="color:var(--text-muted);font-size:0.88rem;">Para solicitudes de eliminación de cuenta o datos, contáctanos vía Instagram @slhapps o el correo oficial de soporte de SLH Apps.</p>'
        : '<p style="color:var(--text-secondary);">Dominó Republic (SLH Apps) respects your privacy. Only your player handle, platform, and match statistics are used to power multiplayer matchmaking and the global leaderboard.</p><p style="color:var(--text-muted);font-size:0.88rem;">For data or account deletion requests, please reach out via Instagram @slhapps or official SLH Apps support.</p>'
    },
    terms: {
      title: isEs ? 'Términos de Servicio' : 'Terms of Service',
      html: isEs
        ? '<p style="color:var(--text-secondary);">Al jugar Dominó Republic aceptas competir de forma justa y respetuosa. El uso de trampas, manipulación de puntos o comportamiento abusivo en el chat puede resultar en la suspensión del ranking global.</p>'
        : '<p style="color:var(--text-secondary);">By playing Dominó Republic you agree to fair play and respectful table conduct. Cheating, rating manipulation, or abusive chat behavior may result in removal from the global rankings.</p>'
    },
    support: {
      title: isEs ? 'Soporte SLH Apps' : 'SLH Apps Support',
      html: isEs
        ? '<p style="color:var(--text-secondary);">¿Tienes preguntas sobre tu cuenta, compras en la app o el ranking de jugadores? Escríbenos en nuestra página oficial de Instagram:</p><p><a href="https://www.instagram.com/slhapps/" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Instagram @slhapps →</a></p>'
        : '<p style="color:var(--text-secondary);">Have questions about your account, in-app purchases, or leaderboard standings? Reach out to SLH Apps on our official Instagram page:</p><p><a href="https://www.instagram.com/slhapps/" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Instagram @slhapps →</a></p>'
    }
  };

  const item = content[type];
  if (!item) return;
  title.textContent = item.title;
  body.innerHTML = item.html;
  modal.hidden = false;
}

async function loadRankingsData() {
  try {
    const res = await fetch(RANKINGS_API_URL, { cache: 'no-store' });
    if (res.ok) {
      const json = await res.json();
      if (json && Array.isArray(json.players)) {
        state.data = json;
      }
    }
  } catch {
    // Gracefully use FALLBACK_DATA when opened directly via file://
  }

  const seasonEl = document.getElementById('seasonName');
  const updatedEl = document.getElementById('lastUpdated');
  const countEl = document.getElementById('heroRankedCount');

  if (seasonEl && state.data.season) seasonEl.textContent = state.data.season;
  if (updatedEl && state.data.updatedAt) {
    const date = new Date(state.data.updatedAt);
    updatedEl.textContent = isNaN(date)
      ? 'Today'
      : date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  }
  if (countEl && state.data.totalRankedPlayers) {
    countEl.textContent = `${(state.data.totalRankedPlayers / 1000).toFixed(1)}K+`;
  }

  renderLeaderboard();
}

function initEvents() {
  // Mode tabs
  document.querySelectorAll('.mode-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.mode-tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      state.mode = tab.dataset.mode;
      renderLeaderboard();
    });
  });

  // Search, timeframe, platform filters
  document.getElementById('playerSearch')?.addEventListener('input', (e) => {
    state.search = e.target.value;
    renderLeaderboard();
  });

  document.getElementById('timeframeFilter')?.addEventListener('change', (e) => {
    state.timeframe = e.target.value;
    renderLeaderboard();
  });

  document.getElementById('platformFilter')?.addEventListener('change', (e) => {
    state.platform = e.target.value;
    renderLeaderboard();
  });

  // Sortable table columns
  document.querySelectorAll('.rankings-table th.sortable').forEach((th) => {
    th.addEventListener('click', () => {
      const col = th.dataset.sort;
      if (state.sortBy === col) {
        state.sortDir = state.sortDir === 'desc' ? 'asc' : 'desc';
      } else {
        state.sortBy = col;
        state.sortDir = 'desc';
      }

      document.querySelectorAll('.rankings-table th.sortable').forEach((h) => {
        h.classList.remove('active-sort', 'asc');
      });
      th.classList.add('active-sort');
      if (state.sortDir === 'asc') th.classList.add('asc');
      renderLeaderboard();
    });
  });

  // Open Player Modal from Podium or Table
  document.getElementById('podiumGrid')?.addEventListener('click', (e) => {
    const card = e.target.closest('[data-player-id]');
    if (card) openPlayerModal(card.dataset.playerId);
  });

  document.getElementById('rankingsBody')?.addEventListener('click', (e) => {
    const row = e.target.closest('tr[data-player-id]');
    if (row) openPlayerModal(row.dataset.playerId);
  });

  // Gallery Lightbox
  const lightbox = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');

  document.querySelectorAll('.gallery-card').forEach((card) => {
    card.addEventListener('click', () => {
      lightboxImg.src = card.dataset.img;
      lightboxCaption.textContent = card.dataset.caption || '';
      lightbox.hidden = false;
    });
  });

  // Legal Modals
  document.querySelectorAll('.footer-modal-link').forEach((btn) => {
    btn.addEventListener('click', () => openLegalModal(btn.dataset.legal));
  });

  // Modal closing
  const closeHandlers = [
    ['playerModal', 'closePlayerModal'],
    ['lightboxModal', 'closeLightbox'],
    ['legalModal', 'closeLegalModal']
  ];

  closeHandlers.forEach(([modalId, btnId]) => {
    const modal = document.getElementById(modalId);
    const btn = document.getElementById(btnId);
    btn?.addEventListener('click', () => (modal.hidden = true));
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) modal.hidden = true;
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeHandlers.forEach(([modalId]) => {
        const m = document.getElementById(modalId);
        if (m) m.hidden = true;
      });
    }
  });

  // Language switcher
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyTranslations(btn.dataset.lang));
  });

  // Mobile Menu
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  menuToggle?.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    mobileDrawer.hidden = expanded;
  });

  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.hidden = true;
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initEvents();
  loadRankingsData();
});
