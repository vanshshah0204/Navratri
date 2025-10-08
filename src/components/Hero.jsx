import { Calendar, MapPin, Users } from 'lucide-react'

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-overlay"></div>
      
      <div className="hero-content">
        <div className="hero-badge">Post Event Celebration</div>
        
        <h1 className="hero-title">
          <span className="hero-title-main">Garba Workshop</span>
          <span className="hero-title-sub">A Night of Tradition & Joy</span>
        </h1>
        
        <p className="hero-description">
          Experience the vibrant celebration of Navratri through traditional Garba dance,
          organized by COEP Impression Committee
        </p>

        <div className="hero-stats">
          <div className="hero-stat">
            <Calendar className="hero-stat-icon" />
            <div>
              <p className="hero-stat-label">Event Date</p>
              <p className="hero-stat-value">October 2024</p>
            </div>
          </div>
          
          <div className="hero-stat">
            <MapPin className="hero-stat-icon" />
            <div>
              <p className="hero-stat-label">Venue</p>
              <p className="hero-stat-value">COEP Campus</p>
            </div>
          </div>
          
          <div className="hero-stat">
            <Users className="hero-stat-icon" />
            <div>
              <p className="hero-stat-label">Participants</p>
              <p className="hero-stat-value">150+ Students</p>
            </div>
          </div>
        </div>

        <div className="hero-cta">
          <a href="#gallery" className="btn btn-primary">View Gallery</a>
          <a href="#description" className="btn btn-secondary">Learn More</a>
        </div>
      </div>

      {/* Animated decorative elements */}
      <div className="floating-diya diya-1">🪔</div>
      <div className="floating-diya diya-2">🪔</div>
      <div className="floating-diya diya-3">🪔</div>
    </section>
  )
}

export default Hero
