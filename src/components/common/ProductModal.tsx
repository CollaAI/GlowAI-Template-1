import { useState, useEffect } from 'react';
import { ShoppingBag, X, Plus, Minus } from 'lucide-react';
import type { Product } from '../../types';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProductModal = ({ product, isOpen, onClose }: ProductModalProps) => {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setQuantity(1);
    }
  }, [product]);

  if (!isOpen || !product) return null;

  const handleQuantityChange = (action: 'increase' | 'decrease') => {
    if (action === 'increase' && quantity < product.stock) {
      setQuantity(quantity + 1);
    } else if (action === 'decrease' && quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = () => {
    console.log(`Added ${quantity} of ${product.name} to cart`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={onClose} />
      
      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all w-full mx-2 sm:mx-4 sm:w-full sm:max-w-2xl max-h-[95vh] overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900">{product.name}</h3>
            <button
              onClick={onClose}
              className="rounded-md text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Content */}
          <div className="p-3 sm:p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6">
              {/* Product Image */}
              <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-lg bg-gray-200 max-h-48 sm:max-h-full">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover object-center"
                />
              </div>

              {/* Product Details */}
              <div>
                <div className="mb-2 sm:mb-4">
                  <span className="text-xs sm:text-sm text-primary-600 font-medium">{product.category}</span>
                  {product.featured && (
                    <span className="ml-1 sm:ml-2 inline-block bg-yellow-100 text-yellow-800 px-1 py-0.5 sm:px-2 sm:py-1 rounded-full text-xs font-medium">
                      Destaque
                    </span>
                  )}
                </div>

                <p className="text-sm sm:text-base text-gray-600 mb-2 sm:mb-4">{product.description}</p>

                <div className="mb-2 sm:mb-4">
                  <span className="text-xl sm:text-2xl font-bold text-primary-600">
                    R$ {product.price.toFixed(2)}
                  </span>
                </div>

                <div className="mb-3 sm:mb-6">
                  <p className="text-xs sm:text-sm text-gray-600 mb-1 sm:mb-2">
                    <span className="font-medium">Estoque:</span> {product.stock} unidades
                  </p>
                  {product.stock <= 5 && product.stock > 0 && (
                    <p className="text-xs sm:text-sm text-orange-600">
                      ⚠️ Apenas {product.stock} disponíveis
                    </p>
                  )}
                </div>

                {/* Quantity Selector */}
                <div className="mb-3 sm:mb-6">
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                    Quantidade:
                  </label>
                  <div className="flex items-center space-x-2 sm:space-x-3">
                    <button
                      onClick={() => handleQuantityChange('decrease')}
                      className="p-1.5 sm:p-2 rounded-md border border-gray-300 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled={quantity <= 1}
                    >
                      <Minus className="h-3 w-3 sm:h-4 sm:w-4" />
                    </button>
                    <span className="text-base sm:text-lg font-medium w-8 sm:w-12 text-center">{quantity}</span>
                    <button
                      onClick={() => handleQuantityChange('increase')}
                      className="p-1.5 sm:p-2 rounded-md border border-gray-300 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled={quantity >= product.stock}
                    >
                      <Plus className="h-3 w-3 sm:h-4 sm:w-4" />
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 sm:gap-3">
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 inline-flex items-center justify-center px-3 py-2 sm:px-6 sm:py-3 bg-primary-600 text-white font-medium sm:font-semibold rounded-md hover:bg-primary-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed text-sm sm:text-base"
                    disabled={product.stock === 0}
                  >
                    <ShoppingBag className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2" />
                    {product.stock === 0 ? 'Esgotado' : 'Adicionar'}
                  </button>
                  <button
                    onClick={onClose}
                    className="px-3 py-2 sm:px-6 sm:py-3 border border-gray-300 text-gray-700 font-medium sm:font-semibold rounded-md hover:bg-gray-50 transition-colors text-sm sm:text-base"
                  >
                    Fechar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;