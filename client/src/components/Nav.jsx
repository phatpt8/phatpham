import { NavLink, useLocation } from 'react-router-dom';
import { LogOut, Moon, Sun } from 'lucide-react';
import { useAuthStore } from '../store/auth';
import { useThemeStore } from '../store/theme';

const navLinkClass = ({ isActive }) =>
  `rounded-md px-2.5 py-2 text-sm transition-colors ${
    isActive
      ? 'bg-muted text-foreground font-medium'
      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
  }`;

export default function Nav() {
  const { pathname } = useLocation();
  const { user, logout } = useAuthStore();
  const { theme, toggle: toggleTheme } = useThemeStore();

  if (pathname === '/me' || pathname === '/') return null;

  return (
    <header className="relative z-40 w-full border-b border-border/70 bg-background px-4 sm:px-6">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex min-h-16 w-full max-w-5xl items-center justify-between gap-4"
      >
        <NavLink to="/me" end className="shrink-0 rounded-md text-foreground focus-visible:outline-offset-4">
          <span className="text-base font-semibold tracking-tight sm:text-lg">
            Phat Pham<span className="text-primary">.</span>
          </span>
        </NavLink>

        <div className="flex min-w-0 items-center gap-1 sm:gap-2">
          <NavLink to="/me" end className={navLinkClass}>Portfolio</NavLink>
          <NavLink to="/blog" className={navLinkClass}>Writing</NavLink>
          {user && <NavLink to="/editor" className={navLinkClass}>Editor</NavLink>}
          <span aria-hidden="true" className="mx-1 h-5 w-px bg-border" />
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
          </button>
          {user && (
            <button
              type="button"
              onClick={logout}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md px-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Log out"
              title="Log out"
            >
              <LogOut size={16} aria-hidden="true" />
              <span className="hidden sm:inline">Log out</span>
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}
