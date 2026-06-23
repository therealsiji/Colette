import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const details = ['His feelings', 'His joy', 'His love', 'her time']

const projects = [
  {
    image: '/src/assets/editorial-left.png',
    tags: ['BEST FRIENDS FOR LIFE', 'EVERLASTING JOY AND PEACE'],
    caption:
      "This gnarly bank to brick ledge in Shepherd's Bush slid but only after putting a massive dent in my backslide groove.",
  },
  {
    image: '/src/assets/editorial-right.png',
    tags: ['LIFE TIME', 'BUNDLE OF JOY'],
    caption:
      "This gnarly bank to brick ledge in Shepherd's Bush slid but only after putting a massive dent in my backslide groove.",
  },
]

function LinkRail({ title, items = details, className = '' }) {
  return (
    <div className={`link-rail ${className}`}>
      <span aria-hidden="true" />
      {title ? (
        <>
          <p>{title}</p>
          <span aria-hidden="true" />
        </>
      ) : null}
      <div>
        {items.map((item) => (
          <a href="#work" key={item}>
            {item}
          </a>
        ))}
      </div>
    </div>
  )
}

function ProjectCard({ image, tags, caption }) {
  return (
    <article className="project-card">
      <img src={image} alt="" loading="lazy" />
      <div className="project-meta">
        <div className="project-tags">
          <span aria-hidden="true" />
          <div>
            {tags.map((tag) => (
              <p key={tag}>{tag}</p>
            ))}
          </div>
        </div>
        <p>{caption}</p>
      </div>
    </article>
  )
}

function App() {
  return (
    <main className="min-h-screen bg-white text-[#171717] antialiased">
      <section className="exact-artboard hidden md:block" aria-label="Collete editorial portfolio">
        <img
          src="/collete-editorial-desktop.svg"
          alt="Collete editorial desktop artboard"
          width="1440"
          height="1766"
        />
      </section>

      <section className="mobile-artboard md:hidden" aria-label="Collete editorial mobile portfolio">
        <img
          src="/collete-editorial-mobile.svg"
          alt="Collete editorial mobile artboard"
          tabIndex="0"
          width="430"
          height="3013"
        />
      </section>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
