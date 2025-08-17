import { WindowManager } from './window-manager.js';
import { TerminalController } from './terminal.js';
import { SystemMonitor } from './system-monitor.js';
import { RealTimeAPI } from './realtime-api.js';

// QorGenius OS v1.05 - Secure Crypto Edition bootstrapper
class QorGeniusOS {
  constructor() {
    this.version = "1.05-Secure";
    this.build = "2025.001-Crypto";
    this.startTime = Date.now();
    
    this.windowManager = new WindowManager(document);
    this.monitor = new SystemMonitor(this.startTime);
    this.realtimeAPI = new RealTimeAPI();
    this.terminal = new TerminalController({
      onMinimizeTerminal: () => this.windowManager.minimize('terminal-window'),
      realtimeAPI: this.realtimeAPI
    });

    this.config = null;
    this.securityStatus = {
      tpm: true,
      secureboot: true,
      tor: true,
      vpn: true,
      immutable: true
    };

    this._bindDesktop();
    this._bindShortcuts();
    this._bindCustomEvents();
    this._preventContextMenu();
    this._initSecurityIndicators();
    
    // Start all monitoring systems
    this.monitor.start();
    this.realtimeAPI.start();

    // Enhanced startup messages
    this._displayStartupMessages();

    // Handle window resize for maximized windows
    window.addEventListener('resize', () => this.windowManager.handleResize());

    console.log(`QorGenius OS ${this.version} initialized - Maximum Security Mode`);
  }

  _bindDesktop() {
    // Desktop icon double-click → open window
    document.querySelectorAll('.desktop-icon').forEach((icon) => {
      icon.addEventListener('dblclick', (e) => {
        const id = e.currentTarget.dataset.window + '-window';
        this.windowManager.show(id);
        this._playSystemSound('open');
      });

      // Single click selection effect
      icon.addEventListener('click', (e) => {
        document.querySelectorAll('.desktop-icon').forEach(i => i.classList.remove('selected'));
        e.currentTarget.classList.add('selected');
      });
    });

    // Start button - enhanced with security context
    const startBtn = document.getElementById('start-button');
    if (startBtn) {
      startBtn.addEventListener('click', () => {
        this.windowManager.show('terminal-window');
        this._focusTerminal();
      });
    }
  }

  _bindShortcuts() {
    // Enhanced keyboard shortcuts for security operations
    document.addEventListener('keydown', (e) => {
      // Alt+Tab cycle visible windows
      if (e.altKey && e.key === 'Tab') {
        e.preventDefault();
        const visible = Array.from(this.windowManager.windows.values())
          .filter((w) => w.element.style.display !== 'none' && !w.minimized);

        if (visible.length <= 1) return;
        const currentActive = document.querySelector('.window.active');
        let nextIndex = 0;

        if (currentActive) {
          const currentIdx = visible.findIndex((w) => w.element === currentActive);
          nextIndex = (currentIdx + 1) % visible.length;
        }
        this.windowManager.activate(visible[nextIndex].element.id);
        return;
      }

      // Ctrl+Alt+T - Open secure terminal
      if (e.ctrlKey && e.altKey && e.key === 't') {
        e.preventDefault();
        this.windowManager.show('terminal-window');
        this._focusTerminal();
        return;
      }

      // Ctrl+Alt+S - Open system monitor
      if (e.ctrlKey && e.altKey && e.key === 's') {
        e.preventDefault();
        this.windowManager.show('system-window');
        return;
      }

      // Ctrl+Alt+C - Open crypto vault
      if (e.ctrlKey && e.altKey && e.key === 'c') {
        e.preventDefault();
        this.windowManager.show('crypto-window');
        return;
      }

      // Ctrl+Alt+W - Open whitepaper
      if (e.ctrlKey && e.altKey && e.key === 'w') {
        e.preventDefault();
        this.windowManager.show('whitepaper-window');
        return;
      }

      // F1 - Help/Terminal help
      if (e.key === 'F1') {
        e.preventDefault();
        this.windowManager.show('terminal-window');
        setTimeout(() => {
          const input = document.getElementById('terminal-input');
          if (input) {
            input.value = 'help';
            input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
          }
        }, 100);
        return;
      }

      // Escape - Minimize active window
      if (e.key === 'Escape' && !e.ctrlKey && !e.altKey) {
        const activeWindow = document.querySelector('.window.active');
        if (activeWindow) {
          this.windowManager.minimize(activeWindow.id);
        }
        return;
      }
    });
  }

  _bindCustomEvents() {
    // Custom event for opening windows from terminal
    document.addEventListener('openWindow', (e) => {
      if (e.detail) {
        this.windowManager.show(e.detail);
      }
    });

    // Security alert events
    document.addEventListener('securityAlert', (e) => {
      this._showSecurityAlert(e.detail);
    });
  }

  _preventContextMenu() {
    document.addEventListener('contextmenu', (e) => {
      const desktop = document.getElementById('desktop');
      if (e.target === desktop || e.target === document.body) {
        e.preventDefault();
        // Could show custom security-aware context menu here
      }
    });
  }

  _initSecurityIndicators() {
    // Initialize security status indicators
    const securityIcons = document.querySelectorAll('.security-icon');
    securityIcons.forEach(icon => {
      if (icon.classList.contains('tpm-active')) {
        icon.title = 'TPM 2.0: Hardware security active';
      }
      if (icon.classList.contains('tor-active')) {
        icon.title = 'Tor Network: Anonymous routing active';
      }
    });

    // Update security status periodically
    setInterval(() => {
      this._updateSecurityIndicators();
    }, 5000);
  }

  _updateSecurityIndicators() {
    const indicators = {
      tpm: document.querySelector('.security-icon.tmp-active'),
      tor: document.querySelector('.security-icon.tor-active')
    };

    // Simulate security status updates
    if (indicators.tmp && this.securityStatus.tpm) {
      indicators.tmp.style.opacity = '1';
      indicators.tmp.title = 'TPM 2.0: Hardware security verified';
    }

    if (indicators.tor && this.securityStatus.tor) {
      indicators.tor.style.opacity = '1'; 
      indicators.tor.title = 'Tor Network: 3-hop circuit active';
    }
  }

  _displayStartupMessages() {
    setTimeout(() => {
      const output = document.getElementById('terminal-output');
      if (output) {
        output.textContent += `QorGenius OS ${this.version} - Maximum Security Mode\n`;
        output.textContent += 'Hardware security verified: TPM 2.0 : True\n';
        output.textContent += 'Secure boot chain validated : True\n';
        output.textContent += 'Tor network connection established : True\n';
        output.textContent += 'File system immutable and secured : True\n';
        output.textContent += 'Hardware wallet support ready : True\n';
        output.textContent += 'AI contract audit engine loaded : True\n';
        output.textContent += '\nAll crypto and security features operational.\n';
        output.textContent += 'Type "security" for detailed status or "help" for commands.\n\n';
        
        const terminal = document.getElementById('terminal');
        if (terminal) terminal.scrollTop = terminal.scrollHeight;
        
        // Focus terminal input
        this._focusTerminal();
      }
    }, 1200);
  }

  _focusTerminal() {
    setTimeout(() => {
      const input = document.getElementById('terminal-input');
      if (input) input.focus();
    }, 100);
  }

  _playSystemSound(type) {
    // Simulate system sounds (in real implementation, would play actual sounds)
    console.log(`🔊 System sound: ${type}`);
  }

  _showSecurityAlert(message) {
    // In a real implementation, this would show a security alert dialog
    console.warn('🚨 Security Alert:', message);
    
    // Could create a toast notification or alert window
    const alert = document.createElement('div');
    alert.className = 'security-alert';
    alert.textContent = `🚨 Security Alert: ${message}`;
    alert.style.cssText = `
      position: fixed;
      top: 50px;
      right: 20px;
      background: #ff4444;
      color: white;
      padding: 10px 20px;
      border-radius: 4px;
      z-index: 9999;
      font-weight: bold;
      border: 2px solid #ff0000;
    `;
    
    document.body.appendChild(alert);
    
    setTimeout(() => {
      if (alert.parentNode) {
        alert.parentNode.removeChild(alert);
      }
    }, 5000);
  }

  // Public API methods for external access
  getSystemInfo() {
    return {
      version: this.version,
      build: this.build,
      startTime: this.startTime,
      uptime: Date.now() - this.startTime,
      securityStatus: this.securityStatus,
      windowCount: this.windowManager.windows.size
    };
  }

  executeSecureCommand(command) {
    return this.terminal.process(command);
  }

  openSecureWindow(windowId) {
    return this.windowManager.show(windowId);
  }

  getSecurityStatus() {
    return {
      ...this.securityStatus,
      threatsBlocked: this.realtimeAPI.securityThreats || 0,
      lastSecurityCheck: new Date().toISOString()
    };
  }
}

// Load enhanced config and boot OS
async function boot() {
  console.log('Booting QorGenius OS v1.05...');
  
  try {
    const resp = await fetch('./config/system.json');
    if (resp.ok) {
      const config = await resp.json();
      console.log('📋 Enhanced security configuration loaded:', config);
      
      // Store config globally for access by other components
      window.qorConfig = config;
    }
  } catch (error) {
    console.warn('⚠️ Could not load system config, using defaults');
  }

  // Initialize the operating system
  window.qorOS = new QorGeniusOS();
  
  // Global exposure for debugging and external access
  window.QorGenius = {
    version: window.qorOS.version,
    getInfo: () => window.qorOS.getSystemInfo(),
    executeCommand: (cmd) => window.qorOS.executeSecureCommand(cmd),
    openWindow: (id) => window.qorOS.openSecureWindow(id),
    getSecurityStatus: () => window.qorOS.getSecurityStatus()
  };

  console.log(': True QorGenius OS fully operational - Maximum Security Mode Active');
}

// Enhanced DOM ready check with security validation
function domReady(callback) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', callback);
  } else {
    callback();
  }
}

// Boot sequence with security checks
domReady(() => {
  // Simulate security pre-checks
  console.log('🔒 Performing security validation...');
  
  // Validate secure context (HTTPS in production)
  if (location.protocol !== 'https:' && location.hostname !== 'localhost') {
    console.warn('⚠️ Insecure context detected - HTTPS required for full security');
  }
  
  // Check for required APIs
  const requiredAPIs = ['crypto', 'performance'];
  const missingAPIs = requiredAPIs.filter(api => !(api in window));
  
  if (missingAPIs.length > 0) {
    console.warn('⚠️ Some security APIs not available:', missingAPIs);
  }
  
  // Initialize the OS
  boot();
});

export default QorGeniusOS;
