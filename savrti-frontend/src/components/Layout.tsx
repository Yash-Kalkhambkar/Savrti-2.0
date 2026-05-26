import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { Search, UserCircle, PlusCircle, Leaf, Mailbox, SearchIcon } from 'lucide-react';

export default function Layout() {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const navLinkClass = (path: string) => {
    const isActive = location.pathname === path || (path === '/' && location.pathname.startsWith('/plant/'));
    return isActive 
      ? "text-primary font-bold border-b-2 border-primary pb-1"
      : "text-on-surface-variant hover:text-secondary transition-colors pb-1";
  };

  return (
    <div className="min-h-screen flex flex-col text-on-surface">
      <header className="bg-surface border-b-2 border-outline-variant sticky top-0 z-40 w-full">
        <div className="flex justify-between items-center w-full px-4 md:px-16 py-4 max-w-[1120px] mx-auto">
          <Link to="/" className="font-heading text-2xl font-bold text-primary">Savrti</Link>
          
          <nav className="hidden md:flex gap-6 items-center">
            <Link to="/" className={navLinkClass('/')}>Browse</Link>
            <Link to="/my-listings" className={navLinkClass('/my-listings')}>My Listings</Link>
            <Link to="/requests" className={navLinkClass('/requests')}>Requests</Link>
          </nav>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full border border-outline-variant overflow-hidden flex items-center justify-center bg-surface-container">
                <UserCircle size={24} className="text-primary" />
              </div>
              <span className="hidden md:inline text-sm font-heading font-semibold">{user?.name}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow w-full max-w-[1120px] mx-auto px-4 md:px-16 py-8 md:py-12">
        <Outlet />
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 w-full bg-surface-container-lowest border-t border-outline-variant z-50 px-4 py-2 flex justify-between items-center">
        <Link to="/" className={`flex flex-col items-center gap-1 ${location.pathname === '/' ? 'text-primary' : 'text-on-surface-variant'}`}>
          <Search size={24} />
          <span className="font-heading text-xs font-semibold">Browse</span>
        </Link>
        <Link to="/my-listings" className={`flex flex-col items-center gap-1 ${location.pathname === '/my-listings' ? 'text-primary' : 'text-on-surface-variant'}`}>
          <Leaf size={24} />
          <span className="font-heading text-xs font-semibold">Listings</span>
        </Link>
        <Link to="/requests" className={`flex flex-col items-center gap-1 ${location.pathname === '/requests' ? 'text-primary' : 'text-on-surface-variant'}`}>
          <Mailbox size={24} />
          <span className="font-heading text-xs font-semibold">Requests</span>
        </Link>
      </nav>
      <div className="h-16 md:hidden"></div>
      
      <footer className="bg-surface-container w-full border-t border-outline-variant mt-auto hidden md:block">
        <div className="w-full py-12 px-16 flex flex-col md:flex-row justify-between items-center gap-6 max-w-[1120px] mx-auto">
          <div className="font-heading text-sm font-bold text-secondary">© 2026 Savrti Plant Exchange. Nurtured by Community.</div>
          <div className="flex gap-6">
            <span className="font-heading text-sm text-on-surface-variant hover:text-primary cursor-pointer">Privacy Policy</span>
            <span className="font-heading text-sm text-on-surface-variant hover:text-primary cursor-pointer">Community Guidelines</span>
            <span className="font-heading text-sm text-on-surface-variant hover:text-primary cursor-pointer">Contact Us</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
