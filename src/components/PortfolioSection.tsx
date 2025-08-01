import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { X, ZoomIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import portfolio1 from '@/assets/portfolio-1.jpg';
import portfolio2 from '@/assets/portfolio-2.jpg';
import portfolio3 from '@/assets/portfolio-3.jpg';
import portfolio4 from '@/assets/portfolio-4.jpg';

interface PortfolioItem {
  id: number;
  image: string;
  title: string;
  category: string;
  description: string;
}

const PortfolioSection = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxImage, setLightboxImage] = useState<PortfolioItem | null>(null);

  const categories = [
    { id: 'all', name: 'All Work' },
    { id: 'fashion', name: 'Fashion' },
    { id: 'wedding', name: 'Wedding' },
    { id: 'corporate', name: 'Corporate' },
    { id: 'product', name: 'Product' },
  ];

  const portfolioItems: PortfolioItem[] = [
    {
      id: 1,
      image: portfolio1,
      title: 'Luxury Fashion Campaign',
      category: 'fashion',
      description: 'High-end fashion photography for international luxury brand featuring dramatic lighting and elegant compositions.'
    },
    {
      id: 2,
      image: portfolio2,
      title: 'Elite Wedding Photography',
      category: 'wedding',
      description: 'Romantic wedding photography capturing intimate moments with artistic flair and timeless elegance.'
    },
    {
      id: 3,
      image: portfolio3,
      title: 'Executive Portraits',
      category: 'corporate',
      description: 'Professional corporate photography for Fortune 500 executives with sophisticated studio lighting.'
    },
    {
      id: 4,
      image: portfolio4,
      title: 'Luxury Product Photography',
      category: 'product',
      description: 'Premium product photography showcasing luxury goods with meticulous attention to detail and lighting.'
    },
    // Duplicate items for masonry effect
    {
      id: 5,
      image: portfolio1,
      title: 'Editorial Fashion Shoot',
      category: 'fashion',
      description: 'Creative editorial photography with avant-garde styling and innovative lighting techniques.'
    },
    {
      id: 6,
      image: portfolio3,
      title: 'CEO Portrait Session',
      category: 'corporate',
      description: 'Distinguished portrait photography for business leaders with professional studio setup.'
    },
  ];

  const filteredItems = selectedCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === selectedCategory);

  return (
    <section id="portfolio" className="section-padding bg-gallery-bg">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl md:text-6xl font-bold mb-6">
            Featured <span className="text-accent">Portfolio</span>
          </h2>
          <p className="font-jost text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A curated selection of my finest work spanning luxury fashion, corporate portraits, and exclusive events
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
            >
              <Button
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className={`font-jost font-medium px-6 py-2 transition-all duration-300 ${
                  selectedCategory === category.id 
                    ? 'bg-accent text-accent-foreground shadow-gold' 
                    : 'hover:bg-accent/10'
                }`}
              >
                {category.name}
              </Button>
            </motion.div>
          ))}
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="masonry-grid"
        >
          <AnimatePresence mode="wait">
            {filteredItems.map((item, index) => (
              <motion.div
                key={`${selectedCategory}-${item.id}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="masonry-item group cursor-pointer"
                onClick={() => setLightboxImage(item)}
              >
                <div className="relative overflow-hidden rounded-xl shadow-medium hover:shadow-strong transition-all duration-500">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <ZoomIn className="w-12 h-12 text-white" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="font-playfair text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="font-jost text-sm opacity-90">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center mt-12"
        >
          <Button 
            size="lg" 
            variant="outline"
            className="font-jost font-semibold px-8 py-4 text-lg hover:bg-accent hover:text-accent-foreground border-accent"
          >
            View Complete Portfolio
          </Button>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightboxImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-4xl max-h-[90vh] bg-white rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightboxImage.image}
                alt={lightboxImage.title}
                className="w-full h-auto object-contain"
              />
              <div className="absolute top-4 right-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setLightboxImage(null)}
                  className="bg-black/20 hover:bg-black/40 text-white"
                >
                  <X className="w-6 h-6" />
                </Button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                <h3 className="font-playfair text-2xl font-semibold mb-2">{lightboxImage.title}</h3>
                <p className="font-jost text-white/90">{lightboxImage.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PortfolioSection;