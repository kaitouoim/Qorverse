// System Monitor: clock, uptime, basic system info
export class SystemMonitor {
  constructor(startTime = Date.now()) {
    this.startTime = startTime;
    this.clockInterval = null;
    this.sessionInterval = null;
  }

  start() {
    // System clock
    this.clockInterval = setInterval(() => {
      const now = new Date();
      const timeEl = document.getElementById('current-time');
      const dateEl = document.getElementById('current-date');
      if (timeEl) timeEl.textContent = now.toLocaleTimeString();
      if (dateEl) dateEl.textContent = now.toLocaleDateString();
    }, 1000);

    // Session time
    this.sessionInterval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
      const hours = Math.floor(elapsed / 3600);
      const minutes = Math.floor((elapsed % 3600) / 60);
      const seconds = elapsed % 60;
      const el = document.getElementById('session-time');
      if (el) {
        el.textContent = `${hours}:${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}`;
      }
    }, 1000);

    // Initialize basic system info
    this.updateBasicSystemInfo();
  }

  updateBasicSystemInfo() {
    // Browser info
    const browserEl = document.getElementById('browser-info');
    if (browserEl) {
      const browserName = navigator.userAgentData?.brands?.[0]?.brand || 'Unknown';
      const browserVersion = navigator.userAgentData?.brands?.[0]?.version || '';
      browserEl.textContent = `${browserName} ${browserVersion}`;
    }

    // Screen info
    const screenEl = document.getElementById('screen-info');
    if (screenEl) {
      screenEl.textContent = `${screen.width}x${screen.height}`;
    }

    // Platform info
    const platformEl = document.getElementById('platform');
    if (platformEl) {
      platformEl.textContent = navigator.platform;
    }

    // CPU cores
    const coresEl = document.getElementById('cpu-cores');
    if (coresEl) {
      coresEl.textContent = navigator.hardwareConcurrency || 'Unknown';
    }

    // User agent (truncated)
    const uaEl = document.getElementById('user-agent');
    if (uaEl) {
      uaEl.textContent = navigator.userAgent.substring(0, 100) + '...';
    }

    // Language and timezone
    const langEl = document.getElementById('language');
    const tzEl = document.getElementById('timezone');
    if (langEl) langEl.textContent = navigator.language;
    if (tzEl) tzEl.textContent = Intl.DateTimeFormat().resolvedOptions().timeZone;
  }

  stop() {
    clearInterval(this.clockInterval);
    clearInterval(this.sessionInterval);
  }
}
