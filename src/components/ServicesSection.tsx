import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Camera, Users, Briefcase, Heart, Star, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ServicesSection = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const services = [
    {
      icon: Camera,
      title: 'Fashion Photography',
      description: 'High-end fashion campaigns, editorial shoots, and luxury brand photography with artistic vision and commercial appeal.',
      features: ['Editorial Campaigns', 'Luxury Brand Photography', 'Fashion Portraits', 'Creative Direction'],
      price: 'Starting at $2,500'
    },
    {
      icon: Users,
      title: 'Wedding Photography',
      description: 'Elegant wedding photography that captures the romance and intimacy of your special day with timeless sophistication.',
      features: ['Full Day Coverage', 'Engagement Sessions', 'Album Design', 'Digital Gallery'],
      price: 'Starting at $4,000'
    },
    {
      icon: Briefcase,
      title: 'Corporate Portraits',
      description: 'Professional corporate photography for executives, entrepreneurs, and business leaders that conveys authority and approachability.',
      features: ['Executive Headshots', 'Corporate Events', 'Team Photography', 'Brand Storytelling'],
      price: 'Starting at $800'
    },
    {
      icon: Heart,
      title: 'Personal Branding',
      description: 'Comprehensive personal branding photography that helps entrepreneurs and creatives establish their unique visual identity.',
      features: ['Brand Strategy Sessions', 'Lifestyle Photography', 'Social Media Content', 'Website Photography'],
      price: 'Starting at $1,500'
    },
    {
      icon: Star,
      title: 'Celebrity & VIP',
      description: 'Exclusive photography services for celebrities, public figures, and VIP clients requiring discretion and exceptional quality.',
      features: ['Red Carpet Events', 'Private Sessions', 'Publicity Photography', 'Press Kit Creation'],
      price: 'Custom Pricing'
    },
    {
      icon: Globe,
      title: 'Destination Shoots',
      description: 'Worldwide photography services for destination weddings, luxury travel, and international fashion campaigns.',
      features: ['Global Travel', 'Location Scouting', 'Permit Coordination', 'Local Crew Management'],
      price: 'Custom Quote'
    }
  ];

  return (
    <section id="services" className="section-padding bg-gradient-section">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl md:text-6xl font-bold mb-6">
            Photography <span className="text-accent">Services</span>
          </h2>
          <p className="font-jost text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Comprehensive photography services tailored for discerning clients who demand excellence and artistic vision
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative bg-card rounded-2xl p-8 shadow-soft hover:shadow-medium transition-all duration-500 border border-border/50 hover:border-accent/20 h-full">
                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors duration-300"
                >
                  <service.icon className="w-8 h-8 text-accent" />
                </motion.div>

                {/* Content */}
                <h3 className="font-playfair text-2xl font-semibold mb-4 group-hover:text-accent transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="font-jost text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <motion.li
                      key={feature}
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: index * 0.1 + featureIndex * 0.05 }}
                      className="font-jost text-sm text-muted-foreground flex items-center"
                    >
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mr-3 flex-shrink-0" />
                      {feature}
                    </motion.li>
                  ))}
                </ul>

                {/* Price */}
                <div className="border-t border-border pt-6 mt-auto">
                  <div className="flex items-center justify-between">
                    <span className="font-playfair text-xl font-semibold text-accent">
                      {service.price}
                    </span>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-accent hover:text-accent-foreground"
                    >
                      Learn More
                    </Button>
                  </div>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 rounded-2xl bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-card rounded-2xl p-8 md:p-12 shadow-medium border border-border/50">
            <h3 className="font-playfair text-3xl md:text-4xl font-bold mb-4">
              Ready to Create Something <span className="text-accent">Extraordinary?</span>
            </h3>
            <p className="font-jost text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's discuss your vision and create stunning photography that exceeds your expectations. 
              Every project begins with a consultation to understand your unique needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-jost font-semibold px-8 py-4 text-lg"
              >
                Schedule Consultation
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="font-jost font-semibold px-8 py-4 text-lg hover:bg-accent hover:text-accent-foreground border-accent"
              >
                View Pricing Guide
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;