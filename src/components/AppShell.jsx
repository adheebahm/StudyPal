import React, { useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  Bell,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Compass,
  LayoutDashboard,
  LogOut,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Settings,
  Sun,
} from 'lucide-react';
import { Badge, Button, StudyPalLogo } from './ui/index.js';
import { UrgencyBadge } from './UrgencyBadge.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useData } from '../context/DataContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { TaskFormSlideOver } from './TaskFormSlideOver.jsx';
import { formatDateTime } from '../lib/format.js';

const NAV_ITEMS = [
  { to: '/app', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/app/deadlines', label: 'Deadlines', icon: CalendarClock },
  { to: '/app/subjects', label: 'Subjects', icon: BookOpen },
  { to: '/app/skills', label: 'Skills', icon: Compass },
  { to: '/app/insights', label: 'Insights', icon: BarChart3 },
];

export function AppShell() {
  const [collapsed, setCollapsed] = useState(false);
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [addTaskOpen, setAddTaskOpen] = useState(false);
  const alertRef = useRef(null);

  const { theme, toggleTheme } = useTheme();
  const { user, signOut, isLocalMode } = useAuth();
  const { profile, subjects, planSummary, addTask } = useData();
  const { pushToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const alertCount = planSummary.dueSoon.length + planSummary.overdue.length;
  const displayName = profile.name || user?.user_metadata?.name || user?.email?.split('@')[0] || 'Student';
  const initials = displayName.slice(0, 2).toUpperCase();

  useEffect(() => {
    const onOutside = (e) => {
      if (alertRef.current && !alertRef.current.contains(e.target)) {
        setAlertsOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  useEffect(() => {
    setAlertsOpen(false);
  }, [location.pathname]);

  const handleSaveTask = async (payload) => {
    const res = await addTask(payload);
    if (!res?.error) {
      pushToast({ title: 'Deadline added', description: payload.title, tone: 'success' });
    }
    return res;
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <div className="min-h-dvh bg-bg text-ink">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Desktop Collapsible Left Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-[var(--z-nav)] hidden flex-col border-r border-border bg-surface transition-[width] duration-200 lg:flex ${
          collapsed ? 'w-[var(--sidebar-collapsed-width)]' : 'w-[var(--sidebar-width)]'
        }`}
        aria-label="Primary navigation"
      >
        <div className="flex h-[var(--topbar-height)] items-center justify-between border-b border-border px-4">
          <NavLink to="/app" className="focus-visible:rounded-lg">
            <StudyPalLogo collapsed={collapsed} />
          </NavLink>
        </div>

        <div className="px-3 pt-4">
          <Button
            className={`w-full ${collapsed ? 'px-0' : ''}`}
            onClick={() => setAddTaskOpen(true)}
            aria-label="Add deadline"
          >
            <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
            {!collapsed ? <span>Add deadline</span> : null}
          </Button>
        </div>

        <nav className="mt-4 flex-1 space-y-1 px-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                title={collapsed ? item.label : undefined}
                className={({ isActive }) =>
                  `group flex min-h-[44px] items-center gap-3 rounded-[var(--radius-md)] px-3 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-primary-soft text-primary-text'
                      : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink'
                  } ${collapsed ? 'justify-center px-0' : ''}`
                }
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                {!collapsed ? <span>{item.label}</span> : <span className="sr-only">{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        <div className="space-y-1 border-t border-border p-3">
          <NavLink
            to="/app/settings"
            title={collapsed ? 'Settings' : undefined}
            className={({ isActive }) =>
              `flex min-h-[44px] items-center gap-3 rounded-[var(--radius-md)] px-3 text-sm font-medium transition-colors duration-150 ${
                isActive
                  ? 'bg-primary-soft text-primary-text'
                  : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink'
              } ${collapsed ? 'justify-center px-0' : ''}`
            }
          >
            <Settings className="h-5 w-5 shrink-0" aria-hidden="true" />
            {!collapsed ? <span>Settings</span> : <span className="sr-only">Settings</span>}
          </NavLink>

          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className={`flex min-h-[44px] w-full items-center gap-3 rounded-[var(--radius-md)] px-3 text-sm font-medium text-ink-secondary hover:bg-surface-subtle hover:text-ink transition-colors cursor-pointer ${
              collapsed ? 'justify-center px-0' : ''
            }`}
          >
            {collapsed ? (
              <PanelLeftOpen className="h-5 w-5 shrink-0" aria-hidden="true" />
            ) : (
              <>
                <PanelLeftClose className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Collapse</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleSignOut}
            aria-label="Log out"
            className={`flex min-h-[44px] w-full items-center gap-3 rounded-[var(--radius-md)] px-3 text-sm font-medium text-ink-secondary hover:bg-danger-soft hover:text-danger-text transition-colors cursor-pointer ${
              collapsed ? 'justify-center px-0' : ''
            }`}
          >
            <LogOut className="h-5 w-5 shrink-0" aria-hidden="true" />
            {!collapsed ? <span>Log out</span> : <span className="sr-only">Log out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div
        className={`flex min-h-dvh flex-col transition-[padding] duration-200 ${
          collapsed ? 'lg:pl-[var(--sidebar-collapsed-width)]' : 'lg:pl-[var(--sidebar-width)]'
        }`}
      >
        {/* Top Bar */}
        <header className="sticky top-0 z-[var(--z-sticky)] flex h-[var(--topbar-height)] items-center justify-between gap-3 border-b border-border bg-surface/90 px-4 backdrop-blur-md sm:px-6">
          <div className="flex min-w-0 shrink items-center gap-3 overflow-hidden">
            <div className="lg:hidden shrink-0">
              <NavLink to="/app" className="focus-visible:rounded-lg">
                <StudyPalLogo size={28} />
              </NavLink>
            </div>
            {isLocalMode ? (
              <div className="hidden xl:block shrink-0">
                <Badge variant="neutral">Local mode</Badge>
              </div>
            ) : null}
          </div>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <NavLink
              to="/styleguide"
              className="hidden min-h-[36px] items-center rounded-lg px-2.5 text-xs font-medium text-ink-muted hover:bg-surface-subtle hover:text-ink transition-colors md:inline-flex"
            >
              Styleguide
            </NavLink>

            {/* In-app deadline alerts popover */}
            <div className="relative" ref={alertRef}>
              <button
                type="button"
                onClick={() => setAlertsOpen((o) => !o)}
                aria-label={`Deadline alerts (${alertCount})`}
                aria-expanded={alertsOpen}
                className="relative inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] text-ink-secondary hover:bg-surface-subtle hover:text-ink transition-colors cursor-pointer"
              >
                <Bell className="h-5 w-5" aria-hidden="true" />
                {alertCount > 0 ? (
                  <span className="tabular-nums absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-warning px-1 text-[10px] font-bold text-white">
                    {alertCount > 9 ? '9+' : alertCount}
                  </span>
                ) : null}
              </button>

              <AnimatePresence>
                {alertsOpen ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface shadow-[var(--shadow-lg)]"
                  >
                    <div className="flex items-center justify-between border-b border-border px-4 py-3">
                      <p className="text-sm font-semibold text-ink">Deadline alerts</p>
                      <span className="text-xs text-ink-muted">Next 3 days & overdue</span>
                    </div>
                    <div className="max-h-72 divide-y divide-border overflow-y-auto">
                      {alertCount === 0 ? (
                        <div className="flex flex-col items-center gap-1.5 px-4 py-6 text-center">
                          <CheckCircle2 className="h-6 w-6 text-accent" aria-hidden="true" />
                          <p className="text-sm font-medium text-ink">All clear right now</p>
                          <p className="text-xs text-ink-muted">No overdue tasks or deadlines within 3 days.</p>
                        </div>
                      ) : (
                        [...planSummary.overdue, ...planSummary.dueSoon].map((task) => (
                          <div key={task.id} className="space-y-1.5 px-4 py-3 hover:bg-surface-subtle/60 transition-colors">
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-sm font-medium text-ink">{task.title}</p>
                              <UrgencyBadge dueAt={task.due_at} done={task.done} />
                            </div>
                            <p className="text-xs text-ink-muted">
                              {task.subject_name} · {formatDateTime(task.due_at)}
                            </p>
                          </div>
                        ))
                      )}
                    </div>
                    <div className="border-t border-border bg-surface-subtle/40 px-4 py-2.5 text-center">
                      <button
                        type="button"
                        onClick={() => {
                          setAlertsOpen(false);
                          navigate('/app/deadlines');
                        }}
                        className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                      >
                        Manage deadlines & export .ics reminders
                      </button>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] text-ink-secondary hover:bg-surface-subtle hover:text-ink transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
            </button>

            <NavLink
              to="/app/settings"
              className="ml-1 flex min-h-[44px] items-center gap-2.5 rounded-full py-1 pl-1 pr-2 hover:bg-surface-subtle transition-colors"
              aria-label={`Open settings for ${displayName}`}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-primary-text">
                {initials}
              </span>
              <span className="hidden max-w-[120px] truncate text-sm font-medium text-ink sm:inline">
                {displayName}
              </span>
            </NavLink>
          </div>
        </header>

        {/* Page Outlet */}
        <main id="main-content" className="mx-auto w-full max-w-[1360px] flex-1 px-4 pb-28 pt-6 sm:px-6 lg:pb-10 lg:pt-8">
          <Outlet context={{ openAddTask: () => setAddTaskOpen(true) }} />
        </main>
      </div>

      {/* Mobile Floating Add Button */}
      <button
        type="button"
        onClick={() => setAddTaskOpen(true)}
        aria-label="Add deadline"
        className="fixed bottom-20 right-4 z-[var(--z-nav)] flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-[var(--shadow-primary)] transition-transform duration-150 hover:bg-primary-hover active:scale-95 lg:hidden cursor-pointer"
      >
        <Plus className="h-6 w-6" aria-hidden="true" />
      </button>

      {/* Mobile Bottom Navigation (max 5 items) */}
      <nav
        aria-label="Mobile navigation"
        className="pb-safe fixed inset-x-0 bottom-0 z-[var(--z-nav)] grid grid-cols-5 border-t border-border bg-surface/95 backdrop-blur-md lg:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex min-h-[60px] flex-col items-center justify-center gap-1 px-1 text-[11px] font-medium transition-colors ${
                  isActive ? 'text-primary' : 'text-ink-muted hover:text-ink'
                }`
              }
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              <span className="truncate">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <TaskFormSlideOver
        open={addTaskOpen}
        onClose={() => setAddTaskOpen(false)}
        subjects={subjects}
        onSave={handleSaveTask}
        onNeedSubject={() => navigate('/app/subjects')}
      />
    </div>
  );
}
