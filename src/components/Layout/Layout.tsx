import { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Logo } from '../ui/Logo/Logo';
import styles from './Layout.module.css';
import { Briefcase, LayoutDashboard, Menu, Users, X } from 'lucide-react';

export function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className={styles.wrapper}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <div className={styles.brandGroup}>
            <Logo size={30} />
            <div className={styles.brandMeta}>
              <h1 className={styles.brandTitle}>Flow CRM</h1>
              <p className={styles.brandSubtitle}>Sales & Pipeline</p>
            </div>
          </div>
          <button
            type="button"
            className={styles.menuToggle}
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <nav
          id="primary-navigation"
          className={[
            styles.nav,
            isMenuOpen && styles.navOpen,
          ].filter(Boolean).join(' ')}
        >
          <span className={styles.navSectionLabel}>Menu Principal</span>
          <NavLink
            to="/"
            end
            onClick={() => setIsMenuOpen(false)}
            className={({ isActive }) =>
              [styles.navLink, isActive && styles.navLinkActive].filter(Boolean).join(' ')
            }
          >
            <LayoutDashboard size={20} />
            Dashboard
          </NavLink>

          <NavLink
            to="/clientes"
            onClick={() => setIsMenuOpen(false)}
            className={({ isActive }) =>
              [styles.navLink, isActive && styles.navLinkActive].filter(Boolean).join(' ')
            }
          >
            <Users size={20} />
            Clientes & Leads
          </NavLink>

          <NavLink
            to="/negocios"
            onClick={() => setIsMenuOpen(false)}
            className={({ isActive }) =>
              [styles.navLink, isActive && styles.navLinkActive].filter(Boolean).join(' ')
            }
          >
            <Briefcase size={18} />
            Negócios
          </NavLink>
        </nav>

        <footer className={styles.sidebarFooter}>
          <span className={styles.statusIndicator}>
            <span className={styles.statusDot} />
            Online
          </span>
          <span>v2.0 • Pro</span>
        </footer>
      </aside>

      <div className={styles.content}>
        <main className={styles.main}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
