import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, CloudSun, Sprout, ShieldCheck, Settings, Users, MessageSquare, LogIn, UserPlus, Info } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  
  // Public Links
  let links = [
    { to: '/', label: isAuthenticated ? 'Dashboard' : 'About Website', icon: isAuthenticated ? LayoutDashboard : Info },
  ];

  if (isAuthenticated) {
    // Authenticated Links
    links = [
      ...links,
      { to: '/weather', label: 'Weather Forecast', icon: CloudSun },
      { to: '/advisories', label: 'Advisories', icon: Sprout },
      { to: '/chat', label: 'Ask an Expert', icon: MessageSquare },
    ];

    if (user?.role === 'expert' || user?.role === 'admin') {
      links.push({ to: '/manage-advisories', label: 'Manage Advisories', icon: ShieldCheck });
    }

    if (user?.role === 'admin') {
      links.push({ to: '/users', label: 'User Management', icon: Users });
    }
  }

  const handleSignupClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (window.innerWidth < 1024) onClose();
    navigate('/login', { state: { mode: 'signup' } });
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden backdrop-blur-sm"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-30 w-64 
        bg-white dark:bg-gray-900 
        border-r border-gray-200 dark:border-gray-800 
        transform transition-all duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="h-full flex flex-col pt-4">
          <nav className="flex-1 px-4 space-y-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => window.innerWidth < 1024 && onClose()}
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200
                  ${isActive 
                    ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 shadow-sm' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-200'}
                `}
              >
                <link.icon className="w-5 h-5" />
                {link.label}
              </NavLink>
            ))}

            {!isAuthenticated && (
              <>
                <div className="my-4 border-t border-gray-100 dark:border-gray-800"></div>
                <NavLink
                  to="/login"
                  onClick={() => window.innerWidth < 1024 && onClose()}
                  className={({ isActive }) => `
                    flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200
                    text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-200
                  `}
                >
                  <LogIn className="w-5 h-5" />
                  Log In
                </NavLink>
                <a
                  href="/login"
                  onClick={handleSignupClick}
                  className="flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/10 hover:bg-emerald-100 dark:hover:bg-emerald-900/30"
                >
                  <UserPlus className="w-5 h-5" />
                  Sign Up
                </a>
              </>
            )}
          </nav>

          {isAuthenticated && (
            <div className="p-4 border-t border-gray-200 dark:border-gray-800">
              <button className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-600 dark:text-gray-400 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-200 w-full transition-colors">
                <Settings className="w-5 h-5" />
                Settings
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;