import React from 'react';
import { motion } from 'framer-motion';

const Doctor: React.FC = () => {
  return (
    <section id="doctor" className="doctor-section">
      <div className="container">
        <div className="doctor-card bold-card">
          <motion.div
            className="doctor-info"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="tag">Lead Specialist</div>
            <h2>Dr. Hoo Wee Liak (William)</h2>
            <p className="role">Consultant Obstetrician and Gynaecologist</p>
            <p className="description">
              Expert fertility care with a personal touch. Dr. Hoo uses the latest medical advancements to support your parenthood journey.
            </p>
            <div className="actions">
              <motion.a
                href="https://scholar.google.co.uk/citations?user=4Q37mmUAAAAJ&hl=en"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
              >
                View Scientific Publications
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            className="contact-box"
            id="contact"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3>Ready to Begin?</h3>
            <p>Book your consultation today.</p>
            <div className="contact-links">
              <motion.a
                href="tel:+6072133999"
                className="contact-item"
                whileHover={{ x: 5, borderColor: "var(--accent)" }}
              >
                <div className="icon">📞</div>
                <span>+607-2133 999</span>
              </motion.a>
              <motion.a
                href="tel:+6072133899"
                className="contact-item"
                whileHover={{ x: 5, borderColor: "var(--accent)" }}
              >
                <div className="icon">📞</div>
                <span>+607-2133 899</span>
              </motion.a>
              <motion.a
                href="https://wa.me/60169535113"
                target="_blank"
                rel="noreferrer"
                className="contact-item whatsapp"
                whileHover={{ x: 5, borderColor: "#22c55e" }}
              >
                <div className="icon">💬</div>
                <span>WhatsApp Dr. Hoo</span>
              </motion.a>
            </div>
            <motion.a
              href="https://www.kgsc.com.my/cont/make-appointment"
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary full-width"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              Book Appointment Now
            </motion.a>
          </motion.div>
        </div>
      </div>
      <style>{`
        .doctor-section {
          padding: 6rem 0;
          background: var(--surface);
        }
        
        .doctor-card {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 0;
          padding: 0;
          border-left: 0; /* Reset global bold-card left border if desired, or keep for consistency */
          border-top: 4px solid var(--primary);
          overflow: hidden;
        }
        
        @media (max-width: 900px) {
          .doctor-card {
            grid-template-columns: 1fr;
          }
        }
        
        .doctor-info {
          padding: 4rem;
          background: white;
        }
        
        .tag {
          display: inline-block;
          padding: 0.5rem 1rem;
          background: var(--black);
          color: white;
          border-radius: var(--radius);
          font-size: 0.875rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
          text-transform: uppercase;
        }
        
        .doctor-info h2 {
          color: var(--black);
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
        }
        
        .role {
          font-size: 1.25rem;
          color: var(--primary);
          margin-bottom: 1.5rem;
          font-weight: 600;
        }
        
        .description {
          line-height: 1.7;
          color: var(--text-light);
          margin-bottom: 2.5rem;
          font-size: 1.1rem;
        }
        
        .contact-box {
          background: #f8fafc;
          padding: 4rem;
          border-left: 1px solid #e2e8f0;
        }
        
        .contact-box h3 {
          font-size: 2rem;
          color: var(--black);
          margin-bottom: 0.5rem;
        }
        
        .contact-links {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin: 2rem 0;
        }
        
        .contact-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          font-size: 1.125rem;
          padding: 1.25rem;
          background: white;
          border: 2px solid #e2e8f0;
          border-radius: var(--radius);
          color: var(--black);
          font-weight: 600;
          transition: all 0.2s ease;
        }

        .contact-item .icon {
          font-size: 1.5rem;
        }
        
        .whatsapp {
          color: #15803d;
        }
        
        .full-width {
          width: 100%;
          text-align: center;
          padding: 1.25rem;
          font-size: 1.1rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
      `}</style>
    </section>
  );
};

export default Doctor;
