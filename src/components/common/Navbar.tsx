import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, User, LogOut } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface NavbarProps {
  forceSolid?: boolean;
}

const Navbar = ({ forceSolid = false }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Produtos', href: '/user/products' },
    { name: 'Sobre', href: '/#about' },
    { name: 'Contato', href: '/#contact' },
  ];

  // Determine if navbar should have solid background
  const shouldHaveSolidBg = forceSolid || isScrolled || location.pathname !== '/';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      shouldHaveSolidBg ? 'bg-white shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className={`text-2xl font-bold transition-colors ${
                shouldHaveSolidBg ? 'text-primary-600' : 'text-white'
              }`}>
                RenovaLux
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`font-medium transition-colors ${
                  shouldHaveSolidBg ? 'text-gray-700 hover:text-primary-600' : 'text-white hover:text-primary-200'
                }`}
              >
                {item.name}
              </Link>
            ))}
            
            {user ? (
              <div className="flex items-center space-x-4">
                {user.role === 'admin' && (
                  <Link
                    to="/admin"
                    className={`font-medium transition-colors ${
                      shouldHaveSolidBg ? 'text-gray-700 hover:text-primary-600' : 'text-white hover:text-primary-200'
                    }`}
                  >
                    Dashboard
                  </Link>
                )}
                {user.role === 'admin' && (
                  <Link
                    to="/admin/site"
                    className={`font-medium transition-colors ${
                      shouldHaveSolidBg ? 'text-gray-700 hover:text-primary-600' : 'text-white hover:text-primary-200'
                    }`}
                  >
                    Aparência
                  </Link>
                )}
                {user.role === 'admin' && (
                  <Link
                    to="/admin/chatbot"
                    className={`font-medium transition-colors ${
                      shouldHaveSolidBg ? 'text-gray-700 hover:text-primary-600' : 'text-white hover:text-primary-200'
                    }`}
                  >
                    Chatbot
                  </Link>
                )}
                <Link
                  to="/user/profile"
                  className={`flex items-center space-x-2 font-medium transition-colors ${
                    shouldHaveSolidBg ? 'text-gray-700 hover:text-primary-600' : 'text-white hover:text-primary-200'
                  }`}
                >
                  <User className="h-5 w-5" />
                  <span>{user.name}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className={`flex items-center space-x-1 font-medium transition-colors ${
                    shouldHaveSolidBg ? 'text-gray-700 hover:text-primary-600' : 'text-white hover:text-primary-200'
                  }`}
                >
                  <LogOut className="h-5 w-5" />
                  <span>Sair</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center">
                <Link
                  to="/login"
                  className={`font-medium transition-colors ${
                    shouldHaveSolidBg ? 'text-gray-700 hover:text-primary-600' : 'text-white hover:text-primary-200'
                  }`}
                >
                  Entrar
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md transition-colors ${
                shouldHaveSolidBg ? 'text-gray-700 hover:text-primary-600' : 'text-white hover:text-primary-200'
              }`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="block px-3 py-2 text-gray-700 hover:text-primary-600 font-medium"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            
            {user ? (
              <div className="border-t border-gray-200 pt-4">
                {user.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="flex items-center px-3 py-2 text-gray-700 hover:text-primary-600 font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    Dashboard
                  </Link>
                )}
                {user.role === 'admin' && (
                  <Link
                    to="/admin/site"
                    className="flex items-center px-3 py-2 text-gray-700 hover:text-primary-600 font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    Aparência
                  </Link>
                )}
                {user.role === 'admin' && (
                  <Link
                    to="/admin/chatbot"
                    className="flex items-center px-3 py-2 text-gray-700 hover:text-primary-600 font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    Chatbot
                  </Link>
                )}
                <Link
                  to="/user/profile"
                  className="flex items-center px-3 py-2 text-gray-700 hover:text-primary-600 font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  <User className="mr-2 h-5 w-5" />
                  {user.name}
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center px-3 py-2 text-gray-700 hover:text-primary-600 font-medium w-full text-left"
                >
                  <LogOut className="mr-2 h-5 w-5" />
                  Sair
                </button>
              </div>
            ) : (
              <div className="border-t border-gray-200 pt-4">
                <Link
                  to="/login"
                  className="block px-3 py-2 text-gray-700 hover:text-primary-600 font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  Entrar
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;