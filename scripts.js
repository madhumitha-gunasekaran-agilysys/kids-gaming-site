// Kids Gaming Site Scripts
// TODO: student exercise: Add event listeners and DOM manipulation

async function fetchJSON(path) {
  const response = await fetch(path);
  return response.json();
}

async function injectBranding() {
  const branding = await fetchJSON('data/branding.json');
  // Logo
  document.getElementById('site-logo').src = branding.logo?.title || '';
  document.getElementById('site-logo').alt = branding.organizationName || 'Site Logo';
  // Slogan
  document.getElementById('site-slogan').textContent = branding.slogan || '';
  // Contact
  document.getElementById('contact-info').innerHTML = `
    <a href="mailto:${branding.email}">${branding.email}</a><br>
    <a href="tel:${branding.mobile}">${branding.mobile}</a>
  `;
  // Social Media
  const socialLinks = branding.socialMedia || {};
  const nav = document.getElementById('social-links');
  nav.innerHTML = Object.entries(socialLinks).map(([key, url]) =>
    `<a href="${url}" target="_blank" rel="noopener" aria-label="${key}">${key}</a>`
  ).join(' ');
  // Favicon
  if (branding.logo?.favicon) {
    document.getElementById('favicon-link').href = branding.logo.favicon;
  }
}

async function injectTheme() {
  const theme = await fetchJSON('data/theme.json');
  if (theme.colors) {
    Object.entries(theme.colors).forEach(([key, value]) => {
      document.documentElement.style.setProperty(`--${key}`, value);
    });
  }
  if (theme.font) {
    document.documentElement.style.setProperty('--font-main', theme.font);
  }
}

async function injectGames() {
  const gamesData = await fetchJSON('data/games.json');
  document.getElementById('site-title').textContent = gamesData.siteTitle || 'Kids Gaming Site';
  // Games List
  const gamesList = document.getElementById('games-list');
  gamesList.innerHTML = (gamesData.games || []).map(game =>
    `<div class="game-card" tabindex="0" aria-label="${game.title}">
      <h2>${game.title}</h2>
      <p>${game.description}</p>
      <a href="${game.link}" target="_blank" rel="noopener">Play</a>
    </div>`
  ).join('');
  // Countdown
  document.getElementById('countdown').textContent = gamesData.countdown || '';
}

window.addEventListener('DOMContentLoaded', async () => {
  await injectBranding();
  await injectTheme();
  await injectGames();
  // TODO: student exercise: Add countdown timer logic
});
