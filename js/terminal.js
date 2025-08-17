// Enhanced Terminal: input handling & crypto-focused commands
export class TerminalController {
  constructor({ onMinimizeTerminal, realtimeAPI }) {
    this.onMinimizeTerminal = onMinimizeTerminal;
    this.realtimeAPI = realtimeAPI;
    this.commandHistory = [];
    this.historyIndex = -1;
    this.qorPrice = 0.0042; // Mock QOR token price
    this._bindInput();
  }

  _bindInput() {
    const input = document.getElementById('terminal-input');
    if (!input) return;

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const cmd = input.value.trim();
        this._appendLine(`user@qorgenius:~$ ${cmd}`);
        const out = this.process(cmd);
        if (out) this._appendLine(out);
        this._appendLine('');
        if (cmd && cmd !== this.commandHistory[this.commandHistory.length - 1]) {
          this.commandHistory.push(cmd);
        }
        this.historyIndex = this.commandHistory.length;
        input.value = '';
        this._scrollBottom();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (this.historyIndex > 0) {
          this.historyIndex--;
          input.value = this.commandHistory[this.historyIndex];
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (this.historyIndex < this.commandHistory.length - 1) {
          this.historyIndex++;
          input.value = this.commandHistory[this.historyIndex];
        } else {
          this.historyIndex = this.commandHistory.length;
          input.value = '';
        }
      }
    });
  }

  _appendLine(text) {
    const out = document.getElementById('terminal-output');
    out.textContent += (text ?? '') + '\n';
  }

  _scrollBottom() {
    const term = document.getElementById('terminal');
    term.scrollTop = term.scrollHeight;
  }

  process(command) {
    const args = command.toLowerCase().split(' ');
    const cmd = args[0];

    switch (cmd) {
      case 'help':
        return `QorGenius OS v1.05 - Secure Crypto Commands:
  help                 - Show this help message
  clear                - Clear terminal screen
  security             - Show security status
  crypto               - Crypto wallet commands
  tpm                  - TPM attestation status
  tor                  - Tor network status
  qor                  - QOR token information
  audit                - Smart contract audit tools
  vault                - Hardware wallet status
  sysinfo              - System information
  battery              - Battery status
  network              - Network information
  memory               - Memory usage
  performance          - Performance metrics
  whitepaper           - Open technical whitepaper
  roadmap              - Development roadmap
  version              - Show OS version
  exit                 - Close terminal`;

      case 'clear':
        document.getElementById('terminal-output').textContent = '';
        return null;

      case 'security':
        return `🔒 QorGenius OS Security Status:
  Secure Boot: ✅ UEFI + TPM 2.0 Active
  File System: ✅ Read-only SquashFS
  Process Isolation: ✅ AppArmor + Namespaces
  Memory Protection: ✅ Automatic erasure enabled
  Network Security: ✅ Tor + VPN routing
  TPM Attestation: ✅ Hardware verified
  AI Contract Audit: ✅ Ready for smart contracts
  
  Status: MAXIMUM SECURITY ENABLED`;

      case 'crypto':
        return `💰 Crypto Vault Status:
  Hardware Wallets:
    - Ledger: Not connected (Insert device)
    - Trezor: Not connected (Insert device)
    - HSM: Available ✅
  
  Supported Networks:
    - Ethereum, Bitcoin, Solana
    - Polygon, Arbitrum, Optimism
    - Cross-chain bridge ready
  
  Security Features:
    - TPM-secured private keys
    - Sandboxed transaction signing
    - AI-powered contract analysis
    - Multi-signature support`;

      case 'tpm':
        return `🔐 TPM 2.0 Status:
  Version: TPM 2.0 Compatible
  Status: ✅ Active and Verified
  Attestation: ✅ Hardware integrity confirmed
  Secure Boot: ✅ Verified boot chain
  Key Storage: ✅ Hardware-secured
  Encryption: ✅ AES-256 + RSA-2048
  
  TPM provides hardware-level security for:
  - Private key protection
  - Boot process verification
  - Secure storage of secrets
  - Platform integrity measurement`;

      case 'tor':
        return `🌐 Tor Network Status:
  Connection: ✅ Connected to Tor network
  Circuit: Active (3-hop relay)
  Entry Node: [REDACTED for security]
  Exit Node: [REDACTED for security]
  Bandwidth: Normal
  Anonymity Level: High
  
  DNS: DNS-over-HTTPS via Tor
  Browser: Sandboxed Tor Browser ready
  
  All network traffic is automatically routed
  through Tor for maximum anonymity.`;

      case 'qor':
        return `🪙 QOR Token Information:
  Current Price: ${this.qorPrice.toFixed(4)} USD
  Market Status: Active Development Phase
  
  Utilities:
  ✅ Governance voting rights
  ✅ Security staking rewards
  ✅ Premium feature access
  ✅ Bug bounty rewards
  ✅ Revenue burn mechanism (30%)
  
  Roadmap:
  Q1 2025: ✅ Token launch & governance
  Q2 2025: 🔄 Staking platform live
  Q3 2025: 📋 Cross-chain expansion
  Q4 2025: 🚀 DeFi integrations
  
  Visit official website for token details.`;

      case 'audit':
        return `🔍 Smart Contract Audit System:
  AI Audit Engine: ✅ Ready
  Supported Languages: Solidity, Vyper, Rust
  
  Available Audits:
  - Automatic vulnerability scanning
  - Gas optimization analysis
  - Reentrancy attack detection
  - Integer overflow protection
  - Access control verification
  
  Usage: audit <contract_address>
  Example: audit 0x1234...abcd
  
  All transactions are pre-analyzed before
  signing to prevent malicious contracts.`;

      case 'vault':
        return `🔐 Hardware Wallet Vault:
  Supported Devices:
  - Ledger Nano S/X/S Plus ⚠️ Not connected
  - Trezor Model T/One ⚠️ Not connected
  - YubiKey HSM ✅ Available
  
  Security Features:
  ✅ TPM-backed key derivation
  ✅ Secure element integration  
  ✅ Multi-signature support
  ✅ Hardware attestation
  ✅ Sandboxed signing process
  
  Connect your hardware wallet to begin
  secure transaction signing.`;

      case 'sysinfo':
        return `💻 QorGenius OS System Information:
  OS Version: QorGenius OS v1.05-Secure
  Build: 2025.001-Crypto
  Kernel: Linux 6.x Hardened
  Architecture: ${navigator.platform}
  CPU Cores: ${navigator.hardwareConcurrency || 'Unknown'}
  Browser Engine: Sandboxed Chromium
  Screen: ${screen.width}x${screen.height}
  Memory: ${performance.memory ? Math.round(performance.memory.totalJSHeapSize / 1048576) + 'MB allocated' : 'Protected'}
  
  Security Level: MAXIMUM
  Crypto Ready: ✅ All systems operational`;

      case 'battery':
        return 'Battery information available in Performance Monitor window.';

      case 'network':
        return `🌐 Secure Network Status:
  Connection: ${navigator.onLine ? '✅ Secure Online' : '❌ Offline'}
  Routing: Tor + VPN (Double-encrypted)
  DNS: DNS-over-HTTPS + DoT
  Protocol: IPv4/IPv6 dual-stack
  
  Security Features:
  - Traffic analysis protection
  - DNS leak prevention
  - WebRTC IP leak protection
  - Fingerprinting resistance`;

      case 'memory':
        if ('memory' in performance) {
          const memory = performance.memory;
          return `🧠 Secure Memory Management:
  JavaScript Heap: ${Math.round(memory.usedJSHeapSize / 1048576)}MB used
  Total Allocated: ${Math.round(memory.totalJSHeapSize / 1048576)}MB
  Memory Limit: ${Math.round(memory.jsHeapSizeLimit / 1048576)}MB
  
  Security Features:
  ✅ Automatic sensitive data erasure
  ✅ Stack canary protection
  ✅ ASLR (Address Space Layout Randomization)
  ✅ DEP (Data Execution Prevention)`;
        } else {
          return 'Memory information protected by security policies.';
        }

      case 'performance':
        return `⚡ System Performance Metrics:
  Boot Time: Fast secure boot
  Uptime: ${Math.floor((Date.now() - performance.timeOrigin) / 1000)}s
  Load Time: ${performance.now().toFixed(2)}ms
  
  Real-time monitoring available in:
  - System Monitor window (CPU/Memory graphs)
  - Network Monitor window (Traffic analysis)
  - Performance Dashboard (Detailed metrics)`;

      case 'whitepaper':
        // Open whitepaper window programmatically
        setTimeout(() => {
          const event = new CustomEvent('openWindow', { detail: 'whitepaper-window' });
          document.dispatchEvent(event);
        }, 100);
        return 'Opening QorGenius OS Technical Whitepaper...';

      case 'roadmap':
        return `🗺️ QorGenius OS Development Roadmap 2025:

  Q1 2025 - COMPLETED ✅
  • OS Architecture & Security audit
  • Multi-wallet integration
  • DApp store infrastructure
  • Governance contracts deployment
  • TPM + Secure boot implementation

  Q2 2025 - IN PROGRESS 🚧
  • Public beta launch
  • Hardware wallet expansion
  • AI recommendations engine
  • Developer SDK release
  • Community governance activation

  Q3 2025 - PLANNED 📋
  • Cross-chain bridge integration
  • NFT marketplace launch
  • Mobile companion app
  • Enterprise partnerships
  • Layer 2 scaling solutions

  Q4 2025 - FUTURE 🚀
  • Post-quantum cryptography
  • Advanced AI security analysis
  • Decentralized Identity (DID)
  • Full decentralization`;

      case 'version':
        return `QorGenius OS v1.05 - Secure Crypto Edition
  Build: 2025.001-RT-Crypto
  Release Date: August 17, 2025
  Security Level: Maximum
  Crypto Features: Enabled
  TPM Support: Active
  
  🔒 Ultra-secure OS for Web3 operations
  🪙 Native QOR token integration
  🛡️ Hardware-level security protection
  
  Copyright © 2025 QorGenius Labs`;

      case 'exit':
        this.onMinimizeTerminal?.();
        return 'Secure terminal session ended.';

      // Easter eggs and additional commands
      case 'whoami':
        return 'You are a secure user on QorGenius OS';

      case 'uptime':
        const uptime = Math.floor((Date.now() - performance.timeOrigin) / 1000);
        const hours = Math.floor(uptime / 3600);
        const minutes = Math.floor((uptime % 3600) / 60);
        const seconds = uptime % 60;
        return `System uptime: ${hours}h ${minutes}m ${seconds}s`;

      case 'ps':
        return `Secure processes running:
  PID  COMMAND
  1    init (systemd)
  42   qor-security-daemon
  128  tor-service
  256  tpm-daemon
  512  crypto-vault
  1024 sandbox-browser`;

      case 'df':
        return `Filesystem security status:
  /          Read-only SquashFS  [IMMUTABLE]
  /home      Encrypted overlay   [SECURE]
  /tmp       Temporary tmpfs     [VOLATILE]
  /vault     TPM-encrypted       [MAXIMUM]`;

      default:
        if (command.trim() === '') return null;
        return `qorgenius: ${cmd}: command not found
Type 'help' for available commands or 'security' for system status.`;
    }
  }
}
