import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Briefcase, FolderGit2, Home, Mail, User } from 'lucide-react';

interface FloatingNavbarProps {
  activeSection?: string;
  onSectionChange?: (sectionId: string) => void;
}

interface MenuItem {
  name: string;
  mobileName: string;
  href: string;
  sectionId: string;
  Icon: typeof Home;
}

const MENU_ITEMS: MenuItem[] = [
  { name: 'Home', mobileName: 'Home', href: '#inicio', sectionId: 'hero', Icon: Home },
  { name: 'About', mobileName: 'About', href: '#about', sectionId: 'about', Icon: User },
  { name: 'Projects', mobileName: 'Projects', href: '#projects', sectionId: 'projects', Icon: FolderGit2 },
  { name: 'Experience', mobileName: 'Exp', href: '#experience', sectionId: 'experience', Icon: Briefcase },
  { name: 'Contact', mobileName: 'Contact', href: '#contact', sectionId: 'contact', Icon: Mail },
];

interface LiquidSegNavProps {
  items: MenuItem[];
  activeSection: string;
  onSelect: (sectionId: string) => void;
  compactMobile?: boolean;
}

function LiquidSegNav({ items, activeSection, onSelect, compactMobile = false }: LiquidSegNavProps) {
  const navRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [ready, setReady] = useState(false);
  const [instant, setInstant] = useState(true);
  const [tracking, setTracking] = useState(false);
  const [inflated, setInflated] = useState(false);
  const dragRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startY: number;
    previewIndex: number;
  } | null>(null);

  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.sectionId === activeSection)
  );

  const syncThumbToIndex = useCallback((index: number, useInstant = false) => {
    const nav = navRef.current;
    const target = itemRefs.current[index];
    if (!nav || !target || target.offsetWidth === 0) return;

    if (useInstant) setInstant(true);
    nav.style.setProperty('--seg-x', `${target.offsetLeft}px`);
    nav.style.setProperty('--seg-w', `${target.offsetWidth}px`);

    if (!ready) {
      setReady(true);
      requestAnimationFrame(() => setInstant(false));
    } else if (useInstant) {
      requestAnimationFrame(() => setInstant(false));
    }
  }, [ready]);

  useLayoutEffect(() => {
    syncThumbToIndex(activeIndex, !ready);
  }, [activeIndex, ready, syncThumbToIndex]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => syncThumbToIndex(activeIndex, true));
    ro.observe(nav);
    return () => ro.disconnect();
  }, [activeIndex, syncThumbToIndex]);

  const resetPointerPhysics = useCallback(() => {
    const nav = navRef.current;
    if (nav) {
      nav.style.setProperty('--pill-tx', '0px');
      nav.style.setProperty('--pill-ty', '0px');
      nav.style.setProperty('--pill-scale', '1');
      nav.style.setProperty('--thumb-tx', '0px');
      nav.style.setProperty('--thumb-ty', '0px');
      nav.style.setProperty('--thumb-sx', '1');
      nav.style.setProperty('--thumb-sy', '1');
    }
    setTracking(false);
    setInflated(false);
    dragRef.current = null;
  }, []);

  useEffect(() => {
    const handleVisibilityOrBlur = () => resetPointerPhysics();
    window.addEventListener('blur', handleVisibilityOrBlur);
    document.addEventListener('visibilitychange', handleVisibilityOrBlur);
    return () => {
      window.removeEventListener('blur', handleVisibilityOrBlur);
      document.removeEventListener('visibilitychange', handleVisibilityOrBlur);
    };
  }, [resetPointerPhysics]);

  const findIndexAtPoint = (clientX: number, clientY: number): number => {
    for (let i = 0; i < itemRefs.current.length; i++) {
      const el = itemRefs.current[i];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (clientX >= rect.left && clientX <= rect.right && clientY >= rect.top - 8 && clientY <= rect.bottom + 8) {
        return i;
      }
    }
    return -1;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.button !== 0) return;
    const idx = findIndexAtPoint(e.clientX, e.clientY);
    if (idx < 0) return;

    const nav = navRef.current;
    if (!nav) return;

    try {
      nav.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unavailable
    }

    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      previewIndex: idx,
    };

    setTracking(true);
    setInflated(true);
    nav.style.setProperty('--thumb-sx', '1.05');
    nav.style.setProperty('--thumb-sy', '1.08');
    syncThumbToIndex(idx);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const drag = dragRef.current;
    const nav = navRef.current;
    if (!drag || !drag.active || drag.pointerId !== e.pointerId || !nav) return;

    const rect = nav.getBoundingClientRect();
    const mx = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const my = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    nav.style.setProperty('--thumb-mx', `${mx}%`);
    nav.style.setProperty('--thumb-my', `${my}%`);

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    nav.style.setProperty('--pill-tx', `${Math.tanh(dx / 60) * 2.5}px`);
    nav.style.setProperty('--pill-ty', `${Math.tanh(dy / 60) * 2}px`);

    const idx = findIndexAtPoint(e.clientX, e.clientY);
    if (idx >= 0) {
      drag.previewIndex = idx;
      syncThumbToIndex(idx);
    } else {
      drag.previewIndex = -1;
      syncThumbToIndex(activeIndex);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLElement>) => {
    const drag = dragRef.current;
    const nav = navRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    try {
      if (nav?.hasPointerCapture(e.pointerId)) {
        nav.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore
    }

    const idx = findIndexAtPoint(e.clientX, e.clientY);
    resetPointerPhysics();

    if (idx >= 0 && items[idx]) {
      onSelect(items[idx].sectionId);
    } else {
      syncThumbToIndex(activeIndex);
    }
  };

  return (
    <nav
      ref={navRef}
      aria-label="Primary Navigation"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        resetPointerPhysics();
        syncThumbToIndex(activeIndex);
      }}
      onDragStart={(e) => e.preventDefault()}
      className={`
        liquid-glass seg-liquid is-dock-fixed
        flex items-center p-1 rounded-full
        ${compactMobile ? 'w-full justify-between' : 'gap-1'}
        ${ready ? 'is-seg-ready' : ''}
        ${instant ? 'is-seg-instant' : ''}
        ${tracking ? 'is-pill-tracking' : ''}
        ${inflated ? 'is-thumb-inflated' : ''}
      `}
    >
      <div className="seg-thumb" aria-hidden="true">
        <span className="seg-thumb-lens" />
      </div>

      {items.map((item, index) => {
        const isActive = item.sectionId === activeSection;
        const Icon = item.Icon;
        return (
          <a
            key={item.sectionId}
            ref={(el) => {
              itemRefs.current[index] = el;
            }}
            href={item.href}
            draggable={false}
            onClick={(e) => {
              e.preventDefault();
              onSelect(item.sectionId);
            }}
            aria-current={isActive ? 'page' : undefined}
            className={`
              relative z-10 flex items-center justify-center rounded-full
              transition-colors duration-200 select-none
              ${compactMobile
                ? 'flex-1 flex-col gap-0.5 py-1.5 px-1 min-h-[48px]'
                : 'px-4 py-2 text-sm font-medium min-h-[38px]'
              }
              ${isActive
                ? 'text-[var(--ink-1)]'
                : 'text-[var(--ink-3)] hover:text-[var(--ink-1)]'
              }
            `}
            title={item.name}
          >
            {compactMobile ? (
              <>
                <Icon
                  size={17}
                  strokeWidth={isActive ? 2.25 : 1.85}
                  className={isActive ? 'text-[var(--accent)]' : 'text-current'}
                />
                <span className={`text-[10.5px] leading-tight tracking-tight ${isActive ? 'font-semibold' : 'font-medium'}`}>
                  {item.mobileName}
                </span>
              </>
            ) : (
              <span className="flex items-center gap-1.5">
                {isActive && (
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                )}
                <span>{item.name}</span>
              </span>
            )}
          </a>
        );
      })}
    </nav>
  );
}

const FloatingNavbar = ({ activeSection = 'hero', onSectionChange }: FloatingNavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 120);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const shouldShowDesktop = !isScrolled || isHovered;
  const handleSelect = (sectionId: string) => {
    onSectionChange?.(sectionId);
  };

  return (
    <>
      {/* Desktop: Floating Liquid Glass Top Capsule */}
      <div
        className={`
          hidden sm:block fixed left-1/2 -translate-x-1/2 z-50
          transition-all duration-300 ease-out
          ${shouldShowDesktop
            ? 'top-4 opacity-100 translate-y-0 scale-100'
            : 'top-0 opacity-0 -translate-y-full scale-95 pointer-events-none'
          }
        `}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <LiquidSegNav
          items={MENU_ITEMS}
          activeSection={activeSection}
          onSelect={handleSelect}
        />
      </div>

      {/* Mobile: iOS 26 Floating Bottom Dock (never clips horizontally) */}
      <div
        className="sm:hidden fixed inset-x-0 bottom-0 h-24 pointer-events-none z-40 mobile-dock-scrim"
        aria-hidden="true"
      />
      <div className="sm:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-50 w-[calc(100vw-20px)] max-w-[420px]">
        <LiquidSegNav
          items={MENU_ITEMS}
          activeSection={activeSection}
          onSelect={handleSelect}
          compactMobile
        />
      </div>
    </>
  );
};

export default FloatingNavbar;
