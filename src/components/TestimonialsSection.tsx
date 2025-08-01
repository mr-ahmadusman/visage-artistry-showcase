import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star, Quote } from 'lucide-react';

const TestimonialsSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Fashion Model",
      content: "Elena's artistry is unmatched. She captured not just my image, but my essence. Every shot tells a story, and working with her was an absolute dream.",
      rating: 5,
      image: "/api/placeholder/80/80"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Wedding Client",
      content: "Our wedding photos are masterpieces. Elena has this incredible ability to capture the most intimate moments while making everyone feel comfortable.",
      rating: 5,
      image: "/api/placeholder/80/80"
    },
    {
      id: 3,
      name: "Alexandra Ross",
      role: "CEO, Luxury Brand",
      content: "Professional, creative, and absolutely brilliant. Elena transformed our brand campaign into something extraordinary. Her vision is remarkable.",
      rating: 5,
      image: "/api/placeholder/80/80"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-24 bg-gradient-section relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-gold animate-float"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 rounded-full bg-accent animate-float" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.span
            variants={itemVariants}
            className="inline-block font-jost text-accent font-medium tracking-wider uppercase text-sm mb-4"
          >
            Client Love
          </motion.span>
          <motion.h2
            variants={itemVariants}
            className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            What They Say
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="font-jost text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Words from clients who trusted me to capture their most precious moments
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid lg:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              variants={itemVariants}
              className="group"
            >
              <div className="relative bg-card/80 backdrop-blur-sm rounded-2xl p-8 shadow-soft hover:shadow-medium transition-all duration-500 border border-border/50 h-full">
                {/* Quote Icon */}
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-gold rounded-full flex items-center justify-center shadow-gold group-hover:scale-110 transition-transform duration-300">
                  <Quote className="w-6 h-6 text-white" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                  ))}
                </div>

                {/* Content */}
                <p className="font-jost text-foreground/90 leading-relaxed mb-8 text-base">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-gold overflow-hidden">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-playfair font-semibold text-foreground">
                      {testimonial.name}
                    </h4>
                    <p className="font-jost text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="mt-16 text-center"
        >
          <motion.div
            variants={itemVariants}
            className="flex justify-center items-center gap-8 flex-wrap"
          >
            <div className="text-center">
              <div className="font-playfair text-3xl font-bold text-gold mb-1">500+</div>
              <div className="font-jost text-sm text-muted-foreground">Happy Clients</div>
            </div>
            <div className="w-px h-12 bg-border hidden md:block"></div>
            <div className="text-center">
              <div className="font-playfair text-3xl font-bold text-gold mb-1">5.0</div>
              <div className="font-jost text-sm text-muted-foreground">Average Rating</div>
            </div>
            <div className="w-px h-12 bg-border hidden md:block"></div>
            <div className="text-center">
              <div className="font-playfair text-3xl font-bold text-gold mb-1">99%</div>
              <div className="font-jost text-sm text-muted-foreground">Satisfaction Rate</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;