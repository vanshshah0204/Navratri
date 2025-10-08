import { Users, Award, TrendingUp, Heart } from 'lucide-react'

const Participants = () => {
  const stats = [
    {
      icon: <Users size={48} />,
      number: '150+',
      label: 'Total Participants',
      color: '#FF6B35'
    },
    {
      icon: <Award size={48} />,
      number: '3',
      label: 'Expert Instructors',
      color: '#F7931E'
    },
    {
      icon: <TrendingUp size={48} />,
      number: '6',
      label: 'Hours of Dance',
      color: '#C1272D'
    },
    {
      icon: <Heart size={48} />,
      number: '100%',
      label: 'Satisfaction Rate',
      color: '#662D91'
    }
  ]

  const testimonials = [
    {
      name: 'Ananya Kulkarni',
      branch: 'Computer Engineering',
      year: 'Third Year',
      quote: 'An amazing experience! I learned so much about Garba and made wonderful memories.',
      avatar: '👩‍🎓'
    },
    {
      name: 'Rohan Mehta',
      branch: 'Mechanical Engineering',
      year: 'Second Year',
      quote: 'The instructors were fantastic, and the energy was incredible. Best workshop ever!',
      avatar: '👨‍🎓'
    },
    {
      name: 'Priya Joshi',
      branch: 'Electronics Engineering',
      year: 'Final Year',
      quote: 'A perfect blend of tradition and fun. COEP Impression did an outstanding job!',
      avatar: '👩‍💼'
    }
  ]

  return (
    <section id="participants" className="participants">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Participants & Impact</h2>
          <p className="section-subtitle">
            Together we celebrated tradition and created lasting memories
          </p>
        </div>

        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card" style={{ '--stat-color': stat.color }}>
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="testimonials-section">
          <h3 className="testimonials-title">What Participants Say</h3>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-avatar">{testimonial.avatar}</div>
                <p className="testimonial-quote">"{testimonial.quote}"</p>
                <div className="testimonial-author">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.branch}</p>
                  <p className="testimonial-year">{testimonial.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="participants-cta">
          <h3>Want to join our next event?</h3>
          <p>Stay connected with COEP Impression Committee for upcoming cultural events</p>
          <button className="btn btn-primary">Follow Us</button>
        </div>
      </div>
    </section>
  )
}

export default Participants
