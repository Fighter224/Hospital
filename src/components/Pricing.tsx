import React from 'react';
import { motion } from 'framer-motion';

const packages = [
    {
        price: "RM388",
        title: "Basic Investigation",
        features: [
            "Male & Female Consultation",
            "Female Pelvic Ultrasound (3D & Doppler)",
            "Semen Analysis"
        ]
    },
    {
        price: "RM488",
        title: "Female Only",
        features: [
            "Female Only Consultation",
            "Female Pelvic Ultrasound (3D & Doppler)",
            "Blood Test & Anti-Mullerian Hormone"
        ]
    },
    {
        price: "RM620",
        title: "Comprehensive",
        recommended: true,
        features: [
            "Male & Female Consultation",
            "Female Pelvic Ultrasound",
            "Semen Analysis",
            "Full Blood Tests",
            "Thyroid Stimulating Hormone",
            "Anti-Mullerian Hormone"
        ]
    }
];

const mainPackages = [
    {
        title: "IUI Package",
        desc: "Intrauterine Insemination",
        features: [
            "Consultation & Scans",
            "Ovarian Stimulation",
            "IUI Procedure",
            "Theatre & Lab Fees"
        ]
    },
    {
        title: "IVF Package",
        desc: "In Vitro Fertilization",
        features: [
            "Consultation & Scans",
            "Egg Collection",
            "IVF/ICSI Procedure",
            "Fresh Embryo Transfer"
        ]
    },
    {
        title: "Egg Freezing",
        desc: "Fertility Preservation",
        features: [
            "Consultation & Scans",
            "Egg Collection",
            "Lab Charges",
            "1 Year Storage"
        ]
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

const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: { type: "spring", stiffness: 100 }
    }
};

const Pricing: React.FC = () => {
    return (
        <section id="packages" className="pricing-section">
            <div className="container">
                <div className="section-title">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Packages
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        Transparent pricing. No hidden fees.
                    </motion.p>
                </div>

                {/* Screening Packages */}
                <motion.div
                    className="pricing-grid mb-5"
                    variants={containerVariants as any}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                >
                    {packages.map((pkg, idx) => (
                        <motion.div
                            key={idx}
                            className={`pricing-card bold-card ${pkg.recommended ? 'recommended' : ''}`}
                            variants={cardVariants as any}
                            whileHover={{ y: -10 }}
                        >
                            {pkg.recommended && (
                                <motion.div
                                    className="badge"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.5, type: "spring" }}
                                >
                                    Best Value
                                </motion.div>
                            )}
                            <h3>{pkg.price}</h3>
                            <h4>{pkg.title}</h4>
                            <div className="divider" />
                            <ul>
                                {pkg.features.map((feat, i) => (
                                    <li key={i}>{feat}</li>
                                ))}
                            </ul>
                            <motion.button
                                className={`btn ${pkg.recommended ? 'btn-primary' : 'btn-outline'}`}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                style={{ width: '100%' }}
                            >
                                Select Plan
                            </motion.button>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Treatment Packages */}
                <div className="section-title">
                    <motion.h3
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        style={{ color: 'var(--black)', fontSize: '2.5rem', marginBottom: '1rem', fontWeight: 700 }}
                    >
                        Treatment Packages
                    </motion.h3>
                </div>
                <motion.div
                    className="pricing-grid"
                    variants={containerVariants as any}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                >
                    {mainPackages.map((pkg, idx) => (
                        <motion.div
                            key={idx}
                            className="pricing-card bold-card"
                            variants={cardVariants as any}
                            whileHover={{ y: -10 }}
                        >
                            <h4 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{pkg.title}</h4>
                            <p className="subtitle">{pkg.desc}</p>
                            <div className="divider" />
                            <ul>
                                {pkg.features.map((feat, i) => (
                                    <li key={i}>{feat}</li>
                                ))}
                            </ul>
                            <motion.button
                                className="btn btn-outline"
                                whileHover={{ scale: 1.05, borderColor: "var(--accent)", color: "var(--accent)" }}
                                whileTap={{ scale: 0.95 }}
                                style={{ width: '100%' }}
                            >
                                View Details
                            </motion.button>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
            <style>{`
        .pricing-section {
          padding: 6rem 0;
          background: #fff;
        }
        
        .mb-5 {
          margin-bottom: 5rem;
        }
        
        .pricing-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }
        
        .pricing-card {
          padding: 3rem 2rem;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }
        
        .pricing-card.recommended {
          border: 2px solid var(--accent);
          box-shadow: var(--shadow-lg);
        }
        
        .badge {
          position: absolute;
          top: -16px;
          background: var(--accent);
          color: white;
          padding: 0.5rem 1.5rem;
          border-radius: 99px;
          font-size: 0.9rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        
        .pricing-card h3 {
          font-size: 3rem;
          color: var(--black);
          margin-bottom: 0.25rem;
          font-weight: 800;
        }
        
        .pricing-card h4 {
          font-size: 1.25rem;
          margin-bottom: 0;
          color: var(--text-light);
          font-weight: 600;
        }
        
        .subtitle {
          color: var(--text-light);
          margin-bottom: 1rem;
        }
        
        .divider {
          width: 50px;
          height: 4px;
          background: #f1f5f9;
          margin: 2rem 0;
          border-radius: 99px;
        }
        
        .pricing-card.recommended .divider {
          background: var(--accent);
        }
        
        .pricing-card ul {
          list-style: none;
          margin-bottom: 2.5rem;
          flex-grow: 1;
        }
        
        .pricing-card li {
          margin-bottom: 1rem;
          color: var(--black);
          font-size: 1rem;
          font-weight: 500;
        }
        
        .btn-outline {
          background: transparent;
          border: 2px solid var(--black);
          color: var(--black);
        }
      `}</style>
        </section>
    );
};

export default Pricing;
