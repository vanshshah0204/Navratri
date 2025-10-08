import { Heart, Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">
              <span className="footer-icon">🪔</span>
              Garba Workshop
            </h3>
            <p className="footer-description">
              Organized by COEP Impression Committee, celebrating the rich cultural 
              heritage of Navratri through traditional Garba dance.
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#hero">Home</a></li>
              <li><a href="#description">About</a></li>
              <li><a href="#instructors">Instructors</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#participants">Participants</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Contact Us</h4>
            <ul className="footer-contact">
              <li>
                <Mail size={18} />
                <span>impression@coep.ac.in</span>
              </li>
              <li>
                <Phone size={18} />
                <span>+91 98765 43210</span>
              </li>
              <li>
                <MapPin size={18} />
                <span>COEP Technological University, Pune</span>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Follow Us</h4>
            <div className="footer-social">
              <a href="#" className="social-link" aria-label="Instagram">
                <Instagram size={24} />
              </a>
              <a href="#" className="social-link" aria-label="Facebook">
                <Facebook size={24} />
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <Twitter size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            Made with <Heart size={16} className="heart-icon" /> by COEP Impression Committee
          </p>
          <p className="footer-copyright">
            © 2024 Garba Workshop. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
