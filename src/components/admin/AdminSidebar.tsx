import React from 'react';
import {
  LayoutDashboard,
  Sparkles,
  Image as ImageIcon,
  Images,
  MessageSquareQuote,
  Settings,
  LogOut,
  ExternalLink,
  Shield,
  X,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export type AdminTab =
  | 'dashboard'
  | 'services'
  | 'images'
  | 'gallery'
  | 'testimonials'
  | 'settings';

interface AdminSidebarProps {
  currentTab: AdminTab;
  onSelectTab: (tab: AdminTab) => void;
  onViewPublicSite: () => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  currentTab,
  onSelectTab,
  onViewPublicSite,
  mobileOpen = false,
  onCloseMobile,
}) => {
  const { user, logout } = useAuth();

  const navItems: { id: AdminTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'services', label: 'Services', icon: Sparkles },
    { id: 'images', label: 'Website Images', icon: ImageIcon },
    { id: 'gallery', label: 'Gallery', icon: Images },
    { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleNavClick = (tab: AdminTab) => {
    onSelectTab(tab);
    if (onCloseMobile) onCloseMobile();
  };

  const handleLogout = async () => {
    await logout();
    onViewPublicSite();
  };

  const sidebarContent = (
    <div className="flex flex-col justify-between h-full bg-white border-r border-neutral-200/90 w-64 p-5">
      <div className="space-y-6">
        {/* Brand Header */}
        <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-neutral-950 flex items-center justify-center text-white font-bold text-sm">
              D
            </div>
            <div>
              <span className="font-extrabold tracking-wider text-sm uppercase text-neutral-950 block font-display">
                DETAIL STUDIO
              </span>
              <span className="text-[10px] uppercase tracking-wider text-amber-700 font-bold block">
                CMS Management
              </span>
            </div>
          </div>
          {onCloseMobile && (
            <button
              onClick={onCloseMobile}
              className="lg:hidden p-1.5 text-neutral-400 hover:text-neutral-700 rounded-lg"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Navigation links */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? 'bg-neutral-950 text-white font-semibold shadow-sm'
                    : 'text-neutral-600 hover:text-neutral-950 hover:bg-neutral-100'
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${
                    active ? 'text-amber-400' : 'text-neutral-400 group-hover:text-neutral-950'
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Area: User Info, View Public Site, Logout */}
      <div className="space-y-3 pt-4 border-t border-neutral-100">
        {/* Live Public Website Link */}
        <button
          onClick={onViewPublicSite}
          className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-neutral-700 bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 transition-colors"
        >
          <span className="flex items-center gap-1.5">
            <ExternalLink className="w-3.5 h-3.5 text-neutral-500" />
            <span>View Public Website</span>
          </span>
          <span className="text-[10px] text-amber-700 font-bold bg-amber-100 px-1.5 py-0.5 rounded">
            Live
          </span>
        </button>

        {/* User profile & Logout */}
        <div className="flex items-center justify-between p-2.5 rounded-xl bg-neutral-50 border border-neutral-100">
          <div className="flex items-center gap-2 overflow-hidden">
            <div className="w-7 h-7 rounded-full bg-neutral-900 text-amber-400 flex items-center justify-center text-xs font-bold shrink-0">
              {user?.name?.charAt(0) || 'A'}
            </div>
            <div className="overflow-hidden">
              <span className="text-xs font-bold text-neutral-900 truncate block">
                {user?.name || 'Administrator'}
              </span>
              <span className="text-[10px] text-neutral-400 truncate block">
                {user?.email || 'admin@detailstudio.com'}
              </span>
            </div>
          </div>
          <button
            onClick={handleLogout}
            title="Sign Out"
            className="p-1 text-neutral-400 hover:text-rose-600 transition-colors"
            aria-label="Log Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 h-screen sticky top-0">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <div className="fixed top-0 bottom-0 left-0 w-72 bg-white shadow-2xl z-10">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
