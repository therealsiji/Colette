import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import editorialLeftImage from './assets/editorial-left.png'
import editorialRightImage from './assets/editorial-right.png'
import heroLeftImage from './assets/hero-left.png'
import heroRightImage from './assets/hero-right.png'
import mobileHeroPrimaryImage from './assets/mobile-image-0.png'
import mobileHeroSecondaryImage from './assets/mobile-image-1.png'
import mobileProjectLeftImage from './assets/mobile-image-2.png'
import mobileProjectRightImage from './assets/mobile-image-3.png'

const details = ['His feelings', 'His joy', 'His love', 'her time']

const projects = [
  {
    image: editorialLeftImage,
    tags: ['BEST FRIENDS FOR LIFE', 'EVERLASTING JOY AND PEACE'],
    caption:
      "This gnarly bank to brick ledge in Shepherd's Bush slid but only after putting a massive dent in my backslide groove.",
  },
  {
    image: editorialRightImage,
    tags: ['LIFE TIME', 'BUNDLE OF JOY'],
    caption:
      "This gnarly bank to brick ledge in Shepherd's Bush slid but only after putting a massive dent in my backslide groove.",
  },
]

const mobileProjects = [
  {
    image: mobileProjectLeftImage,
    title: 'This gnarly bank to brick ledge in Shepherd’s Bush slid but only after putting a massive dent in my backslide groove.',
    tags: ['Best friends for life', 'Everlasting joy and peace'],
  },
  {
    image: mobileProjectRightImage,
    title: 'This gnarly bank to brick ledge in Shepherd’s Bush slid but only after putting a massive dent in my backslide groove.',
    tags: ['Life time', 'Bundle of joy'],
  },
]

const heroCopyText =
  'Nostalgia is going to kill us. A classic love roamnce along the riverbanks covered in graffiti.\n\nThis one was not slippery, it’s a must do event of love mixed with small juju'

const desktopHeroCopyText =
  'Nostalgia is going to kill us.\nA classic love roamnce along the\nriverbanks covered in graffiti.\n\nThis one was not slippery, it’s a\nmust do event of love mixed with\nsmall juju'

const introText =
  'We are specialised in art directed content production for high end fashion and lifestyle brands. Working from beautiful Paris.'

function BlurWriteText({ className = '', text }) {
  return (
    <p className={`blur-write-text ${className}`} aria-label={text}>
      <span aria-hidden="true">
        {text.split(' ').map((word, index) => (
          <span className="blur-write-word" style={{ '--word-index': index }} key={`${word}-${index}`}>
            {word}
          </span>
        ))}
      </span>
    </p>
  )
}

function TypewriterText({ className = '', text }) {
  let characterIndex = 0
  const lines = text.split('\n')

  return (
    <p className={`typewriter-text ${className}`} aria-label={text.replace(/\n+/g, ' ')}>
      <span aria-hidden="true">
        {lines.map((line, lineIndex) => (
          <React.Fragment key={`${line}-${lineIndex}`}>
            {line ? (
              line.split('').map((character, index) => {
                const currentIndex = characterIndex
                characterIndex += 1
                return (
                  <span
                    className="typewriter-char"
                    style={{ '--char-index': currentIndex }}
                    key={`${lineIndex}-${index}-${character}`}
                  >
                    {character === ' ' ? '\u00A0' : character}
                  </span>
                )
              })
            ) : (
              <span className="typewriter-gap" />
            )}
            {lineIndex < lines.length - 1 ? <br /> : null}
          </React.Fragment>
        ))}
        <span className="typewriter-caret" />
      </span>
    </p>
  )
}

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

function MobileRail({ title, items = details }) {
  return (
    <div className="mobile-rail">
      {title ? <p>{title}</p> : null}
      <span aria-hidden="true" />
      <div>
        {items.map((item) => (
          <a href="#mobile-work" key={item}>
            {item}
          </a>
        ))}
      </div>
    </div>
  )
}

function MobileProject({ image, title, tags }) {
  return (
    <article className={`mobile-project ${image.endsWith('.gif') ? 'mobile-project-animated' : ''}`}>
      <div className="mobile-image-frame mobile-project-image">
        <img src={image} alt="" />
      </div>
      <p className="mobile-project-title">{title}</p>
      <MobileRail items={tags} />
    </article>
  )
}

function ProjectCard({ image, tags, caption }) {
  return (
    <article className="project-card">
      <img src={image} alt="" />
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

function MobileLayout() {
  return (
    <section className="mobile-layout md:hidden" aria-label="Collete editorial mobile portfolio">
      <header className="mobile-header">
        <span className="mobile-rule" aria-hidden="true" />
        <a className="mobile-logo" href="/" aria-label="Collete editorial home">
          <span>Colette</span>
          <sup>®</sup>
        </a>
        <button className="mobile-open" type="button" aria-label="Open navigation">
          OPEN
        </button>
      </header>

      <section id="mobile-work" className="mobile-story">
        <div className="mobile-image-frame mobile-hero-primary">
          <img src={mobileHeroPrimaryImage} alt="" />
        </div>

        <TypewriterText className="mobile-copy mobile-hero-copy" text={desktopHeroCopyText} />

        <MobileRail title="Her Gaze" />

        <div className="mobile-image-frame mobile-hero-secondary">
          <img src={mobileHeroSecondaryImage} alt="" />
        </div>

        <p className="mobile-copy mobile-body-copy">
          Coming from the Swiss Alps into Italy, we spent time in Florence before heading south to
          Naples. It was a bit of shock to the system. Where the Nordics were cold, Italy was hot;
          Where the Nordics were modern, Italy was ancient.
        </p>
      </section>

      <section className="mobile-projects" aria-label="Selected editorial stories">
        {mobileProjects.map((project) => (
          <MobileProject key={project.image} {...project} />
        ))}
      </section>
    </section>
  )
}

function DesktopLayout() {
  return (
    <section className="page-shell hidden md:block" aria-label="Collete editorial portfolio">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Collete editorial home">
          <span>Colette</span>
          <sup>®</sup>
        </a>

        <BlurWriteText className="intro" text={introText} />

        <nav aria-label="Primary navigation">
          <a href="#work">Work</a>, <a href="#services">Services</a>, <a href="#about">About</a>
        </nav>

        <a className="reach" href="mailto:hello@colleteeditorial.com">
          REACH OUT TO US
        </a>
      </header>

      <section id="work" className="hero-grid">
        <div className="hero-left image-frame">
          <img src={heroLeftImage} alt="" />
        </div>

        <TypewriterText className="hero-copy" text={desktopHeroCopyText} />

        <div className="hero-right image-frame">
          <img src={heroRightImage} alt="" />
          <div className="conversation-overlay" aria-hidden="true">
            <span className="conversation-bubble conversation-bubble-one">I remember this hill</span>
            <span className="conversation-bubble conversation-bubble-two">Paris light, but louder</span>
            <span className="conversation-bubble conversation-bubble-three">Stay here a little</span>
            <span className="conversation-pulse conversation-pulse-one" />
            <span className="conversation-pulse conversation-pulse-two" />
            <span className="conversation-pulse conversation-pulse-three" />
          </div>
        </div>

        <LinkRail title="Her Gaze" className="hero-rail" />

        <p className="body-copy">
          Coming from the Swiss Alps into Italy, we spent time in Florence before heading south to
          Naples. It was a bit of shock to the system. Where the Nordics were cold, Italy was hot;
          Where the Nordics were modern, Italy was ancient.
        </p>

        <LinkRail className="lower-rail" />
      </section>

      <section className="project-grid" aria-label="Selected editorial stories">
        {projects.map((project) => (
          <ProjectCard key={project.image} {...project} />
        ))}
      </section>
    </section>
  )
}

function App() {
  return (
    <main className="min-h-screen bg-white text-[#171717] antialiased">
      <DesktopLayout />
      <MobileLayout />
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
