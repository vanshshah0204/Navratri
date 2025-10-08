import { Award, Users, Star } from 'lucide-react'

const Instructors = () => {
  const instructors = [
    {
      name: 'Priya Sharma',
      role: 'Lead Garba Instructor',
      experience: '15+ years',
      specialty: 'Traditional Garba & Dandiya',
      image: '👩‍🎨',
      achievements: ['National Award Winner', 'Trained 5000+ Students']
    },
    {
      name: 'Raj Patel',
      role: 'Dance Choreographer',
      experience: '12+ years',
      specialty: 'Folk Dance Forms',
      image: '👨‍🎨',
      achievements: ['Cultural Ambassador', 'International Performer']
    },
    {
      name: 'Meera Desai',
      role: 'Cultural Coordinator',
      experience: '10+ years',
      specialty: 'Garba Techniques',
      image: '👩‍🏫',
      achievements: ['Festival Organizer', 'Heritage Promoter']
    }
  ]

  return (
    <section id="instructors" className="instructors">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Expert Instructors</h2>
          <p className="section-subtitle">
            Learn from the best in traditional Garba dance
          </p>
        </div>

        <div className="instructors-grid">
          {instructors.map((instructor, index) => (
            <div key={index} className="instructor-card">
              <div className="instructor-image">{instructor.image}</div>
              <div className="instructor-info">
                <h3 className="instructor-name">{instructor.name}</h3>
                <p className="instructor-role">{instructor.role}</p>
                
                <div className="instructor-details">
                  <div className="instructor-detail">
                    <Award size={18} />
                    <span>{instructor.experience}</span>
                  </div>
                  <div className="instructor-detail">
                    <Star size={18} />
                    <span>{instructor.specialty}</span>
                  </div>
                </div>

                <div className="instructor-achievements">
                  {instructor.achievements.map((achievement, idx) => (
                    <span key={idx} className="achievement-badge">
                      {achievement}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Instructors
