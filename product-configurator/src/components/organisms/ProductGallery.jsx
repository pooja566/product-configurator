import { useState } from 'react'
import chairFront from '../../assets/chair-front.png'
import chairBack from '../../assets/chair-back.png'
import chairRight from '../../assets/chair-right.png'
import chairLeft from '../../assets/chair-left.png'
import chairTop from '../../assets/chair-top.png'
import chair45Left from '../../assets/chair-45-left.png'
import { Card } from '../atoms/Card'
import { useConfigurator } from '../../context/ConfiguratorContext'

const views = [
  { id: 'front', label: 'Front', src: chairFront },
  { id: 'back', label: 'Back', src: chairBack },
  { id: 'left', label: 'Left', src: chairLeft },
  { id: 'right', label: 'Right', src: chairRight },
  { id: '45-left', label: '45-Left', src: chair45Left },
  { id: 'top', label: 'Top', src: chairTop },
]

export function ProductGallery({ alt }) {
  const [activeId, setActiveId] = useState(views[0].id)
  const active = views.find((v) => v.id === activeId) ?? views[0]
  const { selectedOptions } = useConfigurator()

  return (
    <Card className="panel gallery">
      <div className="gallery__imageWrap">
        <img className="gallery__image" src={active.src} alt={alt} />
      </div>

      <div className="gallery__footer">
        <div className="gallery__label">View</div>
        <div className="gallery__thumbs">
          {views.map((v) => (
            <button
              key={v.id}
              type="button"
              className={`thumb ${v.id === activeId ? 'thumb--active' : ''}`.trim()}
              onClick={() => setActiveId(v.id)}
              aria-label={`View: ${v.label}`}
            >
              <img className="thumb__img" src={v.src} alt="" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </Card>
  )
}

