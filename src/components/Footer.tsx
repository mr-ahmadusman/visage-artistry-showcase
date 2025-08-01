import { motion } from 'framer-motion';
import { Heart, Camera, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="font-playfair text-3xl font-bold mb-4 text-accent">
              Elena Vasquez
            </div>
            <p className="font-jost text-primary-foreground/80 leading-relaxed mb-6">
              Award-winning photographer specializing in luxury fashion, corporate portraits, 
              and exclusive events. Creating timeless images that tell extraordinary stories.
            </p>
            <div className="flex items-center space-x-2 text-sm text-primary-foreground/60">
              <Camera className="w-4 h-4" />
              <span>Professional Photography Since 2014</span>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="font-playfair text-xl font-semibold mb-6">Services</h3>
            <ul className="space-y-3 font-jost">
              {[
                'Fashion Photography',
                'Wedding Photography', 
                'Corporate Portraits',
                'Personal Branding',
                'Celebrity & VIP',
                'Destination Shoots'
              ].map((service, index) => (
                <motion.li
                  key={service}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <a 
                    href="#services" 
                    className="text-primary-foreground/80 hover:text-accent transition-colors duration-300"
                  >
                    {service}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="font-playfair text-xl font-semibold mb-6">Contact</h3>
            <div className="space-y-4 font-jost">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                viewport={{ once: true }}
                className="flex items-center space-x-3"
              >
                <Mail className="w-5 h-5 text-accent" />
                <a 
                  href="mailto:elena@elenavasquez.com"
                  className="text-primary-foreground/80 hover:text-accent transition-colors duration-300"
                >
                  elena@elenavasquez.com
                </a>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.35 }}
                viewport={{ once: true }}
                className="flex items-center space-x-3"
              >
                <Phone className="w-5 h-5 text-accent" />
                <a 
                  href="tel:+15551234567"
                  className="text-primary-foreground/80 hover:text-accent transition-colors duration-300"
                >
                  +1 (555) 123-4567
                </a>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.4 }}
                viewport={{ once: true }}
                className="flex items-center space-x-3"
              >
                <MapPin className="w-5 h-5 text-accent" />
                <span className="text-primary-foreground/80">New York City, NY</span>
              </motion.div>
            </div>

            {/* Awards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              viewport={{ once: true }}
              className="mt-8 p-4 bg-accent/10 rounded-lg"
            >
              <div className="text-sm text-accent font-semibold mb-1">Recent Achievement</div>
              <div className="text-sm text-primary-foreground/80">
                Winner - International Photography Awards 2024
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="border-t border-primary-foreground/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <div className="font-jost text-sm text-primary-foreground/60 mb-4 md:mb-0">
            © {currentYear} Elena Vasquez Photography. All rights reserved.
          </div>
          <div className="flex items-center space-x-2 text-sm text-primary-foreground/60">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-accent" />
            <span>in New York</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;