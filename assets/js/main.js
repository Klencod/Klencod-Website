const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = '☰';
  }));
}
(async function loadReleaseData(){
  try {
    const response = await fetch('data/releases.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error('Release data unavailable');
    const config = await response.json();
    for (const [key, product] of Object.entries(config.products || {})) {
      document.querySelectorAll(`[data-product-actions="${key}"]`).forEach(group => {
        const download = group.querySelector('[data-download]');
        const repository = group.querySelector('[data-repository]');
        if (download) {
          download.href = product.download;
          download.setAttribute('download', product.fileName || '');
          const versionLabel = download.querySelector('[data-version]');
          if (versionLabel) versionLabel.textContent = product.version;
        }
        if (repository) repository.href = product.repository;
      });
      const section = key === 'ide' ? document.querySelector('.release-grid > div:first-child') : document.querySelector('.release-grid > div:last-child');
      if (section) {
        const version = section.querySelector('[data-version]');
        const build = section.querySelector('[data-build]');
        const channel = section.querySelector('[data-channel]');
        const release = section.querySelector('[data-release]');
        if (version) version.textContent = product.version;
        if (build) build.textContent = product.build;
        if (channel) channel.textContent = product.channel;
        if (release) release.href = product.releasePage;
      }
    }
  } catch (error) {
    // Embedded links and release labels remain available as a fallback.
  }
})();
