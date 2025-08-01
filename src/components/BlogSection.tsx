import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, ArrowRight, Eye, Heart } from 'lucide-react';

const BlogSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const blogPosts = [
    {
      id: 1,
      title: "Capturing Emotion in Portrait Photography",
      excerpt: "The art of revealing the soul through the lens - techniques and insights for creating powerful emotional connections in portraits.",
      image: "/api/placeholder/400/280",
      date: "2024-01-15",
      category: "Techniques",
      readTime: "5 min read",
      views: 1250,
      likes: 89
    },
    {
      id: 2,
      title: "Behind the Scenes: Luxury Wedding Shoot",
      excerpt: "A glimpse into the meticulous planning and creative process behind a high-end wedding photography session.",
      image: "/api/placeholder/400/280",
      date: "2024-01-10",
      category: "Wedding",
      readTime: "8 min read",
      views: 980,
      likes: 156
    },
    {
      id: 3,
      title: "Mastering Natural Light in Fashion Photography",
      excerpt: "How to work with natural light to create stunning fashion images that stand out in today's competitive market.",
      image: "/api/placeholder/400/280",
      date: "2024-01-05",
      category: "Fashion",
      readTime: "6 min read",
      views: 2100,
      likes: 234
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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <section className="py-24 bg-gradient-section relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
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
            Insights & Stories
          </motion.span>
          <motion.h2
            variants={itemVariants}
            className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            Latest from the Blog
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="font-jost text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Photography tips, behind-the-scenes stories, and creative inspiration from my journey
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid lg:grid-cols-3 gap-8 mb-12"
        >
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              variants={itemVariants}
              className="group cursor-pointer"
            >
              <div className="bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl overflow-hidden hover:bg-card/80 transition-all duration-500 hover:shadow-medium hover:-translate-y-2">
                {/* Image */}
                <div className="relative overflow-hidden h-48">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 bg-gold/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
                    {post.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Date */}
                  <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
                    <Calendar className="w-4 h-4" />
                    <span className="font-jost">{formatDate(post.date)}</span>
                    <span className="w-1 h-1 bg-muted-foreground rounded-full"></span>
                    <span className="font-jost">{post.readTime}</span>
                  </div>

                  {/* Title */}
                  <h3 className="font-playfair text-xl font-bold text-foreground mb-3 group-hover:text-gold transition-colors duration-300">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="font-jost text-muted-foreground text-sm leading-relaxed mb-4">
                    {post.excerpt}
                  </p>

                  {/* Meta & CTA */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        <span>{post.views}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Heart className="w-3 h-3" />
                        <span>{post.likes}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-1 text-gold font-jost text-sm font-medium group-hover:gap-2 transition-all duration-300">
                      Read More
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Newsletter Signup */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={itemVariants}
          className="bg-gradient-gold rounded-2xl p-8 text-center text-white"
        >
          <h3 className="font-playfair text-2xl font-bold mb-4">
            Stay Inspired
          </h3>
          <p className="font-jost text-white/90 mb-6 max-w-md mx-auto">
            Get photography tips, behind-the-scenes content, and exclusive insights delivered to your inbox.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/30"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-white text-gold font-jost font-medium rounded-lg hover:bg-white/90 transition-colors duration-300"
            >
              Subscribe
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogSection;