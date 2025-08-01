import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Camera, Users, Edit, Heart, ArrowRight } from 'lucide-react';

const ProcessSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const steps = [
    {
      id: 1,
      number: "01",
      title: "Consultation & Planning",
      description: "We start with an in-depth consultation to understand your vision, style preferences, and specific requirements. Together, we'll plan every detail to ensure your shoot exceeds expectations.",
      icon: Users,
      color: "from-gold/20 to-gold/10"
    },
    {
      id: 2,
      number: "02", 
      title: "The Photography Session",
      description: "During the shoot, I focus on capturing authentic moments and genuine emotions. My approach combines technical expertise with creative direction to bring your vision to life.",
      icon: Camera,
      color: "from-accent/20 to-accent/10"
    },
    {
      id: 3,
      number: "03",
      title: "Professional Editing",
      description: "Each image undergoes meticulous post-processing using industry-leading techniques. I enhance the natural beauty while maintaining the authentic essence of each moment.",
      icon: Edit,
      color: "from-primary/20 to-primary/10"
    },
    {
      id: 4,
      number: "04",
      title: "Delivery & Memories",
      description: "You'll receive your beautifully edited images in high-resolution format, along with a personalized online gallery for easy sharing with family and friends.",
      icon: Heart,
      color: "from-gold/20 to-gold/10"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  const lineVariants = {
    hidden: { scaleY: 0 },
    visible: { scaleY: 1 }
  };

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-gold to-transparent"></div>
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-accent to-transparent"></div>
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
            My Process
          </motion.span>
          <motion.h2
            variants={itemVariants}
            className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            How We Create Magic
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="font-jost text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            From initial consultation to final delivery, every step is carefully crafted to ensure an exceptional experience
          </motion.p>
        </motion.div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2">
            <motion.div
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={lineVariants}
              className="w-full h-full bg-gradient-to-b from-gold via-accent to-gold origin-top"
            />
          </div>

          <motion.div
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={containerVariants}
            className="space-y-12 lg:space-y-24"
          >
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              const isEven = index % 2 === 0;
              
              return (
                <motion.div
                  key={step.id}
                  variants={itemVariants}
                  className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-16 ${
                    isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Content */}
                  <div className="flex-1 lg:max-w-md">
                    <div className={`text-center ${isEven ? 'lg:text-right' : 'lg:text-left'}`}>
                      <div className="inline-block bg-gradient-gold text-white px-4 py-2 rounded-full font-jost font-bold text-sm mb-4">
                        Step {step.number}
                      </div>
                      <h3 className="font-playfair text-2xl lg:text-3xl font-bold mb-4">
                        {step.title}
                      </h3>
                      <p className="font-jost text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Icon Circle */}
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-gradient-gold flex items-center justify-center shadow-gold group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-10 h-10 text-white" />
                    </div>
                    
                    {/* Connecting dots for mobile */}
                    {index < steps.length - 1 && (
                      <div className="lg:hidden absolute -bottom-6 left-1/2 -translate-x-1/2 w-2 h-2 bg-accent rounded-full">
                        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-px h-4 bg-accent"></div>
                      </div>
                    )}
                  </div>

                  {/* Spacer for even layout */}
                  <div className="flex-1 lg:max-w-md hidden lg:block"></div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={itemVariants}
          className="text-center mt-16"
        >
          <div className="bg-card/40 backdrop-blur-sm border border-border/50 rounded-2xl p-8 max-w-md mx-auto">
            <h3 className="font-playfair text-xl font-bold mb-4">
              Ready to Start?
            </h3>
            <p className="font-jost text-muted-foreground mb-6">
              Let's discuss your vision and create something beautiful together
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 bg-gradient-gold text-white px-6 py-3 rounded-full font-jost font-medium hover:shadow-gold transition-all duration-300"
            >
              Book Consultation
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProcessSection;