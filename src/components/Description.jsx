import { Sparkles, Music, Heart, Star } from 'lucide-react'

const Description = () => {
  const features = [
    {
      icon: <Music size={32} />,
      title: 'Traditional Music',
      description: 'Authentic Garba music and rhythms that brought everyone to their feet'
    },
    {
      icon: <Heart size={32} />,
      title: 'Cultural Heritage',
      description: 'Celebrating the rich traditions of Navratri with passion and joy'
    },
    {
      icon: <Sparkles size={32} />,
      title: 'Vibrant Atmosphere',
      description: 'Colorful attire, energetic performances, and unforgettable memories'
    },
    {
      icon: <Star size={32} />,
      title: 'Expert Guidance',
      description: 'Professional instructors teaching authentic Garba dance forms'
    }
  ]

  return (
    <section id="description" className="description">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About the Workshop</h2>
          <p className="section-subtitle">
            A celebration of tradition, dance, and community spirit
          </p>
        </div>

        <div className="description-content">
          <div className="description-text">
            <p className="description-paragraph">
              The Garba Workshop organized by COEP Impression Committee was a spectacular 
              celebration of Navratri traditions. Students came together to learn the 
              graceful movements of Garba, immersing themselves in the rich cultural 
              heritage of Gujarat.
            </p>
            <p className="description-paragraph">
              From beginners to experienced dancers, everyone found their rhythm in the 
              colorful whirl of traditional dance. The event was filled with energy, 
              laughter, and the joy of celebrating our cultural roots together.
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Description
