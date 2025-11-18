import { useState } from 'react';
import { Star } from 'lucide-react';

interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  avatar: string;
}

const Reviews = () => {
  const [reviews] = useState<Review[]>([
    {
      id: '1',
      name: 'Ana Paula Dias',
      rating: 5,
      comment: 'Lugar impecável. Atendimento sensacional, extremamente atenciosos e profissionais!',
      avatar: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Professional%20female%20portrait%20happy%20smile&image_size=square',
    },
    {
      id: '2',
      name: 'Juliana Ribeiro',
      rating: 4,
      comment: 'Gostei muito do tratamento, resultados já aparecem na segunda semana!',
      avatar: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Professional%20female%20portrait%20satisfied%20smile&image_size=square',
    },
    {
      id: '3',
      name: 'Marcos Vinicius',
      rating: 5,
      comment: 'Ambiente confortável, profissionais excelentes, recomendo demais.',
      avatar: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Professional%20male%20portrait%20confident%20smile&image_size=square',
    },
  ]);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            O que nossos clientes dizem
          </h2>
          <p className="text-lg text-gray-600">
            Avaliações reais de quem já experimentou nossos serviços
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center mb-4">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h3 className="font-semibold text-gray-900">{review.name}</h3>
                  <div className="flex items-center">
                    {renderStars(review.rating)}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 italic">"{review.comment}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;