import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

  if (cart.length === 0) {
    return (
      <div className="pt-48 pb-24 px-6 text-center space-y-8">
        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto">
          <ShoppingBag size={40} className="text-gray-300" />
        </div>
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight uppercase">Your cart is empty</h1>
          <p className="text-gray-500">Looks like you haven't added anything to your cart yet.</p>
        </div>
        <Link
          to="/shop"
          className="inline-block bg-black text-white px-10 py-4 text-sm font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <h1 className="text-5xl font-bold tracking-tight uppercase mb-16 text-blue-900">Shopping Bag <span className="text-red-600">({totalItems})</span></h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-8">
          {cart.map((item) => (
            <motion.div
              layout
              key={item.id}
              className="flex gap-6 pb-8 border-b border-blue-50"
            >
              <div className="w-32 h-40 bg-slate-100 overflow-hidden shrink-0 border border-blue-50">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold uppercase tracking-tight text-blue-900">{item.name}</h3>
                    <p className="text-sm text-slate-500 uppercase tracking-widest">{item.category}</p>
                  </div>
                  <p className="font-bold text-blue-600">${item.price}</p>
                </div>

                <div className="flex justify-between items-end">
                  <div className="flex items-center border border-blue-100 rounded-md overflow-hidden">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-2 hover:bg-blue-50 text-blue-600 transition-colors"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-12 text-center text-sm font-bold text-blue-900">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-2 hover:bg-blue-50 text-blue-600 transition-colors"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-slate-400 hover:text-red-600 transition-colors flex items-center gap-1 text-xs font-bold uppercase tracking-widest"
                  >
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="space-y-8">
          <div className="bg-blue-50 p-8 space-y-6 rounded-xl border border-blue-100 shadow-sm">
            <h3 className="text-xl font-bold uppercase tracking-tight text-blue-900">Order Summary</h3>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-bold text-blue-900">${totalPrice}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span className="text-red-500 font-medium italic">Calculated at checkout</span>
              </div>
              <div className="pt-4 border-t border-blue-200 flex justify-between font-bold text-lg text-blue-900">
                <span>Total</span>
                <span className="text-red-600">${totalPrice}</span>
              </div>
            </div>
            <button className="w-full bg-blue-600 text-white py-4 font-bold uppercase tracking-[0.2em] hover:bg-red-600 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg">
              Checkout <ArrowRight size={18} />
            </button>
          </div>
          
          <div className="p-8 border border-blue-100 space-y-4 rounded-xl bg-white shadow-sm">
            <h4 className="font-bold uppercase tracking-widest text-xs text-blue-900">Secure Payments</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              We accept all major credit cards, UPI, and secure online payment methods. Your data is always protected.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
