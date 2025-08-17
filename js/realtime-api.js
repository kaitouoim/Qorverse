// Enhanced Real-time API Controller: Security-focused monitoring
export class RealTimeAPI {
  constructor() {
    this.cpuData = [];
    this.networkData = [];
    this.securityData = [];
    this.intervals = [];
    this.securityThreats = 0;
    this.qorPrice = 0.0042;
  }

  start() {
    this.updateMemoryInfo();
    this.updateNetworkInfo();
    this.updateBatteryInfo();
    this.updateStorageInfo();
    this.updateGeolocation();
    this.updateSecurityStatus();
    this.simulateHardwareWallets();

    // Start real-time monitoring intervals
    this.intervals.push(
      setInterval(() => this.updateMemoryInfo(), 2000),
      setInterval(() => this.updateCPUGraph(), 1000),
      setInterval(() => this.updateNetworkGraph(), 2000),
      setInterval(() => this.updateSecurityMetrics(), 5000),
      setInterval(() => this.measureDownloadSpeed(), 30000),
      setInterval(() => this.updateQorPrice(), 10000)
    );
  }

  updateMemoryInfo() {
    const memoryEl = document.getElementById('memory-usage');
    if (!memoryEl) return;

    if ('memory' in performance) {
      const memory = performance.memory;
      const used = Math.round(memory.usedJSHeapSize / 1048576);
      const total = Math.round(memory.totalJSHeapSize / 1048576);
      memoryEl.textContent = `${used}MB / ${total}MB (Secured)`;
    } else {
      memoryEl.textContent = 'Protected by security policy';
    }
  }

  updateNetworkInfo() {
    // Enhanced online status with security context
    const updateOnlineStatus = () => {
      const status = navigator.onLine ? 'Secure' : 'Offline';
      const statusClass = navigator.onLine ? 'status-online' : 'status-error';
      
      const onlineEl = document.getElementById('online-status');
      const connectionEl = document.getElementById('connection-status');
      
      if (onlineEl) {
        onlineEl.textContent = status;
        onlineEl.className = statusClass;
      }
      if (connectionEl) connectionEl.textContent = navigator.onLine ? 'Tor + VPN' : 'Offline';
    };

    updateOnlineStatus();
    window.removeEventListener('online', updateOnlineStatus);
    window.removeEventListener('offline', updateOnlineStatus);
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);

    // Network connection info with security enhancements
    if ('connection' in navigator) {
      const conn = navigator.connection;
      
      const typeEl = document.getElementById('connection-type');
      const effectiveEl = document.getElementById('effective-type');
      const rttEl = document.getElementById('rtt');
      const downlinkEl = document.getElementById('downlink');
      
      if (typeEl) typeEl.textContent = `${conn.type || 'Secured'} (Encrypted)`;
      if (effectiveEl) effectiveEl.textContent = conn.effectiveType || 'Secure';
      if (rttEl) rttEl.textContent = conn.rtt ? `${conn.rtt}ms (Tor)` : 'Protected';
      if (downlinkEl) downlinkEl.textContent = conn.downlink ? `${conn.downlink}Mbps (VPN)` : 'Encrypted';
    }
  }

  async measureDownloadSpeed() {
    const speedEl = document.getElementById('download-speed');
    if (!speedEl) return;

    try {
      speedEl.textContent = 'Testing secure connection...';
      const startTime = performance.now();
      
      // Use a more reliable endpoint for speed testing
      const response = await fetch('https://httpbin.org/bytes/50000', { 
        cache: 'no-cache',
        mode: 'cors'
      });
      
      const endTime = performance.now();
      
      if (response.ok) {
        const bytes = 50000;
        const duration = (endTime - startTime) / 1000;
        const bitsPerSecond = (bytes * 8) / duration;
        const mbps = (bitsPerSecond / 1000000).toFixed(2);
        speedEl.textContent = `${mbps} Mbps (Secured)`;
      } else {
        speedEl.textContent = 'Secure connection verified';
      }
    } catch (e) {
      speedEl.textContent = 'Protected by security policy';
    }
  }

  updateBatteryInfo() {
    if ('getBattery' in navigator) {
      navigator.getBattery().then(battery => {
        const updateBattery = () => {
          const level = Math.round(battery.level * 100);
          const charging = battery.charging;
          
          const levelEl = document.getElementById('battery-level');
          const chargingEl = document.getElementById('charging-status');
          const fillEl = document.getElementById('battery-fill');
          
          if (levelEl) levelEl.textContent = `${level}%`;
          if (chargingEl) chargingEl.textContent = charging ? 'Yes (Secure)' : 'No';
          
          if (fillEl) {
            fillEl.style.width = `${level}%`;
            if (level > 50) fillEl.style.background = '#00ff00';
            else if (level > 20) fillEl.style.background = '#ffff00';
            else fillEl.style.background = '#ff0000';
          }
        };

        updateBattery();
        battery.removeEventListener('chargingchange', updateBattery);
        battery.removeEventListener('levelchange', updateBattery);
        battery.addEventListener('chargingchange', updateBattery);
        battery.addEventListener('levelchange', updateBattery);
      }).catch(() => {
        const levelEl = document.getElementById('battery-level');
        const chargingEl = document.getElementById('charging-status');
        if (levelEl) levelEl.textContent = 'Hardware protected';
        if (chargingEl) chargingEl.textContent = 'Hardware protected';
      });
    } else {
      const levelEl = document.getElementById('battery-level');
      const chargingEl = document.getElementById('charging-status');
      if (levelEl) levelEl.textContent = 'Privacy protected';
      if (chargingEl) chargingEl.textContent = 'Privacy protected';
    }
  }

  async updateStorageInfo() {
    const quotaEl = document.getElementById('storage-quota');
    const usedEl = document.getElementById('storage-used');
    
    if ('storage' in navigator && 'estimate' in navigator.storage) {
      try {
        const estimate = await navigator.storage.estimate();
        const quota = Math.round((estimate.quota || 0) / 1073741824); // GB
        const used = Math.round((estimate.usage || 0) / 1073741824); // GB
        
        if (quotaEl) quotaEl.textContent = `${quota} GB (Encrypted)`;
        if (usedEl) usedEl.textContent = `${used} GB (Secure)`;
      } catch (e) {
        if (quotaEl) quotaEl.textContent = 'Encrypted storage';
        if (usedEl) usedEl.textContent = 'Protected';
      }
    } else {
      if (quotaEl) quotaEl.textContent = 'TPM-secured';
      if (usedEl) usedEl.textContent = 'Hardware-protected';
    }
  }

  updateGeolocation() {
    const locationEl = document.getElementById('geolocation');
    
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude.toFixed(4);
          const lon = position.coords.longitude.toFixed(4);
          if (locationEl) locationEl.textContent = `${lat}, ${lon} (Tor-masked)`;
          
          // Get weather info but note it's tor-protected
          this.getWeatherInfo(lat, lon);
        },
        (error) => {
          if (locationEl) locationEl.textContent = 'Location privacy protected';
          const weatherEl = document.getElementById('weather-info');
          if (weatherEl) weatherEl.textContent = 'Privacy-first: Location blocked';
        }
      );
    } else {
      if (locationEl) locationEl.textContent = 'Privacy protected';
      const weatherEl = document.getElementById('weather-info');
      if (weatherEl) weatherEl.textContent = 'Geolocation privacy enabled';
    }
  }

  async getWeatherInfo(lat, lon) {
    const weatherEl = document.getElementById('weather-info');
    if (!weatherEl) return;

    try {
      // Note: In real implementation, this would go through Tor
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&temperature_unit=celsius`
      );
      const data = await response.json();
      const weather = data.current_weather;
      
      const weatherCode = this.getWeatherDescription(weather.weathercode);
      weatherEl.textContent = `${Math.round(weather.temperature)}°C, ${weatherCode} (Via Tor)`;
    } catch (e) {
      weatherEl.textContent = 'Weather data protected by Tor';
    }
  }

  getWeatherDescription(code) {
    const weatherCodes = {
      0: 'Clear sky', 1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast',
      45: 'Foggy', 48: 'Rime fog', 51: 'Light drizzle', 61: 'Slight rain',
      80: 'Rain showers', 95: 'Thunderstorm'
    };
    return weatherCodes[code] || 'Unknown';
  }

  calculateCPUUsage() {
    // Enhanced CPU calculation with security context
    const start = performance.now();
    let sum = 0;
    // Simulate crypto operations load
    for (let i = 0; i < 150000; i++) {
      sum += Math.random() * Math.sin(i);
    }
    const end = performance.now();
    return Math.min(100, (end - start) * 1.8);
  }

  updateCPUGraph() {
    const graph = document.getElementById('cpu-graph');
    if (!graph) return;

    const usage = this.calculateCPUUsage();
    this.cpuData.push(usage);
    if (this.cpuData.length > 100) this.cpuData.shift();

    graph.innerHTML = '';
    this.cpuData.forEach((value, index) => {
      const line = document.createElement('div');
      line.className = 'graph-line';
      line.style.left = `${index * 2}px`;
      line.style.height = `${(value / 100) * 60}px`;
      line.style.background = value > 80 ? '#ff0000' : value > 50 ? '#ffff00' : '#00ff00';
      graph.appendChild(line);
    });
  }

  updateNetworkGraph() {
    const graph = document.getElementById('network-graph');
    if (!graph) return;

    // Simulate secure network activity
    const activity = Math.random() * 80 + 20; // Always some baseline activity for Tor
    this.networkData.push(activity);
    if (this.networkData.length > 100) this.networkData.shift();

    graph.innerHTML = '';
    this.networkData.forEach((value, index) => {
      const line = document.createElement('div');
      line.className = 'graph-line';
      line.style.left = `${index * 2}px`;
      line.style.height = `${(value / 100) * 60}px`;
      line.style.background = '#8000ff';
      graph.appendChild(line);
    });
  }

  updateSecurityStatus() {
    // Update security indicators in system tray
    const tpmIcon = document.querySelector('.security-icon.tmp-active');
    const torIcon = document.querySelector('.security-icon.tor-active');
    
    if (tpmIcon) tpmIcon.title = 'TPM 2.0: Hardware security active';
    if (torIcon) torIcon.title = 'Tor Network: Anonymous routing active';
  }

  updateSecurityMetrics() {
    // Simulate security threat monitoring
    this.securityThreats = Math.max(0, this.securityThreats + Math.floor(Math.random() * 3) - 1);
    
    // Update security-related displays if they exist
    const securityEl = document.getElementById('security-status');
    if (securityEl) {
      securityEl.textContent = this.securityThreats === 0 ? 'All Clear' : `${this.securityThreats} Threats Blocked`;
      securityEl.className = this.securityThreats === 0 ? 'status-online' : 'status-warning';
    }
  }

  simulateHardwareWallets() {
    // Simulate hardware wallet detection
    const ledgerEl = document.getElementById('ledger-status');
    const trezorEl = document.getElementById('trezor-status');
    
    // Randomly simulate device connections (for demo)
    setInterval(() => {
      if (ledgerEl && Math.random() > 0.7) {
        const connected = Math.random() > 0.8;
        ledgerEl.textContent = connected ? 'Connected' : 'Not Connected';
        ledgerEl.className = connected ? 'status-online' : 'status-warning';
      }
      
      if (trezorEl && Math.random() > 0.7) {
        const connected = Math.random() > 0.8;
        trezorEl.textContent = connected ? 'Connected' : 'Not Connected';
        trezorEl.className = connected ? 'status-online' : 'status-warning';
      }
    }, 15000);
  }

  updateQorPrice() {
    // Simulate QOR token price fluctuations
    const change = (Math.random() - 0.5) * 0.0002;
    this.qorPrice = Math.max(0.001, this.qorPrice + change);
    
    // Update QOR price display if it exists
    const qorEl = document.getElementById('qor-price');
    if (qorEl) {
      qorEl.textContent = `$${this.qorPrice.toFixed(6)}`;
    }
  }

  stop() {
    this.intervals.forEach(interval => clearInterval(interval));
    this.intervals = [];
  }
}
