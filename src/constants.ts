export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  rating: number;
  reviews: number;
  isNew?: boolean;
  isTrending?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Silk Evening Gown',
    price: 299,
    category: 'New Arrivals',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=800',
    description: 'Elegant silk gown perfect for formal events. Features a sleek silhouette and premium finish.',
    rating: 4.9,
    reviews: 124,
    isNew: true
  },
  {
    id: '2',
    name: 'Classic Denim Jacket',
    price: 89,
    category: 'Trending',
    image: 'https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?auto=format&fit=crop&q=80&w=800',
    description: 'Timeless denim jacket with a modern fit. Versatile and durable for everyday wear.',
    rating: 4.7,
    reviews: 89,
    isTrending: true
  },
  {
    id: '3',
    name: 'Floral Summer Dress',
    price: 120,
    category: 'Trending',
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=800',
    description: 'Lightweight and breathable floral dress, ideal for sunny days and garden parties.',
    rating: 4.8,
    reviews: 56,
    isTrending: true
  },
  {
    id: '4',
    name: 'Leather Crossbody Bag',
    price: 150,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800',
    description: 'Handcrafted leather bag with adjustable strap and multiple compartments.',
    rating: 4.9,
    reviews: 42
  },
  {
    id: '5',
    name: 'Minimalist Watch',
    price: 199,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800',
    description: 'Sleek and sophisticated watch with a leather band and minimalist dial.',
    rating: 4.6,
    reviews: 78
  },
  {
    id: '6',
    name: 'Cashmere Sweater',
    price: 180,
    category: 'New Arrivals',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=800',
    description: 'Ultra-soft cashmere sweater for ultimate comfort and warmth.',
    rating: 4.8,
    reviews: 34,
    isNew: true
  }
];

export const TESTIMONIALS = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    role: 'Fashion Blogger',
    content: 'Lucky Fashion Shop always has the most unique pieces. The quality is exceptional and the service is top-notch!',
    rating: 5
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Loyal Customer',
    content: 'I love the curated selection here. It is my go-to place for finding something special for any occasion.',
    rating: 5
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    role: 'Designer',
    content: 'The attention to detail in their products is impressive. A true gem in the fashion industry.',
    rating: 4.8
  }
];

export const BLOG_POSTS = [
  {
    id: '1',
    title: 'Summer Fashion Trends 2026',
    excerpt: 'Discover the hottest styles and colors for the upcoming summer season.',
    date: 'April 1, 2026',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: 'How to Style Your Denim',
    excerpt: 'Pro tips on making the most of your denim collection for any occasion.',
    date: 'March 25, 2026',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=800'
  }
];
