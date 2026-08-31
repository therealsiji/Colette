import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import './styles.css'
import twoPeopleBikeGardenVideo from './assets/two-people-bike-garden-7s.mp4'
import threeKidsRunningGardenVideo from './assets/three-kids-running-garden-7s.mp4'
import editorialLeftImage from './assets/editorial-left.png'
import editorialRightImage from './assets/editorial-right.png'
import heroLeftImage from './assets/hero-left.png'
import heroLeftLensImage from './assets/hero-left-lens.png'
import heroRightImage from './assets/hero-right.png'
import mobileHeroPrimaryImage from './assets/mobile-image-0.png'
import mobileHeroPrimaryLensImage from './assets/mobile-image-0-lens.png'
import mobileHeroSecondaryImage from './assets/mobile-image-1.png'
import mobileEditorialLeftImage from './assets/mobile-image-2.png'
import mobileEditorialRightImage from './assets/mobile-image-3.png'

const details = ['His feelings', 'His joy', 'His love', 'her time']

const onboardingImages = [
  { image: heroLeftImage, alt: 'Editorial portrait' },
  { image: heroRightImage, alt: 'Friends in a garden' },
  { image: mobileHeroPrimaryImage, alt: 'Editorial fashion story' },
  { image: mobileHeroSecondaryImage, alt: 'Editorial landscape' },
  { image: editorialLeftImage, alt: 'Editorial print study' },
  { image: editorialRightImage, alt: 'Editorial colour study' },
  { image: heroLeftLensImage, alt: 'Editorial close-up' },
  { image: mobileHeroPrimaryLensImage, alt: 'Editorial detail' },
  { image: mobileEditorialLeftImage, alt: 'Editorial portrait study' },
  { image: mobileEditorialRightImage, alt: 'Editorial square study' },
]

const onboardingFrames = onboardingImages

const projects = [
  {
    image: twoPeopleBikeGardenVideo,
    videoLabel: 'Two people riding bicycles in a green garden',
    tags: ['BEST FRIENDS FOR LIFE', 'EVERLASTING JOY AND PEACE'],
    caption:
      "This gnarly bank to brick ledge in Shepherd's Bush slid but only after putting a massive dent in my backslide groove.",
  },
  {
    image: threeKidsRunningGardenVideo,
    videoLabel: 'Two boys and a girl running through a sunlit garden field',
    tags: ['LIFE TIME', 'BUNDLE OF JOY'],
    caption:
      "This gnarly bank to brick ledge in Shepherd's Bush slid but only after putting a massive dent in my backslide groove.",
  },
]

const mobileProjects = [
  {
    image: twoPeopleBikeGardenVideo,
    videoLabel: 'Two people riding bicycles in a green garden',
    title: 'This gnarly bank to brick ledge in Shepherd’s Bush slid but only after putting a massive dent in my backslide groove.',
    tags: ['Best friends for life', 'Everlasting joy and peace'],
  },
  {
    image: threeKidsRunningGardenVideo,
    videoLabel: 'Two boys and a girl running through a sunlit garden field',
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

function ClothText({ text }) {
  return (
    <span className="cloth-text" aria-hidden="true">
      {text.split('').map((character, index) => (
        <span className="cloth-letter" style={{ '--cloth-index': index }} key={`${character}-${index}`}>
          {character === ' ' ? '\u00A0' : character}
        </span>
      ))}
    </span>
  )
}

function ClothLink({ href, children, className = '' }) {
  return (
    <a className={className} href={href} aria-label={children}>
      <ClothText text={children} />
    </a>
  )
}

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
              line.split(/(\s+)/).map((token, tokenIndex) => {
                if (/^\s+$/.test(token)) {
                  characterIndex += token.length
                  return <React.Fragment key={`${lineIndex}-${tokenIndex}-space`}> </React.Fragment>
                }

                return (
                  <span className="typewriter-word" key={`${lineIndex}-${tokenIndex}-${token}`}>
                    {token.split('').map((character, index) => {
                      const currentIndex = characterIndex
                      characterIndex += 1
                      return (
                        <span
                          className="typewriter-char"
                          style={{ '--char-index': currentIndex }}
                          key={`${lineIndex}-${tokenIndex}-${index}-${character}`}
                        >
                          {character}
                        </span>
                      )
                    })}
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

function useScrollReveal() {
  const ref = useRef(null)
  const [isRevealed, setIsRevealed] = useState(false)

  useEffect(() => {
    const node = ref.current

    if (!node || isRevealed) {
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true)
          observer.disconnect()
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px 18% 0px' },
    )

    observer.observe(node)

    return () => observer.disconnect()
  }, [isRevealed])

  return [ref, isRevealed]
}

function LinkRail({ title, items = details, className = '' }) {
  return (
    <div className={`link-rail ${className}`}>
      <span aria-hidden="true" />
      {title ? (
        <>
          <a className="rail-title" href="#work" aria-label={title}>
            <ClothText text={title} />
          </a>
          <span aria-hidden="true" />
        </>
      ) : null}
      <div>
        {items.map((item) => (
          <a href="#work" key={item} aria-label={item}>
            <ClothText text={item} />
          </a>
        ))}
      </div>
    </div>
  )
}

function MobileRail({ title, items = details }) {
  return (
    <div className="mobile-rail">
      {title ? (
        <a className="mobile-rail-title" href="#mobile-work" aria-label={title}>
          <ClothText text={title} />
        </a>
      ) : null}
      <span aria-hidden="true" />
      <div>
        {items.map((item) => (
          <a href="#mobile-work" key={item} aria-label={item}>
            <ClothText text={item} />
          </a>
        ))}
      </div>
    </div>
  )
}

function MobileProject({ image, videoLabel = 'Editorial project video', title, tags }) {
  const isVideo = image.includes('.mp4')

  return (
    <article className={`mobile-project ${isVideo || image.endsWith('.gif') ? 'mobile-project-animated' : ''}`}>
      <div className="mobile-image-frame mobile-project-image">
        {isVideo ? (
          <video src={image} autoPlay muted loop playsInline preload="auto" aria-label={videoLabel} />
        ) : (
          <img src={image} alt="" />
        )}
      </div>
      <p className="mobile-project-title">{title}</p>
      <MobileRail items={tags} />
    </article>
  )
}

function ImageMagnifier({ image, lensImage = image, activeZone, className = '', lensClassName = '' }) {
  const [lens, setLens] = useState({
    active: false,
    x: 78,
    y: 42,
    bgX: '0px',
    bgY: '0px',
    bgWidth: '100%',
    bgHeight: '100%',
  })

  function updateLensPosition(event) {
    const rect = event.currentTarget.getBoundingClientRect()
    const imageElement = event.currentTarget.querySelector('img')
    const lensElement = event.currentTarget.querySelector('.magnifier-lens')
    const imageRect = imageElement.getBoundingClientRect()
    const lensRect = lensElement.getBoundingClientRect()
    const zoom = event.currentTarget.classList.contains('mobile-magnifier-frame') ? 1.9 : 1.82
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100
    const isInsideActiveZone =
      !activeZone ||
      (x >= activeZone.minX && x <= activeZone.maxX && y >= activeZone.minY && y <= activeZone.maxY)

    if (!isInsideActiveZone) {
      setLens((current) => ({ ...current, active: false }))
      return
    }

    const imageX = event.clientX - imageRect.left
    const imageY = event.clientY - imageRect.top
    const lensWidth = lensRect.width || 140
    const lensHeight = lensRect.height || lensWidth

    setLens({
      active: true,
      x: Math.min(100, Math.max(0, x)),
      y: Math.min(100, Math.max(0, y)),
      bgX: `${lensWidth / 2 - imageX * zoom}px`,
      bgY: `${lensHeight / 2 - imageY * zoom}px`,
      bgWidth: `${imageRect.width * zoom}px`,
      bgHeight: `${imageRect.height * zoom}px`,
    })
  }

  return (
    <div
      className={`magnifier-frame ${className}`}
      onPointerEnter={updateLensPosition}
      onPointerMove={updateLensPosition}
      onPointerLeave={() => setLens((current) => ({ ...current, active: false }))}
    >
      <img src={image} alt="" />
      <span
        className={`magnifier-lens ${lensClassName}`}
        aria-hidden="true"
        style={{
          '--lens-x': `${lens.x}%`,
          '--lens-y': `${lens.y}%`,
          '--lens-bg-x': lens.bgX,
          '--lens-bg-y': lens.bgY,
          '--lens-bg-width': lens.bgWidth,
          '--lens-bg-height': lens.bgHeight,
          '--lens-opacity': lens.active ? 1 : 0,
          '--lens-scale': lens.active ? 1 : 0.88,
          backgroundImage: `url(${lensImage})`,
        }}
      />
    </div>
  )
}

function ProjectCard({ image, videoLabel = 'Portfolio project video', tags, caption }) {
  const isVideo = image.includes('.mp4')
  const [captionRef, isCaptionRevealed] = useScrollReveal()

  return (
    <article className="project-card">
      {isVideo ? (
        <video src={image} autoPlay muted loop playsInline preload="auto" aria-label={videoLabel} />
      ) : (
        <img src={image} alt="" />
      )}
      <div className="project-meta">
        <div className="project-tags">
          <span aria-hidden="true" />
          <div>
            {tags.map((tag) => (
              <p key={tag} tabIndex={0} aria-label={tag}>
                <ClothText text={tag} />
              </p>
            ))}
          </div>
        </div>
        <div className="project-caption-shell" ref={captionRef}>
          {isCaptionRevealed ? (
            <TypewriterText className="project-caption" text={caption} />
          ) : (
            <p className="project-caption project-caption-pending" aria-label={caption}>
              {caption}
            </p>
          )}
        </div>
      </div>
    </article>
  )
}

function clamp(value, minimum, maximum) {
  return Math.min(maximum, Math.max(minimum, value))
}

function filmRingRadius(frameWidth, spacing, count, diameterScale) {
  const naturalRadius = ((frameWidth + spacing) * count) / (Math.PI * 2)
  return naturalRadius * (0.88 + clamp(diameterScale, 0, 100) / 500)
}

function filmRingTransform(progress, tilt, verticalOffset, fitScale = 1) {
  const degrees = (progress * 180) / Math.PI
  return `translate3d(0px, ${verticalOffset * fitScale}px, 0px) scale(${fitScale}) rotateX(${tilt}deg) rotateY(${degrees}deg)`
}

function CurvedFilmFrame({ frame, index, count, frameWidth, frameHeight, ringRadius, sliceCount }) {
  const sliceWidth = frameWidth / sliceCount
  const seamOverlap = Math.max(6, sliceWidth * 0.08)
  const cardCenterAngle = (index / count) * Math.PI * 2
  const cardAngularSpan = (frameWidth + Math.max(10, frameWidth * 0.03)) / ringRadius

  return Array.from({ length: sliceCount }, (_, sliceIndex) => {
    const sliceProgress = (sliceIndex + 0.5) / sliceCount - 0.5
    const sliceAngle = cardCenterAngle + sliceProgress * cardAngularSpan

    return (
      <div
        className="curved-film-slice"
        key={`${frame.alt}-${index}-${sliceIndex}`}
        style={{
          width: sliceWidth + seamOverlap,
          height: frameHeight,
          marginLeft: -(sliceWidth + seamOverlap) / 2,
          marginTop: -frameHeight / 2,
          transform: `rotateY(${(sliceAngle * 180) / Math.PI}deg) translateZ(${ringRadius}px)`,
        }}
      >
        <img
          src={frame.image}
          alt=""
          draggable={false}
          style={{ left: -sliceIndex * sliceWidth, width: frameWidth, height: frameHeight }}
        />
      </div>
    )
  })
}

function EditorialFilmLoader({ isExiting, progress }) {
  const shouldReduceMotion = useReducedMotion()
  const [viewportWidth, setViewportWidth] = useState(() => window.innerWidth)
  const rollProgress = useMotionValue(0)
  const lastFrameTime = useRef(null)
  const isDesktop = viewportWidth >= 1024
  const isTablet = viewportWidth >= 680
  const frameWidth = isDesktop ? 300 : isTablet ? 240 : 190
  const frameHeight = isDesktop ? 220 : isTablet ? 176 : 140
  const frameCount = isDesktop ? 10 : isTablet ? 8 : 6
  const sceneFrames = onboardingFrames.slice(0, frameCount)
  const ringRadius = filmRingRadius(frameWidth, 0, sceneFrames.length, 58)
  const ringTilt = isDesktop ? 8 : isTablet ? 7 : 6
  const projectionDistance = Math.max(1800, ringRadius * 7)
  const availableRingWidth = Math.max(1, viewportWidth - (isDesktop ? 112 : isTablet ? 72 : 40))
  const widestSlice = frameWidth / 16 + Math.max(6, (frameWidth / 16) * 0.08)
  const perspectiveScaleAtFront = projectionDistance / Math.max(1, projectionDistance - ringRadius)
  const projectedRingWidth = (ringRadius * 2 + widestSlice) * perspectiveScaleAtFront * 1.035
  const ringFitScale = clamp(availableRingWidth / projectedRingWidth, 0.12, 1)
  const ringTiltRadians = (ringTilt * Math.PI) / 180
  const filmHeight = frameHeight * Math.cos(ringTiltRadians) + ringRadius * 2 * Math.sin(ringTiltRadians)
  const scaledFilmHeight = filmHeight * ringFitScale
  const filmTransform = useTransform(rollProgress, (value) => filmRingTransform(value, ringTilt, ringRadius * 0.1, ringFitScale))

  useEffect(() => {
    const updateViewportWidth = () => setViewportWidth(window.innerWidth)
    window.addEventListener('resize', updateViewportWidth)
    return () => window.removeEventListener('resize', updateViewportWidth)
  }, [])

  useAnimationFrame((time) => {
    const previous = lastFrameTime.current
    lastFrameTime.current = time

    if (shouldReduceMotion || previous === null) {
      return
    }

    rollProgress.set(rollProgress.get() + ((time - previous) / 1000) * 0.78)
  })

  return (
    <div className={`loader-screen ${isExiting ? 'is-exiting' : ''}`} aria-label="Loading Collete editorial">
      <div className="loader-copy" aria-hidden="true">
        <span>Colette</span>
        <small>Art directed content for fashion and lifestyle brands</small>
      </div>

      <div
        className="film-loader-stage"
        aria-hidden="true"
        style={{ height: scaledFilmHeight, perspective: projectionDistance, perspectiveOrigin: '50% 44%' }}
      >
        <motion.div
          className="curved-film-wheel"
          style={{ height: filmHeight, marginTop: -filmHeight / 2, transform: shouldReduceMotion ? filmRingTransform(0, ringTilt, ringRadius * 0.1, ringFitScale) : filmTransform }}
        >
          {sceneFrames.map((frame, index) => (
            <CurvedFilmFrame
              key={`${frame.alt}-${index}`}
              frame={frame}
              index={index}
              count={sceneFrames.length}
              frameWidth={frameWidth}
              frameHeight={frameHeight}
              ringRadius={ringRadius}
              sliceCount={16}
            />
          ))}
        </motion.div>
      </div>

      <div className="loader-rule" style={{ '--loader-progress': `${progress}%` }} aria-hidden="true" />
      <div className="loader-percent" aria-hidden="true">{progress}%</div>
    </div>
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
        <ImageMagnifier
          image={mobileHeroPrimaryImage}
          lensImage={mobileHeroPrimaryLensImage}
          activeZone={{ minX: 68, maxX: 100, minY: 9, maxY: 96 }}
          className="mobile-image-frame mobile-magnifier-frame mobile-hero-primary"
          lensClassName="mobile-magnifier-lens"
        />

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
          <ClothLink href="#work">Work</ClothLink>, <ClothLink href="#services">Services</ClothLink>,{' '}
          <ClothLink href="#about">About</ClothLink>
        </nav>

        <ClothLink className="reach" href="mailto:hello@colleteeditorial.com">
          REACH OUT TO US
        </ClothLink>
      </header>

      <section id="work" className="hero-grid">
        <ImageMagnifier
          image={heroLeftImage}
          lensImage={heroLeftLensImage}
          activeZone={{ minX: 58, maxX: 91, minY: 4, maxY: 96 }}
          className="hero-left image-frame desktop-magnifier-frame"
          lensClassName="desktop-magnifier-lens"
        />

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
  const [showLoader, setShowLoader] = useState(true)
  const [loaderExiting, setLoaderExiting] = useState(false)
  const [loaderProgress, setLoaderProgress] = useState(0)
  const [animationRunKey, setAnimationRunKey] = useState(0)

  useEffect(() => {
    let animationFrame
    const startedAt = performance.now()
    const duration = 2600

    function updateProgress(now) {
      const elapsed = now - startedAt
      const nextProgress = Math.min(100, Math.round((elapsed / duration) * 100))
      setLoaderProgress(nextProgress)

      if (nextProgress < 100) {
        animationFrame = window.requestAnimationFrame(updateProgress)
      }
    }

    animationFrame = window.requestAnimationFrame(updateProgress)
    const exitTimer = window.setTimeout(() => setLoaderExiting(true), 2600)
    const removeTimer = window.setTimeout(() => {
      setShowLoader(false)
      setAnimationRunKey((currentKey) => currentKey + 1)
    }, 3300)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.clearTimeout(exitTimer)
      window.clearTimeout(removeTimer)
    }
  }, [])

  return (
    <main className="min-h-screen bg-white text-[#171717] antialiased">
      {showLoader ? <EditorialFilmLoader isExiting={loaderExiting} progress={loaderProgress} /> : null}
      <DesktopLayout key={`desktop-${animationRunKey}`} />
      <MobileLayout key={`mobile-${animationRunKey}`} />
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
