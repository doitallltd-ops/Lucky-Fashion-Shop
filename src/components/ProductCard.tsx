import React from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, Star } from 'lucide-react';
import { Product } from '../constants';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        
        {product.isNew && (
          <span className="absolute top-4 left-4 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 shadow-lg">
            New
          </span>
        )}
        
        {product.isTrending && (
          <span className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 shadow-lg">
            Trending
          </span>
        )}

        <button
          onClick={() => addToCart(product)}
          className="absolute bottom-4 left-4 right-4 bg-white text-blue-600 py-3 text-sm font-bold uppercase tracking-widest opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2 hover:bg-blue-600 hover:text-white shadow-xl"
        >
          <ShoppingCart size={16} />
          Add to Cart
        </button>
      </div>

      <div className="space-y-1">
        <div className="flex justify-between items-start">
          <h3 className="text-sm font-medium text-slate-900 group-hover:text-blue-600 cursor-pointer transition-colors">
            {product.name}
          </h3>
          <p className="text-sm font-bold text-blue-600">${product.price}</p>
        </div>
        <p className="text-xs text-slate-500 uppercase tracking-widest">{product.category}</p>
        <div className="flex items-center gap-1">
          <Star size={12} className="fill-red-500 text-red-500" />
          <span className="text-xs font-medium">{product.rating}</span>
          <span className="text-xs text-slate-400">({product.reviews})</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
