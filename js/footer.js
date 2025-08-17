// Footer Controller - Always Visible Version
class FooterController {
  constructor() {
    this.footer = document.getElementById('desktop-footer');
    this.desktop = document.getElementById('desktop');
    
    this.init();
  }

  init() {
    if (!this.footer) return;
    
    // Make footer always visible
    this.footer.classList.add('visible');
    this.footer.style.transform = 'translateY(0)';
    
    // Add interactive effects for footer links
    this.enhanceFooterInteractions();
    
    // Add keyboard shortcuts for footer actions
    this.bindKeyboardShortcuts();
    
    // Initialize social link interactions
    this.initializeSocialLinks();
    
    console.log('Footer is now always visible below taskbar');
  }

  enhanceFooterInteractions() {
    // Add hover effects to footer sections
    const footerSections = this.footer.querySelectorAll('.footer-left, .footer-center, .footer-right');
    
    footerSections.forEach(section => {
      section.addEventListener('mouseenter', () => {
        section.style.transform = 'translateY(-2px)';
        section.style.transition = 'transform 0.3s ease';
      });
      
      section.addEventListener('mouseleave', () => {
        section.style.transform = 'translateY(0)';
      });
    });

    // Add click effects to version badge
    const versionBadge = this.footer.querySelector('.version-badge');
    if (versionBadge) {
      versionBadge.addEventListener('click', () => {
        this.showVersionInfo();
      });
      
      versionBadge.style.cursor = 'pointer';
      versionBadge.title = 'Click for detailed version information';
    }

    // Add click effects to logo
    const logo = this.footer.querySelector('.footer-logo');
    if (logo) {
      logo.addEventListener('click', () => {
        this.showSystemInfo();
      });
      
      logo.style.cursor = 'pointer';
      logo.title = 'Click for system information';
    }
  }

  bindKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      // Ctrl + Shift + F - Focus on footer
      if (e.ctrlKey && e.shiftKey && e.key === 'F') {
        e.preventDefault();
        this.focusFooter();
      }
      
      // Ctrl + Shift + V - Show version info
      if (e.ctrlKey && e.shiftKey && e.key === 'V') {
        e.preventDefault();
        this.showVersionInfo();
      }
    });
  }

  initializeSocialLinks() {
    const socialLinks = this.footer.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
      // Add ripple effect on click
      link.addEventListener('click', (e) => {
        this.createRippleEffect(e.currentTarget, e);
      });
      
      // Add accessibility improvements
      link.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          link.click();
        }
      });
    });
  }

  createRippleEffect(element, event) {
    const ripple = document.createElement('div');
    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.3);
      pointer-events: none;
      animation: ripple 0.6s ease-out;
    `;
    
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    
    element.style.position = 'relative';
    element.appendChild(ripple);
    
    // Add ripple animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes ripple {
        0% {
          transform: scale(0);
          opacity: 1;
        }
        100% {
          transform: scale(2);
          opacity: 0;
        }
      }
    `;
    
    if (!document.head.querySelector('style[data-ripple]')) {
      style.setAttribute('data-ripple', 'true');
      document.head.appendChild(style);
    }
    
    setTimeout(() => {
      ripple.remove();
    }, 600);
  }

  focusFooter() {
    this.footer.scrollIntoView({ behavior: 'smooth', block: 'end' });
    
    // Add temporary highlight effect
    const originalBackground = this.footer.style.background;
    this.footer.style.background = 'linear-gradient(180deg, rgba(0, 200, 255, 0.1) 0%, rgba(20, 20, 20, 0.98) 100%)';
    
    setTimeout(() => {
      this.footer.style.background = originalBackground;
    }, 2000);
  }

  showVersionInfo() {
    // Get system info from global QorGenius object if available
    const systemInfo = window.QorGenius ? window.QorGenius.getInfo() : null;
    
    const versionInfo = `
🖥️ QorGenius OS Version Information

Version: v1.05 - Secure Crypto Edition
Build: 2025.08.17
Security Level: Maximum
Status: Development/Demo

${systemInfo ? `
Runtime Information:
Uptime: ${Math.floor(systemInfo.uptime / 1000)}s
Active Windows: ${systemInfo.windowCount}
Security Status: ${systemInfo.securityStatus?.tpm ? '✅' : '❌'} TPM Active
` : ''}

🔒 Security Features:
✅ TPM 2.0 Hardware Security
✅ Secure Boot Chain
✅ Tor Network Integration
✅ Hardware Wallet Support
✅ AI Contract Auditing
✅ Memory Protection

🌐 Official Links:
Website: https://qorgenius-os.xyz/
Twitter: https://x.com/QorGeniusOS
GitHub: https://github.com/QorGeniusOS

⚠️ This is a demonstration interface.
QorGenius OS is in active development.
    `.trim();
    
    // Create modal or use terminal to display info
    if (window.qorOS && window.qorOS.executeSecureCommand) {
      // If terminal is available, use it
      const terminalWindow = document.getElementById('terminal-window');
      if (terminalWindow) {
        window.qorOS.openSecureWindow('terminal-window');
        setTimeout(() => {
          const output = document.getElementById('terminal-output');
          if (output) {
            output.textContent += '\n' + versionInfo + '\n\n';
            const terminal = document.getElementById('terminal');
            if (terminal) terminal.scrollTop = terminal.scrollHeight;
          }
        }, 200);
      }
    } else {
      // Fallback: show in alert
      alert(versionInfo);
    }
  }

  showSystemInfo() {
    // Open system monitor window if available
    if (window.qorOS && window.qorOS.openSecureWindow) {
      window.qorOS.openSecureWindow('system-window');
    } else {
      // Fallback: show basic system info
      const systemInfo = `
🖥️ QorGenius OS System Information

Browser: ${navigator.userAgent.split(' ')[0]}
Platform: ${navigator.platform}
Screen: ${screen.width}x${screen.height}
Language: ${navigator.language}
Online: ${navigator.onLine ? 'Yes' : 'No'}
Cookies: ${navigator.cookieEnabled ? 'Enabled' : 'Disabled'}

Hardware:
CPU Cores: ${navigator.hardwareConcurrency || 'Unknown'}
Memory: ${navigator.deviceMemory ? navigator.deviceMemory + 'GB' : 'Unknown'}
Connection: ${navigator.connection?.effectiveType || 'Unknown'}

🔒 Security Status:
All security features operational in demo mode.
      `.trim();
      
      alert(systemInfo);
    }
  }

  // Method to update footer content dynamically
  updateFooterContent(updates) {
    if (updates.version) {
      const versionBadge = this.footer.querySelector('.version-badge');
      if (versionBadge) versionBadge.textContent = updates.version;
    }
    
    if (updates.buildInfo) {
      const buildInfo = this.footer.querySelector('.build-info');
      if (buildInfo) buildInfo.textContent = updates.buildInfo;
    }
    
    if (updates.disclaimer) {
      const disclaimer = this.footer.querySelector('.footer-disclaimer p');
      if (disclaimer) disclaimer.textContent = updates.disclaimer;
    }
  }

  // Method to add custom footer notifications
  showNotification(message, type = 'info', duration = 3000) {
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed;
      bottom: 130px;
      right: 20px;
      padding: 10px 15px;
      border-radius: 6px;
      color: white;
      font-size: 12px;
      font-weight: 500;
      z-index: 9999;
      max-width: 300px;
      animation: slideInNotification 0.3s ease-out;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    `;
    
    // Set notification style based on type
    switch (type) {
      case 'success':
        notification.style.background = 'linear-gradient(135deg, #00ff00, #00cc00)';
        break;
      case 'warning':
        notification.style.background = 'linear-gradient(135deg, #ffaa00, #ff8800)';
        break;
      case 'error':
        notification.style.background = 'linear-gradient(135deg, #ff4444, #cc0000)';
        break;
      default:
        notification.style.background = 'linear-gradient(135deg, #00c8ff, #0080ff)';
    }
    
    notification.textContent = message;
    
    // Add animation style if not exists
    if (!document.head.querySelector('style[data-notification]')) {
      const style = document.createElement('style');
      style.setAttribute('data-notification', 'true');
      style.textContent = `
        @keyframes slideInNotification {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `;
      document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Auto remove notification
    setTimeout(() => {
      notification.style.animation = 'slideInNotification 0.3s ease-in reverse';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, duration);
  }
}

// Initialize footer controller when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  const footerController = new FooterController();
  
  // Make footer controller globally available
  window.footerController = footerController;
  
  // Show welcome notification
  setTimeout(() => {
    footerController.showNotification('🖥️ QorGenius OS v1.05 - Ready for secure operations!', 'success');
  }, 2000);
  
  console.log('Footer controller initialized - Always visible mode');
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = FooterController;
}
