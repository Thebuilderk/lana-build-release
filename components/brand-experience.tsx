'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowRight, ArrowUpRight, Atom, Orbit } from 'lucide-react'

type Product = {
  title: string
  data: {
    description: string
    brand: string
    category: string
    image: string
    gallery?: string[]
    purchaseUs?: string
    purchaseUk?: string
    website?: string
  }
}

type BrandExperienceProps = {
  products: Product[]
  focus?: 'all' | 'joshua'
}

const socialLinks = [
  { name: 'Instagram', href: 'https://www.instagram.com/joshua.builds123?dmpr=ZnZnaGhvbnRpczNt' },
  { name: 'X', href: 'https://x.com/KevinSm38441161' },
  { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61598156274214' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@user9987376259715?_r=1&_t=ZN-9CVHcZPC7PS' },
]

const groupInfo = {
  'Joshua Builds': {
    eyebrow: 'Stories for curious minds',
    title: 'Small ideas.\nBig discoveries.',
    description: 'A family of thoughtful books that turn imagination, making and science into adventures to share.',
    color: 'cyan',
  },
  'Solve It': {
    eyebrow: 'Learning, made tangible',
    title: 'Practice with\na purpose.',
    description: 'Friendly, structured learning resources that help children build confidence one check at a time.',
    color: 'amber',
  },
  Stemfun: {
    eyebrow: 'Science for everyday spaces',
    title: 'Make your world\na little smarter.',
    description: 'Bright, hands-on science products that bring physics, biology and chemistry into the room.',
    color: 'violet',
  },
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const images = product.data.gallery?.length ? product.data.gallery : [product.data.image]
  const buyLinks = [
    product.data.purchaseUs && { label: 'Amazon US', href: product.data.purchaseUs },
    product.data.purchaseUk && { label: 'Amazon UK', href: product.data.purchaseUk },
    product.data.website && { label: product.data.brand === 'Solve It' ? 'Follow Solve It' : 'Visit Stemfun', href: product.data.website },
  ].filter(Boolean) as { label: string; href: string }[]

  return (
    <article className="product-card" style={{ ['--card-index' as string]: index }}>
      <div className="product-visual" style={{ ['--gallery-count' as string]: images.length }}>
        <div className="product-image-grid">
          {images.map((image, imageIndex) => (
            <div className="product-image-frame" key={image}>
              <Image src={image} alt={`${product.title} — ${imageIndex + 1} of ${images.length}`} fill sizes="(max-width: 700px) 29vw, 230px" className="product-image" />
            </div>
          ))}
        </div>
        <span className="product-count">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="product-copy">
        <span className="product-category">{product.data.category}</span>
        <h3>{product.title}</h3>
        <p>{product.data.description}</p>
        <div className="product-links">
          {buyLinks.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
              {link.label}<ArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </article>
  )
}

function BrandSection({ brand, products, index }: { brand: keyof typeof groupInfo; products: Product[]; index: number }) {
  const info = groupInfo[brand]
  const slug = brand === 'Joshua Builds' ? 'joshua' : brand === 'Solve It' ? 'solve-it' : 'stemfun'
  return (
    <section className={`brand-section brand-${info.color}`} id={slug}>
      <div className="brand-intro">
        <span className="eyebrow"><span className="eyebrow-dot" /> {info.eyebrow}</span>
        <h2>{info.title.split('\n').map((line) => <span key={line}>{line}</span>)}</h2>
        <p>{info.description}</p>
        {brand === 'Joshua Builds' && <Link href="/joshua" className="text-link">Explore Joshua Builds <ArrowRight aria-hidden="true" /></Link>}
        {brand === 'Solve It' && (
          <div className="social-mini">
            <a href="https://www.instagram.com/solveit.123?fqnt=MWthNHF1MDViNmJkMA==" target="_blank" rel="noreferrer">Instagram <ArrowUpRight aria-hidden="true" /></a>
            <a href="https://www.facebook.com/profile.php?id=61597809159290i7" target="_blank" rel="noreferrer">Facebook <ArrowUpRight aria-hidden="true" /></a>
          </div>
        )}
        {brand === 'Stemfun' && <a className="text-link" href="https://stemfun.xyz/" target="_blank" rel="noreferrer">Visit Stemfun <ArrowRight aria-hidden="true" /></a>}
      </div>
      <div className="product-grid">
        {products.map((product, productIndex) => <ProductCard key={product.title} product={product} index={productIndex} />)}
      </div>
      <div className="section-coordinate" aria-hidden="true">FIELD {String(index + 1).padStart(2, '0')} / 03</div>
    </section>
  )
}

export default function BrandExperience({ products, focus = 'all' }: BrandExperienceProps) {
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('.brand-section')
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          currentObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [focus])

  const brands = focus === 'joshua' ? ['Joshua Builds'] as const : ['Joshua Builds', 'Solve It', 'Stemfun'] as const
  const visibleProducts = (brand: string) => products.filter((product) => product.data.brand === brand)

  return (
    <main className={`site-shell ${focus === 'joshua' ? 'joshua-shell' : ''}`}>
      <header className="topbar">
        <a className="wordmark" href={focus === 'joshua' ? '/joshua' : '#top'} aria-label="Lana Build Group home">
          <span className="wordmark-icon"><Atom aria-hidden="true" /></span>
          <span>{focus === 'joshua' ? 'JOSHUA BUILDS' : 'LANA BUILD GROUP'}</span>
        </a>
        <nav className="top-nav" aria-label="Main navigation">
          {focus === 'joshua' ? <a href="#books">The books</a> : <><a href="#joshua">Joshua Builds</a><a href="#solve-it">Solve It</a><a href="#stemfun">Stemfun</a></>}
          <a className="nav-contact" href="mailto:hello@lana.build">Get in touch <ArrowUpRight aria-hidden="true" /></a>
        </nav>
      </header>

      <section className="hero" id="top" aria-label="Explore the Lana Build Group">
        <h1 className="sr-only">{focus === 'joshua' ? 'Joshua Builds — curiosity is a superpower' : 'Lana Build Group — a universe of ideas in motion'}</h1>
        <div className="hero-art">
          <span className="orbit-index">L / 01</span>
          <div className="atom-field" aria-hidden="true"><i /><i /><i /><b /></div>
          <div className="logo-frame"><Image src="/images/lana-logo.webp" alt="Lana illustrated runner logo on a three-dimensional sphere" fill priority sizes="(max-width: 700px) 70vw, 380px" /></div>
          {focus === 'all' ? <>
            <a className="orbit-chip chip-joshua" href="#joshua"><span />Joshua Builds</a>
            <a className="orbit-chip chip-solve" href="#solve-it"><span />Solve It</a>
            <a className="orbit-chip chip-stemfun" href="#stemfun"><span />Stemfun</a>
          </> : <a className="orbit-chip chip-joshua" href="#books"><span />Joshua Builds</a>}
          <a className="hero-cta" href={focus === 'joshua' ? '#books' : '#collection'}><span>{focus === 'joshua' ? 'Explore the books' : 'Explore the collection'}</span><ArrowDown aria-hidden="true" /></a>
        </div>
        <div className="hero-footnote"><span>51°30′ N / 00°07′ W</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      {focus === 'all' && <div className="manifesto"><span>THE BUILD GROUP</span><p>Ideas that bring<br /><strong>curiosity to life.</strong></p><span>BOOKS · LEARNING · SCIENCE</span></div>}
      {focus === 'joshua' && <div className="manifesto"><span>JOSHUA BUILDS / COLLECTION 01</span><p>Make, wonder,<br /><strong>discover.</strong></p><span>STORIES · STEM · PUZZLES</span></div>}

      <div id={focus === 'joshua' ? 'books' : 'collection'} className="collection">
        {brands.map((brand, index) => <BrandSection key={brand} brand={brand} products={visibleProducts(brand)} index={index} />)}
      </div>

      {focus === 'joshua' && <section className="social-panel">
        <div><span className="eyebrow"><span className="eyebrow-dot" /> FOLLOW THE ADVENTURE</span><h2>More from<br /><em>Joshua Builds.</em></h2></div>
        <div className="social-links">{socialLinks.map((social) => <a key={social.name} href={social.href} target="_blank" rel="noreferrer">{social.name}<ArrowUpRight aria-hidden="true" /></a>)}</div>
      </section>}

      {focus === 'all' && <section className="contact-panel" id="contact"><div><span className="eyebrow"><span className="eyebrow-dot" /> A GOOD IDEA STARTS SOMEWHERE</span><h2>Let curiosity<br /><em>lead the way.</em></h2></div><a href="mailto:hello@lana.build" className="contact-orb">Say hello <ArrowUpRight aria-hidden="true" /></a></section>}
      <footer className="site-footer"><a className="wordmark" href="#top"><span className="wordmark-icon"><Orbit aria-hidden="true" /></span><span>{focus === 'joshua' ? 'JOSHUA BUILDS' : 'LANA BUILD GROUP'}</span></a><span>© {new Date().getFullYear()} LANA BUILD GROUP</span><span>MADE FOR CURIOUS MINDS</span></footer>
    </main>
  )
}
