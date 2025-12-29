import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section className="hero">
      <div className="container hero-content">
        <motion.div
          className="hero-text-container"
          variants={containerVariants as any}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="badge-pill" variants={itemVariants as any}>
            ✨ Making Parenthood Possible
          </motion.div>
          <motion.h1 variants={itemVariants as any}>
            New Life <span className="highlight">Begins Here</span>
          </motion.h1>
          <motion.p variants={itemVariants as any}>
            We combine advanced fertility technology with compassionate care to help you build your future family today.
          </motion.p>
          <motion.div className="hero-buttons" variants={itemVariants as any}>
            <motion.a
              href="#contact"
              className="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Your Journey
            </motion.a>
            <motion.a
              href="#services"
              className="btn btn-outline"
              whileHover={{ scale: 1.05, backgroundColor: "var(--primary)", color: "white" }}
              whileTap={{ scale: 0.95 }}
            >
              Our Services
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        .hero {
          position: relative;
          height: 85vh;
          min-height: 650px;
          display: flex;
          align-items: center;
          /* Keeping the image but adjusting overlay for White/Black/Green vibe */
          background-image: url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2000&auto=format&fit=crop'); 
          background-size: cover;
          background-position: center;
        }
        
        .hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(to right, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.7) 60%, rgba(255, 255, 255, 0.1) 100%);
          z-index: 1;
        }
        
        .hero-content {
          position: relative;
          z-index: 10;
          width: 100%;
        }

        .hero-text-container {
          max-width: 600px;
        }

        .badge-pill {
          display: inline-block;
          padding: 0.5rem 1rem;
          background: var(--primary-light);
          color: var(--primary-dark);
          border-radius: 99px;
          font-weight: 700;
          font-size: 0.875rem;
          margin-bottom: 2rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        
        .hero h1 {
          font-size: 4rem;
          font-weight: 800;
          margin-bottom: 1.5rem;
          color: var(--black);
          line-height: 1;
          letter-spacing: -0.04em;
        }

        .highlight {
          color: var(--primary);
          position: relative;
          z-index: 1;
        }
        
        .highlight::after {
          content: '';
          position: absolute;
          bottom: 10px;
          left: 0;
          width: 100%;
          height: 12px;
          background: var(--primary-light);
          z-index: -1;
          opacity: 0.6;
        }
        
        .hero p {
          font-size: 1.25rem;
          color: #334155;
          margin-bottom: 2.5rem;
          font-weight: 500;
        }
        
        .hero-buttons {
          display: flex;
          gap: 1rem;
        }

        .btn-outline {
          background: white;
          border: 2px solid var(--primary);
          color: var(--primary);
          font-weight: 700;
        }
        
        @media (max-width: 768px) {
          .hero h1 {
            font-size: 2.75rem;
          }
           .hero::before {
             background: rgba(255, 255, 255, 0.9);
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
