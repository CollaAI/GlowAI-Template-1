import { Users, Award, Heart, Clock } from 'lucide-react';

const About = () => {
  let cfg: { hero?: { title: string; subtitle: string; description: string; imageUrl: string }; about?: { title: string; description: string } } | null = null;
  try {
    const raw = localStorage.getItem('siteConfig');
    cfg = raw ? JSON.parse(raw) : null;
  } catch {
    cfg = null;
  }

  const features = [
    {
      icon: <Users className="h-8 w-8 text-primary-600" />,
      title: 'Equipe Especializada',
      description: 'Profissionais com formação contínua e certificações internacionais',
    },
    {
      icon: <Award className="h-8 w-8 text-primary-600" />,
      title: 'Tecnologia Avançada',
      description: 'Equipamentos certificados pela Anvisa e tecnologias de ponta',
    },
    {
      icon: <Heart className="h-8 w-8 text-primary-600" />,
      title: 'Atendimento Humanizado',
      description: 'Cuidado personalizado e atenção individualizada a cada cliente',
    },
    {
      icon: <Clock className="h-8 w-8 text-primary-600" />,
      title: 'Resultados Comprovados',
      description: 'Tratamentos com eficácia comprovada e resultados duradouros',
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            {cfg?.about?.title || 'Sobre a RenovaLux'}
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {cfg?.about?.description || 'Somos uma clínica de estética avançada que combina ciência e tecnologia para proporcionar os melhores resultados em tratamentos faciais e corporais.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="flex justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;