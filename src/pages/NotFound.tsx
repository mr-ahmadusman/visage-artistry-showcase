import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center container-custom"
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <h1 className="font-playfair text-8xl md:text-9xl font-bold text-accent mb-4">404</h1>
          <h2 className="font-playfair text-3xl md:text-4xl font-semibold mb-4">Page Not Found</h2>
          <p className="font-jost text-xl text-muted-foreground mb-8 max-w-md mx-auto">
            The page you're looking for doesn't exist. It might have been moved or deleted.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button 
            asChild
            size="lg" 
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-jost font-semibold"
          >
            <a href="/">
              <Home className="w-5 h-5 mr-2" />
              Back to Home
            </a>
          </Button>
          <Button 
            asChild
            size="lg" 
            variant="outline"
            className="font-jost font-semibold border-accent hover:bg-accent hover:text-accent-foreground"
          >
            <button onClick={() => window.history.back()}>
              <ArrowLeft className="w-5 h-5 mr-2" />
              Go Back
            </button>
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default NotFound;
