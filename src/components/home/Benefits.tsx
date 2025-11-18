import { CheckCircle, Sparkles, Shield, Heart } from 'lucide-react';

const Benefits = () => {
  const benefits = [
    {
      icon: <CheckCircle className="h-8 w-8 text-green-600" />,
      title: 'Resultados Comprovados',
      description: 'Tratamentos com eficácia comprovada e resultados duradouros que transformam sua autoestima.',
    },
    {
      icon: <Sparkles className="h-8 w-8 text-yellow-600" />,
      title: 'Tecnologia de Ponta',
      description: 'Equipamentos modernos e certificados que garantem segurança e eficácia em todos os procedimentos.',
    },
    {
      icon: <Shield className="h-8 w-8 text-blue-600" />,
      title: 'Segurança Garantida',
      description: 'Todos os procedimentos seguem rigorosos protocolos de segurança e higiene.',
    },
    {
      icon: <Heart className="h-8 w-8 text-red-600" />,
      title: 'Atendimento Personalizado',
      description: 'Cada cliente recebe um tratamento personalizado de acordo com suas necessidades específicas.',
    },
  ];

  return (
    <section className="py-16 bg-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Por que escolher a RenovaLux?
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Nossos diferenciais fazem da RenovaLux a melhor escolha para seus tratamentos estéticos
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-center mb-4">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {benefit.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;