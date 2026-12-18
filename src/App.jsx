import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  X,
  ExternalLink,
  Award,
  Sparkles,
  ChevronUp,
  ChevronDown,
  Menu
} from 'lucide-react';

/**
 * Data Proyek untuk Vertical Scroll Showcase
 */
const PROJECTS_DATA = [
  {
    id: 'proj-1',
    title: 'NOCTURNE OS',
    subtitle: 'Minimalist Spatial Interface',
    year: '2025',
    category: 'UI/UX Design & System',
    description:
      'Eksplorasi sistem antarmuka berbasis monokromatik dengan fokus pada tipografi eksperimental, kontras tinggi, dan mikro-interaksi yang halus.',
    tags: ['Figma', 'Design System', 'Prototyping'],
    accent: 'from-zinc-200 via-white to-zinc-300',
    previewStyle: 'architectural'
  },
  {
    id: 'proj-2',
    title: 'KINETIC ARCHIVE',
    subtitle: 'Interactive Digital Exhibition',
    year: '2025',
    category: 'Creative Frontend',
    description:
      'Platform kurasi karya seni digital dengan navigasi asimetris dan transisi berbasis gulir (scroll-driven) untuk pengalaman galeri yang imersif.',
    tags: ['React', 'Tailwind CSS', 'Motion'],
    accent: 'from-neutral-100 via-zinc-50 to-neutral-200',
    previewStyle: 'editorial'
  },
  {
    id: 'proj-3',
    title: 'AETHER STUDIO',
    subtitle: 'Architectural Portfolio Web',
    year: '2024',
    category: 'Web Design & Dev',
    description:
      'Perancangan ulang identitas digital studio arsitektur modern dengan pendekatan grid Swiss dan tata letak ruang kosong (whitespace) yang lega.',
    tags: ['UI/UX', 'React.js', 'Responsive'],
    accent: 'from-white via-neutral-100 to-zinc-200',
    previewStyle: 'minimal'
  },
  {
    id: 'proj-4',
    title: 'SYNTHESIS LAB',
    subtitle: 'AI Creative Workflow Tool',
    year: '2024',
    category: 'Product Design',
    description:
      'Antarmuka aplikasi produktivitas berbasis kecerdasan buatan yang menyederhanakan alur kerja desainer dari wireframe hingga kode produksi.',
    tags: ['Product UI', 'Figma', 'User Research'],
    accent: 'from-zinc-100 via-white to-neutral-200',
    previewStyle: 'grid'
  },
  {
    id: 'proj-5',
    title: 'MONOLITH TYPE',
    subtitle: 'Variable Font Specimen',
    year: '2024',
    category: 'Typography & Web',
    description:
      'Halaman spesimen interaktif untuk pengujian huruf variabel (variable typography) dengan pengaturan kerning, weight, dan kontras secara real-time.',
    tags: ['Typography', 'JavaScript', 'CSS'],
    accent: 'from-neutral-200 via-white to-zinc-100',
    previewStyle: 'typo'
  }
];

/**
 * Data Sertifikat & Eksplorasi (12 Sertifikat UI/UX, Product Design & Frontend)
 */
const CERTIFICATES_DATA = [
  {
    id: 'cert-1',
    title: 'Google UX Design Professional',
    issuer: 'Coursera / Google',
    year: '2025',
    credentialId: 'GUX-882910',
    summary: 'Spesialisasi perancangan pengalaman pengguna end-to-end, riset pengguna, wireframing, dan usability testing.'
  },
  {
    id: 'cert-2',
    title: 'Advanced Design Systems in Figma',
    issuer: 'Designership Academy',
    year: '2025',
    credentialId: 'FIG-44102',
    summary: 'Arsitektur token desain, auto-layout tingkat lanjut, komponen multi-varian, dan dokumentasi handoff.'
  },
  {
    id: 'cert-3',
    title: 'Frontend Web Developer Expert',
    issuer: 'Dicoding Indonesia',
    year: '2024',
    credentialId: 'DCD-90128',
    summary: 'Pengembangan aplikasi web modern responsif, aksesibilitas (WCAG), serta optimasi performa antarmuka.'
  },
  {
    id: 'cert-4',
    title: 'Interactive Web & Motion Design',
    issuer: 'Awwwards Academy',
    year: '2024',
    credentialId: 'AWW-33190',
    summary: 'Prinsip koreografi animasi web, mikro-interaksi, dan penceritaan visual pada halaman portofolio kreatif.'
  },
  {
    id: 'cert-5',
    title: 'Human-Computer Interaction',
    issuer: 'Interaction Design Foundation',
    year: '2024',
    credentialId: 'IDF-77215',
    summary: 'Psikologi kognitif dalam desain antarmuka, hierarki visual, dan perancangan sistem navigasi intuitif.'
  },
  {
    id: 'cert-6',
    title: 'React & Modern UI Architecture',
    issuer: 'Frontend Masters',
    year: '2023',
    credentialId: 'FEM-51904',
    summary: 'Pola desain komponen React, manajemen state, dan integrasi utility-first CSS yang skalabel.'
  },
  {
    id: 'cert-7',
    title: 'Product Design & Strategy',
    issuer: 'Reforge / Product School',
    year: '2025',
    credentialId: 'PRD-61820',
    summary: 'Perumusan strategi produk digital, validasi hipotesis desain, serta pengukuran metrik pengalaman pengguna.'
  },
  {
    id: 'cert-8',
    title: 'Accessibility & Inclusive Design',
    issuer: 'W3C / edX',
    year: '2024',
    credentialId: 'W3C-19402',
    summary: 'Standar aksesibilitas web global (WCAG 2.2), kontras tipografi, dan navigasi inklusif untuk semua pengguna.'
  },
  {
    id: 'cert-9',
    title: 'UI Typography & Swiss Grid Systems',
    issuer: 'Typewolf / Editorial Lab',
    year: '2024',
    credentialId: 'TYP-20941',
    summary: 'Penguasaan skala modular tipografi, ritme vertikal, dan komposisi tata letak asimetris modern.'
  },
  {
    id: 'cert-10',
    title: 'Micro-Interactions & Prototyping',
    issuer: 'SuperHi Creative Coding',
    year: '2023',
    credentialId: 'SHI-77412',
    summary: 'Perancangan transisi antarmuka berbasis fisika dan purwarupa interaktif tingkat lanjut.'
  },
  {
    id: 'cert-11',
    title: 'Tailwind CSS & Design Tokens',
    issuer: 'Tailwind Labs Workshop',
    year: '2023',
    credentialId: 'TWD-55819',
    summary: 'Implementasi sistem desain terpadu menggunakan utility-first CSS dan arsitektur tema multi-mode.'
  },
  {
    id: 'cert-12',
    title: 'User Research & Usability Testing',
    issuer: 'Nielsen Norman Group (NN/g)',
    year: '2023',
    credentialId: 'NNG-94013',
    summary: 'Metode wawancara pengguna, heuristic evaluation, dan analisis perilaku untuk peningkatan konversi produk.'
  }
];

/**
 * Daftar Navigasi Utama
 */
const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'bio', label: 'Bio' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' }
];

export default function App() {
  // State untuk section aktif
  const [activeSection, setActiveSection] = useState('home');
  // State untuk tema ('dark' sesuai referensi utama, 'light' sebagai toggle interaktif)
  const [theme, setTheme] = useState('dark');
  // State untuk jenis huruf ('sans' vs 'mono' sesuai toggle kiri bawah pada referensi)
  const [fontMode, setFontMode] = useState('sans');
  // State untuk proyek yang sedang berada di tengah fokus vertical scroll
  const [focusedProjectIdx, setFocusedProjectIdx] = useState(1);
  // State modal detail proyek / sertifikat
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);
  // State untuk menampilkan semua sertifikat (See more / Show less)
  const [showAllCerts, setShowAllCerts] = useState(false);
  // State salin email
  const [copiedEmail, setCopiedEmail] = useState(false);
  // State menu mobile
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Ref untuk container vertical scroll di bagian Projects
  const projectScrollRef = useRef(null);

  const isDark = theme === 'dark';

  /**
   * Fungsi untuk menggulir vertical showcase ke proyek tertentu
   */
  const scrollToProject = (index) => {
    const container = projectScrollRef.current;
    if (!container) return;
    const clampedIndex = Math.max(0, Math.min(PROJECTS_DATA.length - 1, index));
    const cards = container.querySelectorAll('[data-project-card]');
    if (cards[clampedIndex]) {
      cards[clampedIndex].scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
      setFocusedProjectIdx(clampedIndex);
    }
  };

  /**
   * Mendeteksi kartu proyek mana yang paling dekat dengan titik tengah container saat di-scroll
   */
  const handleProjectScroll = () => {
    const container = projectScrollRef.current;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const containerCenter = containerRect.top + containerRect.height / 2;

    const cards = container.querySelectorAll('[data-project-card]');
    let closestIdx = 0;
    let minDistance = Infinity;

    cards.forEach((card, idx) => {
      const rect = card.getBoundingClientRect();
      const cardCenter = rect.top + rect.height / 2;
      const distance = Math.abs(containerCenter - cardCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closestIdx = idx;
      }
    });

    if (closestIdx !== focusedProjectIdx) {
      setFocusedProjectIdx(closestIdx);
    }
  };

  // Inisialisasi posisi scroll proyek di item ke-2 (index 1) saat masuk ke tab Projects
  useEffect(() => {
    if (activeSection === 'projects') {
      const timer = setTimeout(() => {
        scrollToProject(1);
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [activeSection]);

  // Navigasi keyboard (ArrowUp / ArrowDown) untuk berpindah antar section atau proyek
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedProject || selectedCert) {
        if (e.key === 'Escape') {
          setSelectedProject(null);
          setSelectedCert(null);
        }
        return;
      }

      if (activeSection === 'projects') {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          scrollToProject(focusedProjectIdx + 1);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          scrollToProject(focusedProjectIdx - 1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSection, focusedProjectIdx, selectedProject, selectedCert]);

  const handleCopyEmail = () => {
    const email = 'dzakwan.nuraqli@design.io';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-500 selection:bg-white selection:text-black ${
        isDark ? 'bg-[#080808] text-[#F2F2F2]' : 'bg-[#F4F4F2] text-[#111111]'
      } ${fontMode === 'mono' ? 'font-mono' : 'font-sans'} relative overflow-x-hidden`}
    >
      {/* Custom Styles untuk Film Grain Noise, Custom Scrollbar & Animasi */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400;500;600&family=JetBrains+Mono:wght@300;400;500&display=swap');

        .font-sans {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .font-mono {
          font-family: 'JetBrains Mono', monospace;
        }

        /* Tekstur Film Grain / Noise halus menyerupai referensi */
        .noise-overlay {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.065'/%3E%3C/svg%3E");
        }

        /* Menyembunyikan scrollbar standar pada showcase proyek agar bersih */
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        /* Custom scrollbar minimalis untuk daftar sertifikat saat diperluas */
        .cert-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .cert-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .cert-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(150, 150, 150, 0.35);
          border-radius: 9999px;
        }
        .cert-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(150, 150, 150, 0.6);
        }

        /* Animasi transisi halus antar section */
        @keyframes fadeSlideIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-section {
          animation: fadeSlideIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* Layer Tekstur Noise & Pencahayaan Ambient Halus */}
      <div className="pointer-events-none fixed inset-0 z-10 noise-overlay" />
      <div
        className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-700 ${
          isDark
            ? 'opacity-100 bg-[radial-gradient(circle_at_22%_35%,rgba(255,255,255,0.065)_0%,rgba(8,8,8,0)_55%)]'
            : 'opacity-60 bg-[radial-gradient(circle_at_22%_35%,rgba(0,0,0,0.04)_0%,rgba(244,244,242,0)_55%)]'
        }`}
      />

      {/* =====================================================================
          EDGE CONTROLS (KIRI LUAR FRAME - VERTIKAL ROTATED SEPERTI REFERENSI)
      ===================================================================== */}
      <div className="hidden md:flex fixed left-2.5 bottom-12 z-30 flex-col items-center gap-7 select-none">
        {/* Font Mode Switcher: MONOSPACED */}
        <button
          onClick={() => setFontMode(fontMode === 'mono' ? 'sans' : 'mono')}
          className="group flex items-center gap-2 text-[10px] tracking-[0.22em] uppercase opacity-75 hover:opacity-100 transition-opacity cursor-pointer"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          title="Ubah gaya tipografi (Sans / Monospaced)"
        >
          <span
            className={`inline-block w-2 h-2 border transition-colors ${
              fontMode === 'mono'
                ? isDark
                  ? 'bg-white border-white'
                  : 'bg-black border-black'
                : isDark
                ? 'border-white/50 bg-transparent'
                : 'border-black/50 bg-transparent'
            }`}
          />
          <span>MONOSPACED</span>
        </button>

        {/* Theme Switcher: DARK / LIGHT */}
        <div
          className="flex items-center gap-4 text-[10px] tracking-[0.22em] uppercase"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          <button
            onClick={() => setTheme('dark')}
            className={`flex items-center gap-1.5 transition-opacity cursor-pointer ${
              isDark ? 'opacity-100 font-medium' : 'opacity-45 hover:opacity-80'
            }`}
          >
            <span
              className={`inline-block w-2 h-2 border ${
                isDark ? 'bg-white border-white' : 'border-black/50 bg-transparent'
              }`}
            />
            <span>DARK</span>
          </button>

          <button
            onClick={() => setTheme('light')}
            className={`flex items-center gap-1.5 transition-opacity cursor-pointer ${
              !isDark ? 'opacity-100 font-medium' : 'opacity-45 hover:opacity-80'
            }`}
          >
            <span
              className={`inline-block w-2 h-2 border ${
                !isDark ? 'bg-black border-black' : 'border-white/50 bg-transparent'
              }`}
            />
            <span>LIGHT</span>
          </button>
        </div>
      </div>

      {/* =====================================================================
          OUTER VIEWPORT FRAME (BINGKAI TIPIS SEPERTI REFERENSI KEITA YAMADA)
      ===================================================================== */}
      <div className="relative z-20 min-h-screen md:h-screen w-full p-3 sm:p-5 md:p-7 flex flex-col">
        <div
          className={`relative flex-1 w-full border transition-colors duration-500 flex flex-col justify-between overflow-hidden ${
            isDark ? 'border-white/20 bg-[#080808]/60' : 'border-black/20 bg-white/60'
          }`}
        >
          {/* =================================================================
              MOBILE TOP BAR (Hanya tampil di layar kecil)
          ================================================================= */}
          <div
            className={`flex md:hidden items-center justify-between px-5 py-4 border-b ${
              isDark ? 'border-white/15' : 'border-black/15'
            }`}
          >
            <div>
              <p className="text-sm font-medium tracking-tight">M. Dzakwan Nur Aqli</p>
              <p className="text-[11px] opacity-60">UI/UX Designer & Developer</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setTheme(isDark ? 'light' : 'dark')}
                className={`px-2.5 py-1.5 text-[10px] uppercase tracking-widest border ${
                  isDark ? 'border-white/25' : 'border-black/25'
                }`}
              >
                {isDark ? 'Light' : 'Dark'}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2 border ${isDark ? 'border-white/25' : 'border-black/25'}`}
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Mobile Dropdown Navigation */}
          {mobileMenuOpen && (
            <div
              className={`md:hidden px-5 py-4 border-b flex flex-wrap gap-3 ${
                isDark ? 'bg-[#0C0C0C] border-white/15' : 'bg-[#EFEFED] border-black/15'
              }`}
            >
              {NAV_ITEMS.map((item) => {
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveSection(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`px-3 py-1.5 text-xs tracking-wide border transition-all ${
                      active
                        ? isDark
                          ? 'bg-white text-black border-white font-medium'
                          : 'bg-black text-white border-black font-medium'
                        : isDark
                        ? 'border-white/20 opacity-75'
                        : 'border-black/20 opacity-75'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                onClick={() => setFontMode(fontMode === 'mono' ? 'sans' : 'mono')}
                className={`px-3 py-1.5 text-xs border ${
                  isDark ? 'border-white/20 opacity-75' : 'border-black/20 opacity-75'
                }`}
              >
                Font: {fontMode === 'mono' ? 'Mono' : 'Sans'}
              </button>
            </div>
          )}

          {/* =================================================================
              MAIN INNER CANVAS GRID (PERSISTENT LEFT NAV + DYNAMIC RIGHT AREA)
          ================================================================= */}
          <div className="relative flex-1 w-full h-full grid grid-cols-1 md:grid-cols-12 px-6 sm:px-10 md:px-12 py-8 md:py-11 overflow-y-auto md:overflow-hidden">
            {/* KOLOM KIRI: HEADER (Pada Home) & PERSISTENT VERTICAL NAVIGATION */}
            <div className="md:col-span-4 lg:col-span-4 flex flex-col justify-between z-20">
              {/* Header Nama & Peran — tampil besar di Home, dan tetap elegan di section lain */}
              <div>
                {activeSection === 'home' ? (
                  <div className="hidden md:block animate-section">
                    <h1 className="text-3xl lg:text-[42px] xl:text-[48px] font-light tracking-[-0.03em] leading-[1.08]">
                      Muhammad Dzakwan
                      <br />
                      Nur Aqli
                    </h1>
                    <p
                      className={`mt-2.5 text-xs lg:text-sm tracking-wide font-light ${
                        isDark ? 'text-white/65' : 'text-black/65'
                      }`}
                    >
                      UI/UX Designer &amp; Frontend Developer
                    </p>
                  </div>
                ) : (
                  <button
                    onClick={() => setActiveSection('home')}
                    className="hidden md:block text-left group cursor-pointer"
                  >
                    <p className="text-sm font-normal tracking-tight opacity-85 group-hover:opacity-100 transition-opacity">
                      Muhammad Dzakwan Nur Aqli
                    </p>
                    <p className="text-[11px] opacity-45 group-hover:opacity-70 transition-opacity">
                      UI/UX Designer &amp; Developer
                    </p>
                  </button>
                )}

                {/* Vertical Navigation Menu dengan Indikator Titik Aktif */}
                <nav
                  aria-label="Primary Portfolio Navigation"
                  className={`hidden md:flex flex-col items-start gap-3.5 ${
                    activeSection === 'home' ? 'mt-12 lg:mt-16' : 'mt-20 lg:mt-28'
                  }`}
                >
                  {/* Bullet Indicator Header di atas daftar menu seperti titik putih pada referensi */}
                  <div className="mb-1 flex items-center gap-2">
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-colors ${
                        isDark ? 'bg-white' : 'bg-black'
                      }`}
                    />
                    <span className="text-[10px] uppercase tracking-[0.25em] opacity-40">
                      Index
                    </span>
                  </div>

                  {NAV_ITEMS.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setActiveSection(item.id)}
                        className="group relative flex items-center gap-3 py-0.5 text-left cursor-pointer focus:outline-none"
                      >
                        {/* Indikator aktif bergerak/berubah */}
                        <span
                          className={`transition-all duration-300 rounded-full ${
                            isActive
                              ? isDark
                                ? 'w-2 h-2 bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]'
                                : 'w-2 h-2 bg-black'
                              : isDark
                              ? 'w-1 h-1 bg-white/25 group-hover:bg-white/70 group-hover:w-1.5'
                              : 'w-1 h-1 bg-black/25 group-hover:bg-black/70 group-hover:w-1.5'
                          }`}
                        />
                        <span
                          className={`text-xs lg:text-[13px] tracking-wide transition-all duration-300 ${
                            isActive
                              ? 'font-medium opacity-100 translate-x-1'
                              : 'font-normal opacity-55 group-hover:opacity-95 group-hover:translate-x-0.5'
                          }`}
                        >
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Indikator Section Aktif di Kiri Bawah Dalam Frame */}
              <div className="hidden md:flex items-center gap-3 text-[11px] opacity-45 tracking-widest uppercase">
                <span>0{NAV_ITEMS.findIndex((n) => n.id === activeSection) + 1}</span>
                <span className={`w-6 h-[1px] ${isDark ? 'bg-white/30' : 'bg-black/30'}`} />
                <span>{activeSection}</span>
              </div>
            </div>

            {/* ===============================================================
                KOLOM KANAN / TENGAH: KONTEN DINAMIS PER SECTION
            =============================================================== */}
            <div className="md:col-span-8 lg:col-span-8 relative flex flex-col justify-between h-full">
              {/* -------------------------------------------------------------
                  SECTION 1: HOME (Teks Bio Artistik di Kanan Bawah)
              ------------------------------------------------------------- */}
              {activeSection === 'home' && (
                <div
                  key="home"
                  className="animate-section h-full flex flex-col justify-between md:justify-end items-start md:items-end"
                >
                  {/* Judul Mobile */}
                  <div className="md:hidden mb-10">
                    <h1 className="text-3xl font-light tracking-tight leading-tight">
                      Muhammad Dzakwan
                      <br />
                      Nur Aqli
                    </h1>
                    <p className="mt-2 text-xs opacity-65">
                      UI/UX Designer &amp; Frontend Developer
                    </p>
                  </div>

                  {/* Blok Paragraf Multi-line di Kanan Bawah (Mirip Keita Yamada) */}
                  <div className="w-full md:w-auto max-w-[260px] lg:max-w-[290px] text-left md:text-left self-end">
                    <p className="text-xs lg:text-[13px] leading-[1.85] font-normal tracking-wide opacity-90">
                      Based in Indonesia.
                      <br />
                      I believe
                      <br />
                      digital design
                      <br />
                      can be more
                      <br />
                      minimal, human, and inspiring.
                      <br />
                      With a mission
                      <br />
                      to craft
                      <br />
                      thoughtful interfaces,
                      <br />
                      I am pursuing
                      <br />
                      new visual expressions
                      <br />
                      through UI/UX systems
                      <br />
                      and interactive code.
                    </p>

                    <div className="mt-6 flex items-center gap-4">
                      <button
                        onClick={() => setActiveSection('projects')}
                        className={`inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] pb-1 border-b transition-all cursor-pointer ${
                          isDark
                            ? 'border-white/40 hover:border-white text-white'
                            : 'border-black/40 hover:border-black text-black'
                        }`}
                      >
                        <span>Explore Works</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* -------------------------------------------------------------
                  SECTION 2: BIO / INFO (Cerita + 2 Kolom Skill + Potret Monokrom)
              ------------------------------------------------------------- */}
              {activeSection === 'bio' && (
                <div
                  key="bio"
                  className="animate-section h-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  {/* Tengah-Kiri: Cerita Personal & Daftar Skill 2 Kolom */}
                  <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.25em] opacity-45">
                        About &amp; Capabilities
                      </span>
                      <h2 className="mt-2 text-xl lg:text-2xl font-light tracking-tight">
                        Designing clarity out of complexity.
                      </h2>
                    </div>

                    <p className="text-xs lg:text-[13px] leading-[1.8] opacity-75 font-light">
                      Saya adalah seorang UI/UX Designer dan Frontend Developer yang berfokus
                      pada perancangan antarmuka web modern, sistem desain yang terstruktur di
                      Figma, serta penerjemahan desain menjadi perangkat lunak interaktif yang
                      cepat dan responsif.
                    </p>

                    {/* Daftar 2 Kolom sesuai referensi Frame ke-2 */}
                    <div
                      className={`pt-4 border-t grid grid-cols-2 gap-x-6 gap-y-2.5 text-xs ${
                        isDark ? 'border-white/15' : 'border-black/15'
                      }`}
                    >
                      <div className="space-y-2">
                        <p className="text-[10px] uppercase tracking-[0.2em] opacity-45 mb-2">
                          Design
                        </p>
                        <div className="flex items-center gap-2 opacity-85">
                          <span className="w-1 h-1 rounded-full bg-current" />
                          <span>UI/UX Architecture</span>
                        </div>
                        <div className="flex items-center gap-2 opacity-85">
                          <span className="w-1 h-1 rounded-full bg-current" />
                          <span>Figma Design Systems</span>
                        </div>
                        <div className="flex items-center gap-2 opacity-85">
                          <span className="w-1 h-1 rounded-full bg-current" />
                          <span>Interactive Prototyping</span>
                        </div>
                        <div className="flex items-center gap-2 opacity-85">
                          <span className="w-1 h-1 rounded-full bg-current" />
                          <span>Editorial Typography</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="text-[10px] uppercase tracking-[0.2em] opacity-45 mb-2">
                          Development
                        </p>
                        <div className="flex items-center gap-2 opacity-85">
                          <span className="w-1 h-1 rounded-full bg-current" />
                          <span>React.js &amp; Next.js</span>
                        </div>
                        <div className="flex items-center gap-2 opacity-85">
                          <span className="w-1 h-1 rounded-full bg-current" />
                          <span>Tailwind CSS</span>
                        </div>
                        <div className="flex items-center gap-2 opacity-85">
                          <span className="w-1 h-1 rounded-full bg-current" />
                          <span>JavaScript (ES6+)</span>
                        </div>
                        <div className="flex items-center gap-2 opacity-85">
                          <span className="w-1 h-1 rounded-full bg-current" />
                          <span>Micro-Interactions</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Kanan: Visual Potret Monokrom Artistik */}
                  <div className="lg:col-span-5 flex justify-center lg:justify-end">
                    <div
                      className={`relative w-56 sm:w-64 h-72 sm:h-80 border overflow-hidden flex flex-col justify-between p-4 ${
                        isDark
                          ? 'border-white/20 bg-gradient-to-b from-zinc-900 via-black to-black'
                          : 'border-black/20 bg-gradient-to-b from-zinc-200 via-zinc-100 to-white'
                      }`}
                    >
                      {/* Efek Pencahayaan Studio Monokrom */}
                      <div
                        className={`absolute -top-10 -right-10 w-44 h-44 rounded-full blur-2xl pointer-events-none ${
                          isDark ? 'bg-white/15' : 'bg-black/10'
                        }`}
                      />

                      <div className="relative z-10 flex justify-between items-center text-[10px] tracking-widest uppercase opacity-50">
                        <span>PORTRAIT</span>
                        <span>IDN // 2026</span>
                      </div>

                      {/* Ilustrasi Siluet / Monogram Artistik Minimalis */}
                      <div className="relative z-10 my-auto flex flex-col items-center justify-center">
                        <svg
                          viewBox="0 0 160 180"
                          className="w-40 h-44 opacity-90"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <defs>
                            <radialGradient id="studioGlow" cx="50%" cy="35%" r="60%">
                              <stop
                                offset="0%"
                                stopColor={isDark ? '#FFFFFF' : '#111111'}
                                stopOpacity="0.9"
                              />
                              <stop
                                offset="70%"
                                stopColor={isDark ? '#71717A' : '#52525B'}
                                stopOpacity="0.35"
                              />
                              <stop
                                offset="100%"
                                stopColor={isDark ? '#080808' : '#F4F4F2'}
                                stopOpacity="0"
                              />
                            </radialGradient>
                          </defs>
                          {/* Lingkaran Halo */}
                          <circle
                            cx="80"
                            cy="68"
                            r="54"
                            stroke={isDark ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.18)'}
                            strokeDasharray="2 4"
                          />
                          {/* Bentuk Siluet Kepala & Bahu Artistik */}
                          <circle cx="80" cy="60" r="24" fill="url(#studioGlow)" />
                          <path
                            d="M32 162C32 128 53 106 80 106C107 106 128 128 128 162"
                            fill="url(#studioGlow)"
                          />
                          {/* Garis Konstruksi Grid */}
                          <line
                            x1="80"
                            y1="10"
                            x2="80"
                            y2="170"
                            stroke={isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)'}
                          />
                          <line
                            x1="15"
                            y1="60"
                            x2="145"
                            y2="60"
                            stroke={isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)'}
                          />
                        </svg>
                      </div>

                      <div className="relative z-10 border-t border-current/15 pt-2.5 flex justify-between items-end">
                        <div>
                          <p className="text-[11px] font-medium">Dzakwan N. A.</p>
                          <p className="text-[10px] opacity-55">Available for Collaborations</p>
                        </div>
                        <Sparkles className="w-3.5 h-3.5 opacity-60" />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* -------------------------------------------------------------
                  SECTION 3: PROJECTS (VERTICAL SCROLLABLE SHOWCASE DENGAN FADE TOP/BOTTOM)
              ------------------------------------------------------------- */}
              {activeSection === 'projects' && (
                <div
                  key="projects"
                  className="animate-section relative h-[68vh] md:h-full w-full flex flex-col justify-center items-center md:items-end"
                >
                  {/* Kontrol Navigasi Scroll Atas / Bawah di Pojok Kanan */}
                  <div className="hidden sm:flex items-center gap-3 mb-3 z-30">
                    <span className="text-[10px] uppercase tracking-[0.22em] opacity-50">
                      Scroll Showcase ({focusedProjectIdx + 1}/{PROJECTS_DATA.length})
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => scrollToProject(focusedProjectIdx - 1)}
                        disabled={focusedProjectIdx === 0}
                        className={`p-1.5 border transition-opacity cursor-pointer disabled:opacity-25 ${
                          isDark ? 'border-white/25 hover:bg-white/10' : 'border-black/25 hover:bg-black/10'
                        }`}
                        title="Proyek Sebelumnya"
                      >
                        <ChevronUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => scrollToProject(focusedProjectIdx + 1)}
                        disabled={focusedProjectIdx === PROJECTS_DATA.length - 1}
                        className={`p-1.5 border transition-opacity cursor-pointer disabled:opacity-25 ${
                          isDark ? 'border-white/25 hover:bg-white/10' : 'border-black/25 hover:bg-black/10'
                        }`}
                        title="Proyek Berikutnya"
                      >
                        <ChevronDown className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Wrapper Area Scrollable dengan Top & Bottom Gradient Fade Masks (Sesuai Frame 3 Referensi) */}
                  <div className="relative w-full max-w-xl h-[440px] sm:h-[490px] lg:h-[530px] overflow-hidden">
                    {/* Top Gradient Mask */}
                    <div
                      className={`pointer-events-none absolute top-0 left-0 right-0 h-24 z-20 bg-gradient-to-b ${
                        isDark
                          ? 'from-[#080808] via-[#080808]/85 to-transparent'
                          : 'from-[#F4F4F2] via-[#F4F4F2]/85 to-transparent'
                      }`}
                    />

                    {/* Bottom Gradient Mask */}
                    <div
                      className={`pointer-events-none absolute bottom-0 left-0 right-0 h-24 z-20 bg-gradient-to-t ${
                        isDark
                          ? 'from-[#080808] via-[#080808]/85 to-transparent'
                          : 'from-[#F4F4F2] via-[#F4F4F2]/85 to-transparent'
                      }`}
                    />

                    {/* Container Scrollable Vertikal */}
                    <div
                      ref={projectScrollRef}
                      onScroll={handleProjectScroll}
                      className="h-full w-full overflow-y-auto no-scrollbar snap-y snap-mandatory py-28 space-y-8 px-2"
                    >
                      {PROJECTS_DATA.map((project, idx) => {
                        const isFocused = idx === focusedProjectIdx;
                        return (
                          <div
                            key={project.id}
                            data-project-card
                            onClick={() => {
                              if (isFocused) {
                                setSelectedProject(project);
                              } else {
                                scrollToProject(idx);
                              }
                            }}
                            className={`snap-center group relative flex items-center gap-4 sm:gap-6 transition-all duration-500 cursor-pointer ${
                              isFocused
                                ? 'opacity-100 scale-100'
                                : 'opacity-35 hover:opacity-65 scale-[0.96]'
                            }`}
                          >
                            {/* Label Rotasi Vertikal di Samping Kiri Kartu (Persis seperti Frame 3 di referensi) */}
                            <div
                              className="hidden sm:flex flex-col items-center justify-center shrink-0 select-none"
                              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                            >
                              <span className="text-[10px] tracking-[0.25em] uppercase opacity-60">
                                {project.year} — 0{idx + 1}
                              </span>
                              <span className="text-xs font-medium tracking-[0.18em] uppercase mt-1">
                                {project.title}
                              </span>
                            </div>

                            {/* Kartu Utama Showcase (Terang & Kontras saat di Tengah seperti kotak putih pada referensi) */}
                            <div
                              className={`relative flex-1 h-44 sm:h-52 border p-5 sm:p-6 flex flex-col justify-between transition-all duration-500 overflow-hidden ${
                                isFocused
                                  ? isDark
                                    ? 'bg-[#F5F5F5] text-[#0A0A0A] border-white shadow-[0_0_40px_rgba(255,255,255,0.12)]'
                                    : 'bg-[#111111] text-[#F5F5F5] border-black shadow-xl'
                                  : isDark
                                  ? 'bg-zinc-900/80 text-white border-white/15'
                                  : 'bg-zinc-200/80 text-black border-black/15'
                              }`}
                            >
                              {/* Dekorasi Garis Tipis Minimalis di dalam Kartu */}
                              <div className="flex items-start justify-between gap-4">
                                <div>
                                  <span className="text-[10px] uppercase tracking-[0.2em] opacity-60 block">
                                    {project.category}
                                  </span>
                                  <h3 className="text-lg sm:text-xl font-medium tracking-tight mt-1">
                                    {project.title}
                                  </h3>
                                  <p className="text-xs opacity-70 mt-0.5">{project.subtitle}</p>
                                </div>

                                <div
                                  className={`w-8 h-8 rounded-full border flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                                    isFocused
                                      ? isDark
                                        ? 'border-black/25'
                                        : 'border-white/25'
                                      : 'border-current/20'
                                  }`}
                                >
                                  <ArrowUpRight className="w-4 h-4" />
                                </div>
                              </div>

                              {/* Bagian Bawah Kartu: Tags & CTA */}
                              <div className="flex items-end justify-between gap-2 pt-4 border-t border-current/15">
                                <div className="flex flex-wrap gap-1.5">
                                  {project.tags.map((tag) => (
                                    <span
                                      key={tag}
                                      className="text-[10px] px-2 py-0.5 border border-current/20 tracking-wide"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                                <span className="text-[10px] uppercase tracking-[0.2em] font-medium shrink-0">
                                  {isFocused ? 'View Case →' : 'Focus'}
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* -------------------------------------------------------------
                  SECTION 4: CERTIFICATES / ARCHIVE GRID (6 Default + See More Scrollable)
              ------------------------------------------------------------- */}
              {activeSection === 'certificates' && (
                <div
                  key="certificates"
                  className="animate-section h-full flex flex-col justify-center items-center md:items-end"
                >
                  <div className="w-full max-w-xl flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] uppercase tracking-[0.25em] opacity-50">
                        Verified Credentials &amp; Explorations
                      </span>
                      <span className="text-[10px] tracking-widest opacity-45">
                        {showAllCerts
                          ? `${CERTIFICATES_DATA.length} ITEMS`
                          : `06 / ${CERTIFICATES_DATA.length} ITEMS`}
                      </span>
                    </div>

                    {/* Container Grid Sertifikat: 6 item default, dan scrollable secara vertikal saat See more aktif */}
                    <div
                      className={`grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 transition-all duration-300 ${
                        showAllCerts
                          ? 'max-h-[380px] sm:max-h-[410px] lg:max-h-[430px] overflow-y-auto pr-2 cert-scrollbar'
                          : ''
                      }`}
                    >
                      {(showAllCerts ? CERTIFICATES_DATA : CERTIFICATES_DATA.slice(0, 6)).map(
                        (cert, idx) => (
                          <button
                            key={cert.id}
                            onClick={() => setSelectedCert(cert)}
                            className={`group text-left p-4 sm:p-5 border transition-all duration-300 flex flex-col justify-between min-h-[114px] cursor-pointer ${
                              isDark
                                ? 'bg-[#141414] hover:bg-[#1E1E1E] border-white/10 hover:border-white/40'
                                : 'bg-[#E7E7E4] hover:bg-[#DCDCD8] border-black/10 hover:border-black/40'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-[10px] tracking-[0.2em] opacity-45">
                                {String(idx + 1).padStart(2, '0')} // {cert.year}
                              </span>
                              <Award className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 transition-opacity" />
                            </div>

                            <div className="mt-3">
                              <h3 className="text-xs sm:text-[13px] font-medium leading-snug group-hover:translate-x-0.5 transition-transform">
                                {cert.title}
                              </h3>
                              <p className="text-[11px] opacity-55 mt-1">{cert.issuer}</p>
                            </div>
                          </button>
                        )
                      )}
                    </div>

                    {/* Tombol See more / Show less di bawah grid sertifikat */}
                    {CERTIFICATES_DATA.length > 6 && (
                      <div className="mt-4 flex items-center justify-between pt-2">
                        <span className="text-[10px] tracking-wider opacity-40">
                          {showAllCerts ? 'Scroll daftar untuk melihat semua' : 'Menampilkan 6 sertifikat unggulan'}
                        </span>
                        <button
                          onClick={() => setShowAllCerts((prev) => !prev)}
                          className={`inline-flex items-center gap-2 px-4 py-2 text-[11px] uppercase tracking-[0.2em] border transition-all cursor-pointer ${
                            isDark
                              ? 'border-white/25 hover:bg-white hover:text-black text-white'
                              : 'border-black/25 hover:bg-black hover:text-white text-black'
                          }`}
                        >
                          <span>{showAllCerts ? 'Show less' : 'See more'}</span>
                          {showAllCerts ? (
                            <ChevronUp className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* -------------------------------------------------------------
                  SECTION 5: CONTACT (Tautan Minimalis Rata Kanan sesuai Frame 5)
              ------------------------------------------------------------- */}
              {activeSection === 'contact' && (
                <div
                  key="contact"
                  className="animate-section h-full flex flex-col justify-center items-start md:items-end"
                >
                  <div className="w-full max-w-sm md:text-right space-y-6">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.25em] opacity-45">
                        Get In Touch
                      </span>
                      <h2 className="mt-2 text-xl lg:text-2xl font-light tracking-tight">
                        Let&apos;s build something quiet &amp; memorable.
                      </h2>
                    </div>

                    {/* Stack Link Minimalis (LinkedIn, GitHub, Dribbble, Instagram, Email) */}
                    <div className="flex flex-col md:items-end space-y-3 pt-2">
                      {[
                        { label: 'LinkedIn', href: 'https://linkedin.com', handle: '/in/dzakwannuraqli' },
                        { label: 'GitHub', href: 'https://github.com', handle: '@dzakwannuraqli' },
                        { label: 'Dribbble', href: 'https://dribbble.com', handle: '/dzakwanui' },
                        { label: 'Instagram', href: 'https://instagram.com', handle: '@dzakwan.design' }
                      ].map((social) => (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noreferrer"
                          className="group inline-flex items-center gap-2.5 text-sm tracking-wide opacity-75 hover:opacity-100 transition-all"
                        >
                          <span className="text-[11px] opacity-0 group-hover:opacity-50 transition-opacity">
                            {social.handle}
                          </span>
                          <span className="border-b border-transparent group-hover:border-current pb-0.5">
                            {social.label}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      ))}
                    </div>

                    {/* Tombol Copy Email Interaktif */}
                    <div
                      className={`pt-5 border-t flex flex-col md:items-end gap-2 ${
                        isDark ? 'border-white/15' : 'border-black/15'
                      }`}
                    >
                      <span className="text-[10px] uppercase tracking-[0.2em] opacity-45">
                        Direct Electronic Mail
                      </span>
                      <button
                        onClick={handleCopyEmail}
                        className={`inline-flex items-center gap-2.5 px-3.5 py-2 text-xs border transition-all cursor-pointer ${
                          isDark
                            ? 'border-white/25 hover:bg-white hover:text-black'
                            : 'border-black/25 hover:bg-black hover:text-white'
                        }`}
                      >
                        <span>dzakwan.nuraqli@design.io</span>
                        {copiedEmail ? (
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 opacity-70" />
                        )}
                      </button>
                      {copiedEmail && (
                        <span className="text-[11px] opacity-70">
                          Alamat email berhasil disalin ke clipboard.
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ===================================================================
            COPYRIGHT FOOTER (KIRI BAWAH DI LUAR FRAME SEPERTI REFERENSI)
        =================================================================== */}
        <footer className="mt-2.5 px-1 flex items-center justify-between text-[11px] opacity-55">
          <span>© Muhammad Dzakwan Nur Aqli</span>
          <span className="hidden sm:inline tracking-wider text-[10px] uppercase">
            Interactive Portfolio System
          </span>
        </footer>
      </div>

      {/* =====================================================================
          MODAL DETAIL PROYEK (Saat kartu proyek di tengah diklik)
      ===================================================================== */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-lg border p-6 sm:p-8 relative animate-section ${
              isDark
                ? 'bg-[#0C0C0C] text-[#F2F2F2] border-white/25'
                : 'bg-[#F7F7F5] text-[#111111] border-black/25'
            }`}
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 p-1.5 opacity-60 hover:opacity-100 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="text-[10px] uppercase tracking-[0.25em] opacity-50">
              {selectedProject.category} — {selectedProject.year}
            </span>
            <h3 className="text-2xl font-light tracking-tight mt-2">{selectedProject.title}</h3>
            <p className="text-xs opacity-65 mt-0.5">{selectedProject.subtitle}</p>

            {/* Preview Box Monokromatik */}
            <div
              className={`my-5 h-40 border flex items-center justify-center relative overflow-hidden ${
                isDark
                  ? 'border-white/15 bg-gradient-to-tr from-zinc-950 via-zinc-900 to-zinc-800'
                  : 'border-black/15 bg-gradient-to-tr from-zinc-200 via-zinc-100 to-white'
              }`}
            >
              <div className="text-center px-6">
                <p className="text-[10px] uppercase tracking-[0.3em] opacity-45">
                  Interactive Case Preview
                </p>
                <p className="text-sm font-light mt-1 tracking-wide">{selectedProject.title}</p>
              </div>
            </div>

            <p className="text-xs sm:text-[13px] leading-relaxed opacity-80">
              {selectedProject.description}
            </p>

            <div className="mt-6 pt-4 border-t border-current/15 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.tags.map((tag) => (
                  <span key={tag} className="text-[10px] px-2.5 py-1 border border-current/20">
                    {tag}
                  </span>
                ))}
              </div>

              <button
                onClick={() => setSelectedProject(null)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  isDark ? 'bg-white text-black hover:bg-zinc-200' : 'bg-black text-white hover:bg-zinc-800'
                }`}
              >
                <span>Close Preview</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL DETAIL SERTIFIKAT (Saat kartu pada grid Certificates diklik)
      ===================================================================== */}
      {selectedCert && (
        <div
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md border p-6 sm:p-7 relative animate-section ${
              isDark
                ? 'bg-[#0C0C0C] text-[#F2F2F2] border-white/25'
                : 'bg-[#F7F7F5] text-[#111111] border-black/25'
            }`}
          >
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-5 right-5 p-1.5 opacity-60 hover:opacity-100 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] opacity-55">
              <Award className="w-3.5 h-3.5" />
              <span>Credential ID: {selectedCert.credentialId}</span>
            </div>

            <h3 className="text-lg font-medium tracking-tight mt-3">{selectedCert.title}</h3>
            <p className="text-xs opacity-60 mt-1">
              {selectedCert.issuer} • {selectedCert.year}
            </p>

            <p className="mt-4 text-xs leading-relaxed opacity-80">{selectedCert.summary}</p>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedCert(null)}
                className={`px-4 py-1.5 text-xs border cursor-pointer ${
                  isDark ? 'border-white/30 hover:bg-white hover:text-black' : 'border-black/30 hover:bg-black hover:text-white'
                }`}
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}