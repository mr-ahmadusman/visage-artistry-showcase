import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, Camera, Heart, Globe } from 'lucide-react';
import photographerPortrait from '@/assets/photographer-portrait.jpg';

const AboutSection = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const achievements = [
    { icon: Award, title: 'International Awards', description: 'Winner of 15 prestigious photography awards including World Press Photo' },
    { icon: Camera, title: 'Professional Experience', description: '10+ years capturing luxury fashion and corporate portraits' },
    { icon: Heart, title: 'Artistic Vision', description: 'Passionate about creating emotional connections through visual storytelling' },
    { icon: Globe, title: 'Global Reach', description: 'Collaborated with clients across 25+ countries worldwide' },
  ];

  return (
    <section id="about" className="section-padding bg-gradient-section">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl md:text-6xl font-bold mb-6">
            About <span className="text-accent">Elena</span>
          </h2>
          <p className="font-jost text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A visionary photographer dedicated to capturing the essence of luxury and elegance in every frame
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl shadow-strong">
              <img
                src={photographerPortrait}
                alt="Elena Vasquez - Professional Photographer"
                className="w-full h-auto object-cover transform transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            
            {/* Floating Quote */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="absolute -bottom-6 -right-6 bg-accent text-black p-6 rounded-2xl shadow-gold max-w-xs"
            >
              <p className="font-playfair italic text-lg font-medium">
                "Every photograph tells a story. I create visual narratives that resonate with the soul."
              </p>
              <div className="mt-2 text-sm font-jost font-semibold">
                - Elena Vasquez
              </div>
            </motion.div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div>
              <h3 className="font-playfair text-3xl font-bold mb-4">
                Crafting Visual Stories Since 2014
              </h3>
              <p className="font-jost text-lg text-muted-foreground leading-relaxed mb-6">
                Born in Barcelona and trained at the prestigious École de Photographie de Paris, 
                Elena brings a unique European elegance to her work. Her artistic vision combines 
                classical composition with contemporary innovation, creating timeless images that 
                transcend trends.
              </p>
              <p className="font-jost text-lg text-muted-foreground leading-relaxed">
                From luxury fashion campaigns for international brands to intimate corporate 
                portraits of Fortune 500 executives, Elena's portfolio reflects her commitment 
                to excellence and her ability to capture the authentic essence of her subjects.
              </p>
            </div>

            {/* Signature */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="relative"
            >
              <div className="font-playfair text-4xl text-accent italic">
                Elena Vasquez
              </div>
              <div className="h-0.5 w-32 bg-accent mt-2"></div>
            </motion.div>
          </motion.div>
        </div>

        {/* Achievements Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20"
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.2 + index * 0.1 }}
              className="text-center group"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-accent/10 rounded-full flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-300">
                <achievement.icon className="w-8 h-8 text-accent" />
              </div>
              <h4 className="font-playfair text-xl font-semibold mb-2">
                {achievement.title}
              </h4>
              <p className="font-jost text-muted-foreground leading-relaxed">
                {achievement.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;