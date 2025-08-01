import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, Trophy, Medal, Star } from 'lucide-react';

const AwardsSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const awards = [
    {
      id: 1,
      year: "2024",
      title: "International Photography Awards",
      category: "Wedding Photographer of the Year",
      icon: Trophy,
      color: "text-gold"
    },
    {
      id: 2,
      year: "2023",
      title: "World Photography Organisation",
      category: "Professional Competition Winner",
      icon: Award,
      color: "text-accent"
    },
    {
      id: 3,
      year: "2023",
      title: "Sony World Photography Awards",
      category: "Portrait Category - Gold",
      icon: Medal,
      color: "text-gold"
    },
    {
      id: 4,
      year: "2022",
      title: "National Geographic",
      category: "Featured Artist",
      icon: Star,
      color: "text-primary"
    }
  ];

  const recognitions = [
    "Vogue Magazine Featured Artist",
    "Harper's Bazaar Contributor",
    "Magnum Photos Recognition",
    "Leica Camera Ambassador"
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-gold rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-gradient-radial from-accent/30 to-transparent rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10" ref={ref}>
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
            Recognition
          </motion.span>
          <motion.h2
            variants={itemVariants}
            className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            Awards & Honors
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="font-jost text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Recognition from the global photography community for excellence and innovation
          </motion.p>
        </motion.div>

        {/* Awards Grid */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {awards.map((award, index) => {
            const IconComponent = award.icon;
            return (
              <motion.div
                key={award.id}
                variants={itemVariants}
                className="group"
              >
                <div className="relative bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl p-6 text-center hover:bg-card/80 transition-all duration-500 hover:shadow-medium hover:-translate-y-2">
                  {/* Icon */}
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-gold rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>

                  {/* Year Badge */}
                  <div className="inline-block bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium mb-3">
                    {award.year}
                  </div>

                  {/* Award Details */}
                  <h3 className="font-playfair font-semibold text-foreground mb-2 text-lg">
                    {award.title}
                  </h3>
                  <p className="font-jost text-muted-foreground text-sm">
                    {award.category}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Recognition List */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="bg-card/40 backdrop-blur-sm border border-border/50 rounded-2xl p-8"
        >
          <motion.h3
            variants={itemVariants}
            className="font-playfair text-2xl font-bold text-center mb-8"
          >
            Featured & Published
          </motion.h3>
          
          <motion.div
            variants={containerVariants}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {recognitions.map((recognition, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex items-center gap-3 p-4 bg-background/50 rounded-lg border border-border/30 hover:bg-background/70 transition-colors duration-300"
              >
                <div className="w-2 h-2 bg-gold rounded-full flex-shrink-0"></div>
                <span className="font-jost text-foreground/90 text-sm">
                  {recognition}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={itemVariants}
          className="text-center mt-12"
        >
          <p className="font-jost text-muted-foreground mb-6">
            Trusted by luxury brands and discerning clients worldwide
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 bg-gradient-gold text-white px-8 py-3 rounded-full font-jost font-medium hover:shadow-gold transition-all duration-300"
          >
            View Portfolio
            <Star className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default AwardsSection;