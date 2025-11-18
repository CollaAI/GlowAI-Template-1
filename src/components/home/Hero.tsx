import { Link } from 'react-router-dom';
import { Sparkles, ShoppingBag, Users } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useMemo } from 'react';

const Hero = () => {
  const { user } = useAuth();

  const config = useMemo(() => {
    try {
      const raw = localStorage.getItem('siteConfig');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, []);

  const backgroundStyle = config?.hero?.imageUrl
    ? { backgroundImage: `url(${config.hero.imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    : undefined;

  return (
    <section className={`relative ${backgroundStyle ? '' : 'bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800'} text-white`} style={backgroundStyle}>
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="text-center">
          <div className="flex justify-center items-center mb-6">
            <Sparkles className="h-8 w-8 text-yellow-300 mr-3" />
            <h1 className="text-4xl lg:text-6xl font-bold">
              {config?.hero?.title || 'Clínica RenovaLux'}
            </h1>
          </div>
          <p className="text-xl lg:text-2xl mb-4 text-primary-100">
            {config?.hero?.subtitle || 'Sua beleza, nossa ciência.'}
          </p>
          <p className="text-lg mb-8 max-w-3xl mx-auto text-primary-200">
            {config?.hero?.description || 'Especialistas em estética avançada com tecnologia de ponta e profissionais qualificados. Transforme sua beleza com os tratamentos mais modernos do mercado.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/user/products"
              className="inline-flex items-center px-8 py-3 bg-white text-primary-700 font-semibold rounded-lg hover:bg-primary-50 transition-colors"
            >
              <ShoppingBag className="mr-2 h-5 w-5" />
              Conheça nossos produtos
            </Link>
            {user && user.role === 'admin' && (
              <Link
                to="/admin"
                className="inline-flex items-center px-8 py-3 bg-yellow-400 text-primary-800 font-semibold rounded-lg hover:bg-yellow-300 transition-colors"
              >
                <Users className="mr-2 h-5 w-5" />
                Minha área
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;