import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div>
            <h3>KHJ Fertility Centre</h3>
            <p className="subtitle">Kensington Hospital Johor</p>
          </div>
          <div>
            <h4>Contact</h4>
            <p className="contact-info">
              <span>Phone:</span> +607-2133 999
            </p>
            <p className="contact-info">
              <span>Mobile:</span> +6016-953 5113
            </p>
          </div>
          <div>
            <h4>Location</h4>
            <p>Johor Bahru, Malaysia</p>
          </div>
        </div>
        <div className="copyright">
          &copy; {new Date().getFullYear()} Kensington Hospital. All rights reserved.
        </div>
      </div>
      <style>{`
        .footer {
          background: var(--black);
          color: white;
          padding: 5rem 0 2rem;
        }
        .footer-content {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 4rem;
          margin-bottom: 4rem;
        }
        .footer h3 {
          margin-bottom: 0.5rem;
          color: white;
          font-size: 1.5rem;
        }
        .footer .subtitle {
          color: #94a3b8;
          font-weight: 500;
        }
        .footer h4 {
          margin-bottom: 1.5rem;
          color: var(--primary); /* Green accent for headings */
          font-size: 1.125rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .footer p {
          margin-bottom: 0.75rem;
          color: #cbd5e1;
        }
        .contact-info span {
          color: #94a3b8;
          margin-right: 0.5rem;
        }
        .copyright {
          text-align: center;
          color: #64748b;
          border-top: 1px solid #1e293b;
          padding-top: 2rem;
          font-size: 0.875rem;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
