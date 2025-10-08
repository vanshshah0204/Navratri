import { useState } from 'react'
import { Camera, Heart, Share2 } from 'lucide-react'

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null)

  const photos = [
    {
      id: 1,
      title: 'Opening Ceremony',
      description: 'Traditional lamp lighting ceremony',
      emoji: '🪔',
      color: '#FF6B35'
    },
    {
      id: 2,
      title: 'Group Performance',
      description: 'Students performing synchronized Garba',
      emoji: '💃',
      color: '#F7931E'
    },
    {
      id: 3,
      title: 'Dandiya Raas',
      description: 'Energetic Dandiya stick dance',
      emoji: '🥢',
      color: '#C1272D'
    },
    {
      id: 4,
      title: 'Traditional Attire',
      description: 'Colorful chaniya cholis and kediyus',
      emoji: '👗',
      color: '#ED1C24'
    },
    {
      id: 5,
      title: 'Instructor Session',
      description: 'Learning authentic Garba steps',
      emoji: '🎭',
      color: '#662D91'
    },
    {
      id: 6,
      title: 'Grand Finale',
      description: 'Spectacular closing performance',
      emoji: '✨',
      color: '#FF6B35'
    },
    {
      id: 7,
      title: 'Team Spirit',
      description: 'COEP Impression Committee',
      emoji: '🤝',
      color: '#F7931E'
    },
    {
      id: 8,
      title: 'Cultural Celebration',
      description: 'Embracing our heritage',
      emoji: '🎉',
      color: '#C1272D'
    }
  ]

  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Workshop Gallery</h2>
          <p className="section-subtitle">
            Capturing the vibrant moments of our Garba celebration
          </p>
        </div>

        <div className="gallery-grid">
          {photos.map((photo) => (
            <div 
              key={photo.id} 
              className="gallery-item"
              style={{ '--item-color': photo.color }}
              onClick={() => setSelectedImage(photo)}
            >
              <div className="gallery-item-content">
                <div className="gallery-emoji">{photo.emoji}</div>
                <h3 className="gallery-title">{photo.title}</h3>
                <p className="gallery-description">{photo.description}</p>
              </div>
              <div className="gallery-overlay">
                <Camera size={32} />
              </div>
            </div>
          ))}
        </div>

        <div className="gallery-stats">
          <div className="gallery-stat">
            <Camera size={24} />
            <span>500+ Photos Captured</span>
          </div>
          <div className="gallery-stat">
            <Heart size={24} />
            <span>Unforgettable Memories</span>
          </div>
          <div className="gallery-stat">
            <Share2 size={24} />
            <span>Shared Across Campus</span>
          </div>
        </div>
      </div>

      {selectedImage && (
        <div className="gallery-modal" onClick={() => setSelectedImage(null)}>
          <div className="gallery-modal-content">
            <div className="gallery-modal-emoji">{selectedImage.emoji}</div>
            <h3>{selectedImage.title}</h3>
            <p>{selectedImage.description}</p>
          </div>
        </div>
      )}
    </section>
  )
}

export default Gallery
