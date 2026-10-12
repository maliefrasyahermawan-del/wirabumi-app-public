import { useEffect, useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LINKS = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/', label: 'Beranda' },
  { to: '/cara-kerja', label: 'Cara Kerja' },
];

const KEUANGAN_LINKS = [
  { to: '/pembukuan', label: 'Pembukuan', desc: 'Catat penjualan' },
  { to: '/pengeluaran', label: 'Pengeluaran', desc: 'Catat beban usaha' },
  { to: '/laporan', label: 'Laporan Laba Rugi', desc: 'Ringkasan & PDF' },
];

const TAIL_LINKS = [
  { to: '/asisten', label: 'Mas Sido' },
];

function KeuanganDropdown({ current }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const isActive = KEUANGAN_LINKS.some((l) => l.to === current);

  useEffect(() => {
    function onClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        className={`navlink ${isActive ? 'current' : ''}`}
        onClick={() => setOpen((o) => !o)}
      >
        Keuangan {open ? '▴' : '▾'}
      </button>
      {open && (
        <div className="nav-dropdown">
          {KEUANGAN_LINKS.map((l) => (
            <button
              key={l.to}
              className={`nav-dropdown-item ${current === l.to ? 'current' : ''}`}
              onClick={() => { navigate(l.to); setOpen(false); }}
            >
              <span className="nav-dropdown-label">{l.label}</span>
              <span className="nav-dropdown-desc">{l.desc}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function NotificationBell() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function onClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button className="quick-icon-btn" title="Notifikasi" onClick={() => setOpen((o) => !o)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
        </svg>
        <span className="notif-dot"></span>
      </button>
      {open && (
        <div className="nav-dropdown" style={{ left: 'auto', right: 0, transform: 'none', minWidth: 230 }}>
          <div style={{ padding: '9px 12px', fontSize: 13, color: 'var(--text-muted)' }}>Belum ada notifikasi baru.</div>
        </div>
      )}
    </div>
  );
}

export default function TopNav({ variant = 'full', showQuickActions = false }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, profile, signOut } = useAuth();

  return (
    <header className="topnav">
      <div className="topnav-inner">
        <div className="brand" onClick={() => navigate('/')}>
          <div className={variant === 'compact' ? 'brand-mark small' : 'brand-mark'}>W</div>
          <span className={variant === 'compact' ? 'brand-name small' : 'brand-name'}>WIRABUMI</span>
          {variant === 'full' && <span className="brand-badge">SOLO RAYA</span>}
        </div>

        {variant === 'full' && (
          <nav className="navlinks">
            {LINKS.map((l) => (
              <button key={l.to} className={`navlink ${location.pathname === l.to ? 'current' : ''}`} onClick={() => navigate(l.to)}>{l.label}</button>
            ))}
            <KeuanganDropdown current={location.pathname} />
            {TAIL_LINKS.map((l) => (
              <button key={l.to} className={`navlink ${location.pathname === l.to ? 'current' : ''}`} onClick={() => navigate(l.to)}>{l.label}</button>
            ))}
          </nav>
        )}

        <div className="flex-center gap-12" style={{ flex: 'none' }}>
          {user && showQuickActions && (
            <div className="topnav-quickactions">
              <button className="quick-icon-btn" title="Chat dengan Mas Sido" onClick={() => navigate('/asisten')}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </button>
              <NotificationBell />
            </div>
          )}
          {user ? (
            <>
              <button
                className={`navlink ${location.pathname === '/profil' ? 'current' : ''}`}
                style={{ fontSize: 13 }}
                onClick={() => navigate('/profil')}
                title="Lihat & ubah profil usaha"
              >
                {profile?.business_name || 'Usahaku'}
              </button>
              <button className="btn btn-secondary btn-sm" onClick={() => signOut()}>Keluar</button>
            </>
          ) : (
            <>
              <button className="navlink" onClick={() => navigate('/masuk')}>Masuk</button>
              <button className="btn btn-primary btn-sm" onClick={() => navigate('/daftar')}>Daftar Gratis</button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
