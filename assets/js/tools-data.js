/**
 * Mohit Tools — Centralized Tool Registry (Single Source of Truth)
 * Powers homepage directory, live search, category filtering, footer quick links,
 * and automatic "Related Tools" cross-linking across all pages.
 */

(function (globalScope) {
  'use strict';

  const TOOLS_REGISTRY = [
    {
      id: 'word-counter',
      title: 'Advanced Word & Character Counter',
      shortTitle: 'Word Counter',
      category: 'Writing & SEO',
      description:
        'Measure word count, characters with and without spaces, sentences, paragraphs, estimated reading and speaking times, keyword density, and social media character limits in real time.',
      url: '/tools/word-counter/',
      keywords: [
        'word counter',
        'character counter',
        'reading time',
        'seo text analyzer',
        'keyword density',
        'tweet limit',
        'writing tool',
      ],
      badge: 'Real-Time',
      featured: true,
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/><line x1="8" y1="9" x2="10" y2="9"/></svg>',
    },
    {
      id: 'case-converter',
      title: 'Smart Case Converter & Title Capitalizer',
      shortTitle: 'Case Converter',
      category: 'Writing & SEO',
      description:
        'Convert text between AP, Chicago (18th ed.), MLA (9th ed.), and APA title case, sentence case, clean URL slugs, camelCase, and snake_case with Brand & Acronym Shield.',
      url: '/tools/case-converter/',
      keywords: [
        'case converter',
        'title case converter',
        'ap title case',
        'chicago 18th title case',
        'mla title case',
        'apa title case',
        'url slug generator',
        'camelcase',
        'snake_case',
        'caps lock fixer',
      ],
      badge: 'Smart Rules',
      featured: false,
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>',
    },
    {
      id: 'serp-pixel-checker',
      title: 'Title & Meta Pixel Width Checker',
      shortTitle: 'SERP Pixel Checker',
      category: 'Writing & SEO',
      description:
        'Measure real Google title tag and meta description pixel widths on desktop and mobile. Preview AI Overviews, bulk-check CSV lists, and copy clean HTML meta tags locally.',
      url: '/tools/serp-pixel-checker/',
      keywords: [
        'title tag pixel width checker',
        'meta description pixel width checker',
        'google serp preview',
        'ai overview serp simulator',
        'bulk title tag checker',
        'meta title length pixels',
        'serp snippet tool',
      ],
      badge: 'Canvas 2D',
      featured: false,
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M8 11h6"/></svg>',
    },
    {
      id: 'subnet-calculator',
      title: 'IPv4 Subnet Calculator & CIDR Visualizer',
      shortTitle: 'IPv4 Subnet Calc',
      category: 'Networking',
      description:
        'Calculate IPv4 subnet masks, network and broadcast addresses, wildcard masks, and usable host ranges with live interactive 32-bit binary octet visualization.',
      url: '/tools/subnet-calculator/',
      keywords: [
        'ipv4',
        'cidr',
        'subnet calculator',
        'subnet mask',
        'binary ip',
        'network engineering',
        'wildcard mask',
        'vlsm',
      ],
      badge: 'Binary Visualizer',
      featured: true,
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><rect x="2" y="3" width="6" height="5" rx="1"/><rect x="16" y="3" width="6" height="5" rx="1"/><rect x="9" y="16" width="6" height="5" rx="1"/><path d="M5 8v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8"/><line x1="12" y1="12" x2="12" y2="16"/></svg>',
    },
    {
      id: 'ipv6-subnet-calculator',
      title: 'IPv6 Subnet Calculator & Address Compressor',
      shortTitle: 'IPv6 Subnet Calc',
      category: 'Networking',
      description:
        'Calculate IPv6 network prefixes, usable /64 subnets, RFC 5952 canonical compression, and Modified EUI-64 link-local addresses with live 128-bit hextet visualization.',
      url: '/tools/ipv6-subnet-calculator/',
      keywords: [
        'ipv6',
        'ipv6 subnet calculator',
        'cidr',
        'rfc 5952',
        'ipv6 compressor',
        'eui-64',
        'mac to ipv6',
        '128-bit visualizer',
        'ip6.arpa',
      ],
      badge: '128-Bit BigInt',
      featured: false,
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><rect x="2" y="3" width="6" height="5" rx="1"/><rect x="16" y="3" width="6" height="5" rx="1"/><rect x="9" y="16" width="6" height="5" rx="1"/><path d="M5 8v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8"/><line x1="12" y1="12" x2="12" y2="16"/></svg>',
    },
    {
      id: 'pqc-overhead-calculator',
      title: 'Post-Quantum TLS & Packet Overhead Calculator',
      shortTitle: 'PQC Overhead Calc',
      category: 'Networking',
      description:
        'Calculate post-quantum key and signature wire sizes for ML-KEM, ML-DSA, FN-DSA, and SLH-DSA, and visualize TLS handshake bloat and MTU packet fragmentation.',
      url: '/tools/pqc-overhead-calculator/',
      keywords: [
        'post-quantum cryptography',
        'pqc',
        'ml-kem',
        'ml-dsa',
        'fn-dsa',
        'slh-dsa',
        'tls 1.3 handshake',
        'mtu fragmentation',
        'nist fips 203',
      ],
      badge: 'NIST FIPS 203/204',
      featured: false,
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    },
  {
    id: 'cbom-quantum-risk-scanner',
    title: 'CBOM & Quantum Risk Scanner',
    shortTitle: 'CBOM & Quantum Risk',
    description: 'Offline scanner for package.json, requirements.txt, go.mod, pom.xml & NGINX/OpenSSL configs. Audits Shor vs. Grover risks against NIST IR 8547 and exports CycloneDX 1.6/1.7 CBOM JSON.',
    url: '/tools/cbom-quantum-risk-scanner/',
    category: 'Networking',
    categoryLabel: 'Networking',
    badge: 'PQC · CBOM',
    keywords: ['cbom', 'cyclonedx', 'post-quantum', 'nist ir 8547', 'shor', 'grover', 'hndl', 'rsa', 'ecdsa', 'ml-kem', 'ml-dsa']
  ,
    iconSvg: '<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M9 12l2 2 4-4"></path></svg>'},
    {
      id: 'ssl-certificate-csr-decoder',
      title: 'SSL Certificate & CSR Decoder',
      shortTitle: 'SSL & CSR Decoder',
      category: 'Networking',
      categoryLabel: 'Networking',
      description:
        'Decode X.509 SSL certificates, PEM chains, DER files, and PKCS#10 CSRs locally in your browser. Inspect SANs, SPKI SHA-256 pins, key matches, and NIST PQC.',
      url: '/tools/ssl-certificate-csr-decoder/',
      keywords: [
        'ssl certificate decoder',
        'csr decoder',
        'x.509',
        'pem',
        'der',
        'asn.1',
        'spki',
        'pin-sha256',
        'ml-dsa',
        'slh-dsa',
        'ml-kem',
        'nist ir 8547',
      ],
      badge: 'X.509 · PQC',
      featured: false,
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    },
    {
      id: 'resistor-decoder',
      title: 'Resistor Color Code Decoder',
      shortTitle: 'Resistor Decoder',
      category: 'Electronics',
      description:
        'Decode 4-band, 5-band, and 6-band axial resistors with a live interactive SVG resistor body, exact resistance values in Ohms/kOhms/MOhms, tolerance range, and temperature coefficient (PPM).',
      url: '/tools/resistor-decoder/',
      keywords: [
        'resistor color code',
        '4 band resistor',
        '5 band resistor',
        '6 band resistor',
        'electronics calculator',
        'ohm decoder',
        'ppm',
      ],
      badge: '4 / 5 / 6-Band',
      featured: false,
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><line x1="2" y1="12" x2="6" y2="12"/><rect x="6" y="7" width="12" height="10" rx="2"/><line x1="9" y1="7" x2="9" y2="17"/><line x1="12" y1="7" x2="12" y2="17"/><line x1="15" y1="7" x2="15" y2="17"/><line x1="18" y1="12" x2="22" y2="12"/></svg>',
    },
    {
      id: 'smd-decoder',
      title: 'SMD Resistor & Capacitor Code Decoder',
      shortTitle: 'SMD Code Decoder',
      category: 'Electronics',
      description:
        'Decode 3-digit, 4-digit, R-notation, and EIA-96 SMD resistor markings, convert MLCC capacitor codes, and size LED series resistors with standard E24 values.',
      url: '/tools/smd-decoder/',
      keywords: [
        'smd resistor code',
        'eia-96 calculator',
        'smd capacitor decoder',
        '3 digit resistor',
        '4 digit resistor',
        'mlcc capacitor code',
        'led series resistor',
        'pcb repair',
      ],
      badge: 'EIA-96 & MLCC',
      featured: false,
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><rect x="6" y="7" width="12" height="10" rx="1.5"/><path d="M2 9h4M2 15h4M18 9h4M18 15h4"/><line x1="10" y1="12" x2="14" y2="12"/></svg>',
    },
    {
      id: 'pcb-trace-calculator',
      title: 'PCB Trace Width & Voltage Drop Calculator (IPC-2221)',
      shortTitle: 'PCB Trace Calculator',
      category: 'Electronics',
      description:
        'Calculate safe external and internal PCB trace widths in mils and mm, simulate 2× round-trip VCC + GND voltage drop, check JLCPCB/PCBWay DRC limits, and copy KiCad net specs.',
      url: '/tools/pcb-trace-calculator/',
      keywords: [
        'pcb trace width calculator',
        'ipc 2221 calculator',
        'pcb voltage drop calculator',
        '2 oz copper trace current',
        'kicad trace width',
        'mils to mm pcb',
      ],
      badge: 'IPC-2221 Lab',
      featured: false,
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 17v-5l4-4h6"/><circle cx="7" cy="17" r="1.5"/><circle cx="17" cy="8" r="1.5"/><path d="M13 17h4v-4"/></svg>',
    },
    {
      id: 'voltage-divider-calculator',
      title: 'Voltage Divider Calculator & E-Series Pair Finder',
      shortTitle: 'Voltage Divider Calculator',
      category: 'Electronics',
      description:
        'Calculate loaded and unloaded voltage dividers with worst-case tolerance, STM32/ESP32 ADC impedance DRC, RC bandwidth, regulator Vref feedback, and E12/E24/E96 resistor matching.',
      url: '/tools/voltage-divider-calculator/',
      keywords: [
        'voltage divider calculator',
        'voltage divider with load',
        '5v to 3.3v resistor divider',
        'e24 resistor pair finder',
        'e96 resistor divider',
        'regulator feedback resistor calculator',
      ],
      badge: 'E12 / E24 / E96 Lab',
      featured: false,
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><path d="M12 2v4l-3 2 6 3-6 3 6 3-3 2v3"/><path d="M12 12h7"/><circle cx="19" cy="12" r="2"/></svg>',
    },
    {
      id: 'ps5-storage-calculator',
      title: 'PS5 "Can I Fit GTA 6?" Storage Calculator & Visualizer',
      shortTitle: 'PS5 Storage Calc',
      category: 'Gaming',
      description:
        'Calculate true usable PS5 SSD capacity across Standard, Slim, and Pro models, stack your installed games, and see exactly how much headroom remains for Grand Theft Auto VI.',
      url: '/tools/ps5-storage-calculator/',
      keywords: [
        'ps5 storage calculator',
        'gta 6 file size',
        'ps5 ssd usable space',
        'ps5 slim storage',
        'ps5 pro 2tb',
        'game storage planner',
      ],
      badge: 'SSD Visualizer',
      featured: false,
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><line x1="7" y1="9" x2="17" y2="9"/><line x1="7" y1="15" x2="11" y2="15"/><circle cx="16.5" cy="15" r="1"/></svg>',
    },
    {
      id: 'sensitivity-converter',
      title: 'Mouse Sensitivity Converter — eDPI & FOV',
      shortTitle: 'Sensitivity Converter',
      category: 'Gaming',
      description:
        'Convert mouse sensitivity, eDPI, cm/360° distance, and focal-length FOV across Valorant, CS2, Apex Legends, CoD, Overwatch 2, R6 Siege, and Fortnite with a live mousepad ruler.',
      url: '/tools/sensitivity-converter/',
      keywords: [
        'mouse sensitivity converter',
        'edpi calculator',
        'cm per 360',
        'valorant to cs2 sensitivity',
        'fov converter',
      ],
      badge: 'Interactive HUD',
      featured: true,
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="12" y1="3" x2="12" y2="7"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="3" y1="12" x2="7" y2="12"/><line x1="17" y1="12" x2="21" y2="12"/><circle cx="12" cy="12" r="2"/></svg>',
    },
    {
      id: 'gamepad-tester',
      title: 'Gamepad & Controller Drift Tester',
      shortTitle: 'Gamepad Tester',
      category: 'Gaming',
      description:
        'Measure analog stick drift, calculate exact in-game deadzones, test 360° Hall Effect & TMR circularity error, monitor polling rate (Hz), and export a Controller Health Card PNG.',
      url: '/tools/gamepad-tester/',
      keywords: [
        'gamepad tester',
        'controller drift test',
        'stick drift checker',
        'circularity error test',
        'hall effect joystick test',
        'ps5 dualsense drift',
        'xbox controller test',
      ],
      badge: '60fps+ Lab',
      featured: false,
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="15" y1="13" x2="15.01" y2="13"/><line x1="18" y1="11" x2="18.01" y2="11"/><rect x="2" y="6" width="20" height="12" rx="4"/></svg>',
    },
    {
      id: 'valorant-crosshair-builder',
      title: 'Valorant Crosshair Builder & Stretched Preview',
      shortTitle: 'Valorant Crosshair',
      category: 'Gaming',
      description:
        'Build, import, and share Valorant crosshair codes with live 4:3/5:4 stretched preview, custom ADS & Sniper layers, clash checks, a saved Locker, and PNG Share Cards.',
      url: '/tools/valorant-crosshair-builder/',
      keywords: [
        'valorant crosshair builder',
        'valorant crosshair generator',
        'valorant crosshair codes',
        'stretched res crosshair preview',
        'valorant pro crosshairs',
        'custom hex crosshair valorant',
      ],
      badge: 'Live Lab',
      featured: false,
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><circle cx="12" cy="12" r="7"/><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>',
    },
    {
      id: 'signature-cleaner',
      title: 'Signature & Left Thumbprint Cleaner',
      shortTitle: 'Signature Cleaner',
      category: 'Exam & Student Kit',
      description:
        'Strip ruled notebook lines and camera shadows from raw signature or left-thumbprint photos, sharpen black/blue ink onto pure #FFFFFF white, and send straight to Exam Resizer.',
      url: '/tools/signature-cleaner/',
      keywords: [
        'signature cleaner',
        'remove notebook lines signature',
        'left thumb impression cleaner',
        'ssc signature white background',
        'upsc signature maker',
        'ibps thumbprint cleaner',
      ],
      badge: 'Pure White Ink',
      featured: false,
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    },
    {
      id: 'photo-name-date',
      title: 'Passport Photo Name & Date (DOP) Maker',
      shortTitle: 'Photo Name & DOP',
      category: 'Exam & Student Kit',
      description:
        'Add candidate name and Date of Photo (DOP) on a crisp white strip for SSC, UPSC, NEET, and JEE forms, export a 6-copy 4×6 print sheet, or hand off to Exam Resizer.',
      url: '/tools/photo-name-date/',
      keywords: [
        'passport photo name date maker',
        'dop photo maker ssc',
        'date of photo upsc neet',
        '4x6 passport print sheet',
        'name and date on photo',
      ],
      badge: '4×6 Print Sheet',
      featured: false,
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8 16a4 4 0 0 1 8 0"/><line x1="8" y1="19" x2="16" y2="19"/></svg>',
    },
    {
      id: 'exam-photo-resizer',
      title: 'Exam Photo, Signature & Document PDF Resizer',
      shortTitle: 'Exam Photo & PDF',
      category: 'Exam & Student Kit',
      description:
        'Resize passport photos, signatures (10–20KB, 20–100KB), and multi-page scanned PDFs (under 256KB) with exact pixels and 200/300 DPI for SSC, UPSC, NEET, and college forms.',
      url: '/tools/exam-photo-resizer/',
      keywords: [
        'exam photo resizer',
        'ssc signature resizer 10kb to 20kb',
        'upsc 3 signature vertical',
        'neet photo signature resizer',
        'compress pdf under 256kb mahadbt',
        '200 dpi 300 dpi converter',
      ],
      badge: 'SSC / UPSC / PDF',
      featured: false,
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
    },
    {
      id: 'pdf-target-kb',
      title: 'PDF Target KB Compressor & Marksheet Merger',
      shortTitle: 'PDF Target KB',
      category: 'Exam & Student Kit',
      description:
        'Merge 10th/12th marksheets, caste certificates, and ID proofs into one PDF and compress to exact 100 KB, 200 KB, or 256 KB limits for MahaDBT, NSP, and NTA portals.',
      url: '/tools/pdf-target-kb/',
      keywords: [
        'pdf target kb compressor',
        'compress pdf under 100kb',
        'merge marksheet pdf mahadbt',
        'pdf size reducer exam form',
        '256kb pdf compressor',
      ],
      badge: 'Under 100/256 KB',
      featured: false,
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M12 18v-6"/><path d="m9 15 3 3 3-3"/></svg>',
    },
    {
      id: 'exam-age-calculator',
      title: 'Exam Age Eligibility & Cut-Off Calculator',
      shortTitle: 'Exam Age Calc',
      category: 'Exam & Student Kit',
      description:
        'Calculate exact age in years, months, and days on official notification cut-off dates and verify category-wise age relaxation for UPSC CSE, SSC CGL, IBPS, and Agniveer.',
      url: '/tools/exam-age-calculator/',
      keywords: [
        'exam age calculator',
        'upsc age limit calculator',
        'ssc cgl cut off date age',
        'ibps age eligibility calculator',
        'obc sc st age relaxation',
      ],
      badge: 'UPSC / SSC / IBPS',
      featured: false,
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="m9 16 2 2 4-4"/></svg>',
    },
    {
      id: "awg-wire-gauge-calculator",
      title: "AWG Wire Gauge Calculator - Ampacity, DC & Voltage Drop",
      shortTitle: "AWG Wire Gauge Calc",
      category: "Electronics",
      description: "AWG wire gauge & ampacity calculator for DC/AC voltage drop (12V–480V), copper & aluminum (60°C–90°C). Includes NEC 310.16 & 16–30 AWG charts.",
      url: "/tools/awg-wire-gauge-calculator/",
      keywords: [
        "awg wire gauge calculator",
        "voltage drop calculator",
        "wire ampacity",
        "copper wire size",
      ],
      badge: "NEC / Ampacity",
      featured: false,
      iconSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"w-5 h-5\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 3v3\"/><path d=\"M12 18v3\"/><path d=\"M3 12h3\"/><path d=\"M18 12h3\"/></svg>",
    },
    {
      id: "battery-runtime-calculator",
      title: "Battery Runtime & Ah to Wh Calculator",
      shortTitle: "Battery Runtime Calc",
      category: "Electronics",
      description: "Free Battery Runtime & Amp-Hours to Watt-Hours calculator for LiFePO4, AGM & lead-acid banks with DoD, Peukert effect, inverter loss & timeline SVG.",
      url: "/tools/battery-runtime-calculator/",
      keywords: [
        "battery runtime calculator",
        "inverter backup time",
        "peukert calculator",
        "ah to hours",
      ],
      badge: "Peukert / DoD",
      featured: true,
      iconSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"w-5 h-5\" aria-hidden=\"true\"><rect x=\"2\" y=\"7\" width=\"16\" height=\"10\" rx=\"2\"/><line x1=\"22\" y1=\"11\" x2=\"22\" y2=\"13\"/><line x1=\"6\" y1=\"10\" x2=\"6\" y2=\"14\"/><line x1=\"10\" y1=\"10\" x2=\"10\" y2=\"14\"/></svg>",
    },
    {
      id: "led-resistor-calculator",
      title: "LED Series & Parallel Resistor Calculator",
      shortTitle: "LED Resistor Calc",
      category: "Electronics",
      description: "LED series & parallel resistor calculator with live wiring SVG, 4-band color code, SMD marking, wattage check & E12/E24 values for 3.3V, 5V, 12V, 14.4V & 24V.",
      url: "/tools/led-resistor-calculator/",
      keywords: [
        "led resistor calculator",
        "led series parallel resistor",
        "current limiting resistor",
      ],
      badge: "Series / Parallel",
      featured: false,
      iconSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"w-5 h-5\" aria-hidden=\"true\"><path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\"/><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/></svg>",
    },
    {
      id: "nec-conduit-fill-calculator",
      title: "NEC Conduit Fill & Sizing Calculator (EMT, PVC & Rigid)",
      shortTitle: "NEC Conduit Fill",
      category: "Electronics",
      description: "Free NEC conduit fill & sizing calculator with EMT, PVC Sch 40/80 & RMC pipe fill charts. Size THHN/THWN-2 & XHHW wires, 40% fill, jam ratio & 60% nipples.",
      url: "/tools/nec-conduit-fill-calculator/",
      keywords: [
        "nec conduit fill calculator",
        "conduit sizing calculator nec",
        "emt fill chart",
        "pvc conduit fill chart",
        "nec pipe fill chart",
        "conduit sizer",
      ],
      badge: "NEC Ch. 9",
      featured: false,
      iconSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"w-5 h-5\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"9.5\" cy=\"10\" r=\"2\"/><circle cx=\"14.5\" cy=\"10\" r=\"2\"/><circle cx=\"12\" cy=\"14.5\" r=\"2\"/></svg>",
    },
    {
      id: "off-grid-solar-calculator",
      title: "Off-Grid Solar System Sizing Calculator",
      shortTitle: "Off-Grid Solar Calc",
      category: "Electronics",
      description: "Off-grid solar system sizing calculator for panels, LiFePO4/AGM batteries, MPPT amps & inverters. Includes 12V/24V/48V builds, cold Voc & PSH table.",
      url: "/tools/off-grid-solar-calculator/",
      keywords: [
        "off grid solar calculator",
        "solar panel sizing",
        "battery bank calculator",
        "inverter sizing",
      ],
      badge: "PV / Battery",
      featured: false,
      iconSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"w-5 h-5\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"m17.66 17.66 1.41 1.41\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"m6.34 17.66-1.41 1.41\"/><path d=\"m19.07 4.93-1.41 1.41\"/></svg>",
    },
    {
      id: "ohms-law-calculator",
      title: "Ohm's Law & Watts Calculator (V, I, R, P)",
      shortTitle: "Ohm's Law Calc",
      category: "Electronics",
      description: "Free Ohm",
      url: "/tools/ohms-law-calculator/",
      keywords: [
        "ohms law calculator",
        "power watts amps volts",
        "resistance calculator",
        "dc circuit",
      ],
      badge: "V = I × R",
      featured: false,
      iconSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"w-5 h-5\" aria-hidden=\"true\"><polygon points=\"13 2 3 14 12 14 11 22 21 10 12 10 13 2\"/></svg>",
    },
    {
      id: "us-tax-calculator",
      title: "US 1099 & W-2 Tax Calculator (2026–2027)",
      shortTitle: "US 1099 & W-2 Tax",
      category: "Finance",
      description: "Free 2026 & 2027 US federal & state tax calculator for 1099 freelancers and W-2 earners. Estimate 15.3% SE tax, 20% QBI, overtime/tips deductions & 1040-ES.",
      url: "/tools/us-tax-calculator/",
      keywords: [
        "us tax calculator 2026 2027",
        "1099 tax calculator",
        "w2 paycheck calculator",
        "fica qbi 1040-es",
      ],
      badge: "2026 & 2027 IRS",
      featured: true,
      iconSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"w-5 h-5\" aria-hidden=\"true\"><line x1=\"12\" y1=\"2\" x2=\"12\" y2=\"22\"/><path d=\"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6\"/></svg>",
    },
    {
      id: "subscription-audit-calculator",
      title: "Subscription Audit Calculator & CSV Leak Scanner",
      shortTitle: "Subscription Audit",
      category: "Finance",
      description: "Free client-side subscription audit calculator & bank CSV scanner. Spot unused recurring charges, see cost in work hours, and plan cancellations—100% private in your browser.",
      url: "/tools/subscription-audit-calculator/",
      keywords: [
        "subscription audit calculator",
        "unused subscription tracker",
        "recurring charge scanner csv",
        "cancel subscription directory",
        "subscription cost calculator",
      ],
      badge: "CSV Scanner",
      featured: true,
      iconSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"w-5 h-5\" aria-hidden=\"true\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"2\"/><line x1=\"2\" y1=\"10\" x2=\"22\" y2=\"10\"/></svg>",
    },
    {
      id: "csv-to-qbo-converter",
      title: "CSV to QBO Converter (QuickBooks Safe)",
      shortTitle: "CSV to QBO",
      category: "Finance",
      description: "Convert bank and credit card CSV statements into Error OL-222 & OL-221-A safe QuickBooks .qbo files locally in your browser with multi-CSV merge and balance audit.",
      url: "/tools/csv-to-qbo-converter/",
      keywords: [
        "csv to qbo converter",
        "quickbooks qbo file converter",
        "error ol-222 fix",
        "bank csv to quickbooks",
      ],
      badge: "QuickBooks .QBO",
      featured: false,
      iconSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"w-5 h-5\" aria-hidden=\"true\"><path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><polyline points=\"14 2 14 8 20 8\"/><line x1=\"8\" y1=\"13\" x2=\"16\" y2=\"13\"/><line x1=\"8\" y1=\"17\" x2=\"16\" y2=\"17\"/></svg>",
    },
    {
      id: "bank-statement-pdf-to-csv",
      title: "Free Bank Statement PDF to CSV & Excel",
      shortTitle: "Bank PDF to CSV",
      category: "Finance",
      description: "Turn digital bank statement PDFs into clean CSV or Excel (.xlsx) locally in your browser—no uploads, no signup, QuickBooks & Xero presets with balance checks.",
      url: "/tools/bank-statement-pdf-to-csv/",
      keywords: [
        "bank statement pdf to csv",
        "bank statement pdf to excel",
        "pdf to quickbooks csv",
        "pdf to xero csv",
        "convert bank pdf locally",
      ],
      badge: "PDF to CSV/XLSX",
      featured: true,
      iconSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"w-5 h-5\" aria-hidden=\"true\"><path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><polyline points=\"14 2 14 8 20 8\"/><path d=\"M12 18v-6\"/><path d=\"m9 15 3-3 3 3\"/></svg>",
    },
  ];

  const TOOL_CATEGORIES = [
    'All',
    'Electronics',
    'Networking',
    'Gaming',
    'Writing & SEO',
    'Exam & Student Kit',
    'Finance',
  ];

  function filterTools(category, query) {
    const normalizedCategory = (category || 'All').trim();
    const normalizedQuery = (query || '').trim().toLowerCase();

    return TOOLS_REGISTRY.filter(function (tool) {
      const matchesCategory =
        normalizedCategory === 'All' || tool.category === normalizedCategory;

      if (!matchesCategory) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      const haystack = [
        tool.title,
        tool.shortTitle,
        tool.category,
        tool.description,
        tool.badge,
      ]
        .concat(tool.keywords || [])
        .join(' ')
        .toLowerCase();

      return haystack.indexOf(normalizedQuery) !== -1;
    });
  }

  function getRelatedTools(currentToolId, count) {
    const limit = typeof count === 'number' && count > 0 ? count : 3;
    const current = TOOLS_REGISTRY.find(function (t) {
      return t.id === currentToolId;
    });
    const others = TOOLS_REGISTRY.filter(function (t) {
      return t.id !== currentToolId;
    });

    if (!current) {
      return others.slice(0, limit);
    }

    const sameCategory = others
      .filter(function (t) {
        return t.category === current.category;
      })
      .sort(function (a, b) {
        if (currentToolId === 'cbom-quantum-risk-scanner') {
          if (a.id === 'pqc-overhead-calculator') return -1;
          if (b.id === 'pqc-overhead-calculator') return 1;
        }
        return 0;
      });
    const differentCategory = others.filter(function (t) {
      return t.category !== current.category;
    });

    return sameCategory.concat(differentCategory).slice(0, limit);
  }

  const exported = {
    TOOLS_REGISTRY: TOOLS_REGISTRY,
    TOOL_CATEGORIES: TOOL_CATEGORIES,
    filterTools: filterTools,
    getRelatedTools: getRelatedTools,
  };

  if (typeof window !== 'undefined') {
    window.TOOLS_REGISTRY = TOOLS_REGISTRY;
    window.TOOL_CATEGORIES = TOOL_CATEGORIES;
    window.MohitToolsData = exported;
  }

  if (typeof globalScope !== 'undefined' && typeof window === 'undefined') {
    globalScope.TOOLS_REGISTRY = TOOLS_REGISTRY;
    globalScope.MohitToolsData = exported;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = exported;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
