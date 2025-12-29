import React from 'react';
import { motion } from 'framer-motion';

const investigations = [
    "Ovarian Reserve Test", "Semen Analysis", "Tubal Patency Testing",
    "Implantation Failure", "Recurrent Miscarriages", "Ultrasound (3D & Doppler)",
    "Endometrial Receptivity Analysis (ERA)", "Endometrial Microbiome Metagenomic Analysis (EMMA)",
    "Analysis of Infectious Chronic Endometritis (ALICE)", "EndomeTRIO"
];

const treatments = [
    "Ovulation Induction", "Intrauterine Insemination (IUI)", "In Vitro Fertilization (IVF)",
    "Intracytoplasmic Sperm Injection (ICSI)", "Physiological Intracytoplasmic Sperm Injection (PICSI)",
    "Preimplantation Genetic Testing (PGT)", "Time-Lapse Imaging", "Blastocyst Transfer",
    "Fertility Preservation", "Advanced Laparoscopic Surgery", "Surgical Sperm Retrieval"
];

const listVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 }
};

const Services: React.FC = () => {
    return (
        <section id="services" className="services-section">
            <div className="container">
                <div className="section-title">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        Our Services
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                    >
                        Expert diagnostic and treatment solutions tailored to your unique journey.
                    </motion.p>
                </div>

                <div className="services-grid">
                    <motion.div
                        className="service-category bold-card"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="card-header">
                            <h3>Investigations</h3>
                        </div>
                        <p className="category-desc">Precision diagnostics to understand your fertility profile.</p>
                        <motion.ul
                            variants={listVariants as any}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            {investigations.map((item, idx) => (
                                <motion.li key={idx} variants={itemVariants as any} whileHover={{ x: 5, color: "var(--primary)" }}>
                                    {item}
                                </motion.li>
                            ))}
                        </motion.ul>
                    </motion.div>

                    <motion.div
                        className="service-category bold-card"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="card-header">
                            <h3>Treatments</h3>
                        </div>
                        <p className="category-desc">Advanced interventions designed to maximize success rates.</p>
                        <motion.ul
                            variants={listVariants as any}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            {treatments.map((item, idx) => (
                                <motion.li key={idx} variants={itemVariants as any} whileHover={{ x: 5, color: "var(--primary)" }}>
                                    {item}
                                </motion.li>
                            ))}
                        </motion.ul>
                    </motion.div>
                </div>
            </div>
            <style>{`
        .services-section {
          padding: 6rem 0;
          background-color: var(--surface);
        }
        
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 3rem;
        }
        
        .card-header {
          margin-bottom: 1rem;
          border-bottom: 2px solid #f1f5f9;
          padding-bottom: 1rem;
        }
        
        .service-category h3 {
          font-size: 1.75rem;
          color: var(--black);
          margin: 0;
          font-weight: 800;
        }

        .category-desc {
          color: var(--text-light);
          margin-bottom: 2rem;
          font-size: 1rem;
        }
        
        .service-category ul {
          list-style: none;
          display: grid;
          gap: 1rem;
        }
        
        .service-category li {
          display: flex;
          align-items: center;
          cursor: default;
          color: var(--black);
          font-weight: 500;
          transition: color 0.1s;
        }
        
        .service-category li::before {
          content: '✔'; /* Green checkmark */
          color: var(--primary);
          margin-right: 0.75rem;
          font-size: 0.875rem;
          background: var(--primary-light);
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
        }
      `}</style>
        </section>
    );
};

export default Services;
