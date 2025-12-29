import React from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  return (
    <motion.header
      className="header"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container header-content">
        <div className="logo">KHJ Fertility</div>
        <nav>
          {['Services', 'Packages', 'Consultant'].map((item) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase().replace('consultant', 'doctor')}`}
              whileHover={{ color: "var(--primary)" }}
              whileTap={{ scale: 0.95 }}
            >
              {item}
            </motion.a>
          ))}
          <motion.a
            href="#contact"
            className="btn btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Book Appointment
          </motion.a>
        </nav>
      </div>
      <style>{`
        .header {
          padding: 1.25rem 0;
          position: sticky;
          top: 0;
          z-index: 100;
          background: #ffffff;
          border-bottom: 2px solid #f1f5f9;
        }
        .header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--black);
          letter-spacing: -0.03em;
        }
        nav {
          display: flex;
          gap: 2.5rem;
          align-items: center;
        }
        nav a:not(.btn) {
          color: var(--black);
          font-weight: 600;
          transition: color 0.2s;
          font-size: 1rem;
        }
        
        @media (max-width: 768px) {
          nav {
            display: none;
          }
        }
      `}</style>
    </motion.header>
  );
};

export default Header;
