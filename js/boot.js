// Boot Video Controller
class BootController {
  constructor() {
    this.bootOverlay = document.getElementById('boot-overlay');
    this.bootVideo = document.getElementById('boot-video');
    this.desktop = document.getElementById('desktop');
    this.taskbar = document.getElementById('taskbar');
    this.minBootTime = 3000; // Minimum boot time in ms
    this.bootStartTime = Date.now();
    this.videoEnded = false;
    this.minTimeElapsed = false;
    
    this.init();
  }

  init() {
    // Disable video controls completely
    this.bootVideo.controls = false;
    this.bootVideo.disablePictureInPicture = true;
    this.bootVideo.controlsList = 'nodownload noplaybackrate';
    
    // Set up event listeners
    this.setupVideoListeners();
    
    // Start minimum time timer
    setTimeout(() => {
      this.minTimeElapsed = true;
      this.checkBootComplete();
    }, this.minBootTime);

    // Fallback timer in case video doesn't load
    setTimeout(() => {
      if (!this.videoEnded) {
        console.log('Boot video fallback triggered');
        this.showFallbackBoot();
      }
    }, 8000);
  }

  setupVideoListeners() {
    // Video loaded and can play
    this.bootVideo.addEventListener('canplay', () => {
      console.log('Boot video can play');
      this.bootVideo.play().catch(error => {
        console.log('Video autoplay failed, showing fallback');
        this.showFallbackBoot();
      });
    });

    // Video ended
    this.bootVideo.addEventListener('ended', () => {
      console.log('Boot video ended');
      this.videoEnded = true;
      this.checkBootComplete();
    });

    // Video error
    this.bootVideo.addEventListener('error', (e) => {
      console.log('Boot video error:', e);
      this.showFallbackBoot();
    });

    // Video can't load
    this.bootVideo.addEventListener('loadstart', () => {
      console.log('Boot video loading started');
    });

    this.bootVideo.addEventListener('loadeddata', () => {
      console.log('Boot video data loaded');
    });
  }

  checkBootComplete() {
    if (this.videoEnded && this.minTimeElapsed) {
      this.completeBootSequence();
    }
  }

  showFallbackBoot() {
    // Create fallback boot screen
    const fallback = document.createElement('div');
    fallback.className = 'boot-fallback';
    fallback.innerHTML = `
      <div class="boot-logo"></div>
      <div class="boot-text">QorGenius OS v1.05</div>
      <div class="boot-loading">Initializing secure environment...</div>
    `;
    
    this.bootVideo.style.display = 'none';
    this.bootOverlay.appendChild(fallback);

    // Complete boot after showing fallback
    setTimeout(() => {
      this.videoEnded = true;
      this.checkBootComplete();
    }, 2000);
  }

  completeBootSequence() {
    console.log('Completing boot sequence');
    
    // Add completion effect
    this.bootOverlay.style.transform = 'scale(1.1)';
    
    // Hide boot overlay
    setTimeout(() => {
      this.bootOverlay.classList.add('hidden');
      
      // Show desktop and taskbar
      setTimeout(() => {
        this.desktop.classList.add('loaded');
        this.taskbar.classList.add('loaded');
        
        // Trigger desktop icon animations
        this.animateDesktopIcons();
        
        // Start OS initialization sounds (optional)
        this.playSystemStartupSound();
        
      }, 500);
    }, 300);
  }

  animateDesktopIcons() {
    const icons = document.querySelectorAll('.desktop-icon');
    icons.forEach((icon, index) => {
      setTimeout(() => {
        icon.style.animationDelay = '0s';
        icon.style.opacity = '1';
      }, index * 100);
    });
  }

  playSystemStartupSound() {
    // Optional: Play Windows XP-style startup sound
    // You can add an audio element for this
    try {
      const audio = new Audio('sounds/startup.wav');
      audio.volume = 0.3;
      audio.play().catch(() => {
        // Audio play failed, ignore silently
      });
    } catch (e) {
      // Audio not available, ignore
    }
  }
}

// Additional boot utilities
class BootEffects {
  static createScanLines() {
    const scanlines = document.createElement('div');
    scanlines.className = 'boot-scanlines';
    scanlines.innerHTML = `
      <style>
        .boot-scanlines {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            transparent 50%,
            rgba(0, 255, 0, 0.1) 50%
          );
          background-size: 100% 4px;
          pointer-events: none;
          z-index: 9999;
          animation: scanlines 0.1s linear infinite;
        }
        
        @keyframes scanlines {
          0% { transform: translateY(0); }
          100% { transform: translateY(4px); }
        }
      </style>
    `;
    document.body.appendChild(scanlines);
    
    // Remove scanlines after boot
    setTimeout(() => {
      scanlines.remove();
    }, 8000);
  }

  static createBootGlow() {
    const glow = document.createElement('div');
    glow.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: radial-gradient(
        circle at center,
        rgba(0, 255, 0, 0.1) 0%,
        transparent 70%
      );
      pointer-events: none;
      z-index: 9998;
      animation: bootGlow 2s ease-in-out infinite alternate;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
      @keyframes bootGlow {
        0% { opacity: 0.3; }
        100% { opacity: 0.1; }
      }
    `;
    document.head.appendChild(style);
    document.body.appendChild(glow);
    
    setTimeout(() => {
      glow.remove();
      style.remove();
    }, 8000);
  }
}

// Initialize boot controller when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Add boot effects
  BootEffects.createScanLines();
  BootEffects.createBootGlow();
  
  // Start boot controller
  new BootController();
  
  // Prevent context menu during boot
  document.addEventListener('contextmenu', (e) => {
    const bootOverlay = document.getElementById('boot-overlay');
    if (!bootOverlay.classList.contains('hidden')) {
      e.preventDefault();
    }
  });
  
  // Prevent key shortcuts during boot
  document.addEventListener('keydown', (e) => {
    const bootOverlay = document.getElementById('boot-overlay');
    if (!bootOverlay.classList.contains('hidden')) {
      // Allow only F5 for refresh
      if (e.key !== 'F5' && !e.ctrlKey) {
        e.preventDefault();
      }
    }
  });
});

// Export for potential external use
window.BootController = BootController;
