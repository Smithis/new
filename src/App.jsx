import { useMemo, useState } from 'react';
import {
  announcementMessages,
  navLinks,
  marqueeItems,
  heroContent,
  heroStats,
  heroVisual,
  products,
  fineSection,
  curationSection,
  journalFilters,
  journalArticles,
  giftingSection,
  storesSection,
  faqList,
  ctaSection,
  footerColumns,
  footerExtras,
  highlightCollections,
  designStories,
  lookbookSection,
  testimonials,
} from './data';

const Pill = ({ children }) => <p className="pill">{children}</p>;

const SectionHeading = ({ eyebrow, title, children }) => (
  <div className="section-heading">
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
    </div>
    {children}
  </div>
);

const ProductCard = ({ item }) => (
  <article className="product-card">
    <Pill>{item.tag}</Pill>
    <div className="media-frame" style={{ background: item.imageBg }}>
      <img src={item.image} alt={item.title} loading="lazy" />
    </div>
    <div className="product-card__body">
      <h3>{item.title}</h3>
      <div className="price-row">
        <span className="price">{item.price}</span>
        <span className="price price--strike">{item.originalPrice}</span>
        <span className="price price--accent">{item.discount}</span>
      </div>
      <p>
        {item.accentColor && <span style={{ color: item.accentColor }}>• </span>}
        {item.subtext}
      </p>
    </div>
    <div className="card-actions">
      <button type="button" className="icon-button" aria-label="Wishlist">
        ♡
      </button>
      <button type="button" className="primary">
        {item.ctaLabel}
      </button>
    </div>
  </article>
);

const CollectionCard = ({ item }) => (
  <article className="collection-card">
    <div className="media-frame">
      <img src={item.image} alt={item.title} loading="lazy" />
    </div>
    <div className="collection-card__body">
      <Pill>{item.tag}</Pill>
      <h3>{item.title}</h3>
      <p>{item.copy}</p>
      <a className="btn ghost" href={item.cta.href}>
        {item.cta.label}
      </a>
    </div>
  </article>
);

const StoryCard = ({ story }) => (
  <article className="story-card">
    <div className="story-card__media">
      <img src={story.image} alt={story.title} loading="lazy" />
    </div>
    <div className="story-card__body">
      <Pill>{story.tag}</Pill>
      <h3>{story.title}</h3>
      <p>{story.copy}</p>
    </div>
  </article>
);

const BulletList = ({ items }) => (
  <ul>
    {items.map((bullet) => (
      <li key={bullet}>{bullet}</li>
    ))}
  </ul>
);

const JournalCard = ({ article }) => (
  <article>
    <Pill>{article.category}</Pill>
    <h3>{article.title}</h3>
    <p>{article.excerpt}</p>
    <a href="#">{article.linkLabel}</a>
  </article>
);

const FAQItem = ({ question, answer }) => (
  <details>
    <summary>{question}</summary>
    <p>{answer}</p>
  </details>
);

function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState(journalFilters[0]);

  const filteredArticles = useMemo(() => {
    if (activeFilter === 'All') return journalArticles;
    return journalArticles.filter((article) => article.category === activeFilter);
  }, [activeFilter]);

  return (
    <>
      <div className="announcement-bar">
        {announcementMessages.map((message) => (
          <p key={message}>{message}</p>
        ))}
      </div>

      <header className="site-header">
        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          aria-expanded={navOpen}
          onClick={() => setNavOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
        <a className="logo" href="#">
          PALMONAS
        </a>
        <nav className={`primary-nav${navOpen ? ' is-open' : ''}`}>
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} onClick={() => setNavOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="nav-icons">
          <button aria-label="Search" className="icon-button" type="button">
            🔍
          </button>
          <button aria-label="Wishlist" className="icon-button" type="button">
            ♡
          </button>
          <button aria-label="Cart" className="cart-button" type="button">
            Cart
            <span>0</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="arrivals">
          <div className="hero__content">
            <p className="eyebrow">{heroContent.eyebrow}</p>
            <h1>{heroContent.title}</h1>
            <p>{heroContent.description}</p>
            <div className="hero__ctas">
              {heroContent.ctas.map((cta) => (
                <a key={cta.label} className={`btn ${cta.variant}`} href={cta.href}>
                  {cta.label}
                </a>
              ))}
            </div>
            <div className="hero__stats">
              {heroStats.map((stat) => (
                <div key={stat.label}>
                  <span>{stat.value}</span>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="hero__visual">
            <div className="hero__gallery">
              <div className="hero__image--main">
                <img src={heroVisual.image} alt="Model wearing demi-fine jewellery" />
              </div>
              <div className="hero__image--secondary">
                <img
                  src="https://images.unsplash.com/photo-1503342250614-ca4407868a5b?auto=format&fit=crop&w=700&q=80"
                  alt="Jewellery flatlay"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="hero__badge">
              <p>{heroVisual.badge.tag}</p>
              <strong>{heroVisual.badge.title}</strong>
              <span>{heroVisual.badge.subtitle}</span>
            </div>
          </div>
        </section>

        <section className="marquee" aria-label="Highlights marquee">
          <div className="marquee__track">
            {marqueeItems.map((item) => (
              <span key={item}>{item}</span>
            ))}
            {marqueeItems.map((item) => (
              <span key={`${item}-dupe`}>{item}</span>
            ))}
          </div>
        </section>

        <section className="top-styles" id="top-styles">
          <SectionHeading eyebrow="Palmonas Top Styles" title="Pieces loved on repeat.">
            <a href="#" className="link">
              View all collections →
            </a>
          </SectionHeading>
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.title} item={product} />
            ))}
          </div>
        </section>

        <section className="collections" aria-label="Highlight collections">
          <SectionHeading eyebrow="Glow Diaries" title="Capsules straight from our studio.">
            <a href="#journal" className="link">
              Read the stories →
            </a>
          </SectionHeading>
          <div className="collection-grid">
            {highlightCollections.map((collection) => (
              <CollectionCard key={collection.title} item={collection} />
            ))}
          </div>
        </section>

        <section className="fine" id="fine">
          <div className="fine__content">
            <p className="eyebrow">{fineSection.eyebrow}</p>
            <h2>{fineSection.title}</h2>
            <p>{fineSection.description}</p>
            <BulletList items={fineSection.bullets} />
            <a className="btn primary" href={fineSection.cta.href}>
              {fineSection.cta.label}
            </a>
          </div>
          <div className="fine__visual">
            <img src={fineSection.image} alt="Fine jewellery display" loading="lazy" />
          </div>
        </section>

        <section className="curation" id="shraddha">
          <div className="curation__image">
            <img src={curationSection.image} alt="Shraddha Kapoor inspired shoot" loading="lazy" />
          </div>
          <div className="curation__content">
            <p className="eyebrow">{curationSection.eyebrow}</p>
            <h2>{curationSection.title}</h2>
            <p>{curationSection.description}</p>
            <BulletList items={curationSection.bullets} />
            <a className="btn primary" href={curationSection.cta.href}>
              {curationSection.cta.label}
            </a>
          </div>
        </section>

        <section className="journal" id="journal">
          <SectionHeading eyebrow="Palmonas Journal" title="Stories, styling cues and gifting inspo.">
            <div className="journal__filters">
              {journalFilters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  className={filter === activeFilter ? 'is-active' : ''}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </SectionHeading>
          <div className="journal-grid">
            {filteredArticles.map((article) => (
              <JournalCard key={article.title} article={article} />
            ))}
          </div>
        </section>

        <section className="design-stories" aria-label="Design stories">
          <SectionHeading eyebrow="Behind the craft" title="Inside the Palmonas atelier.">
            <a href="#about" className="link">
              Visit our stores →
            </a>
          </SectionHeading>
          <div className="story-grid">
            {designStories.map((story) => (
              <StoryCard key={story.title} story={story} />
            ))}
          </div>
        </section>

        <section className="gifting" id="gifting">
          <SectionHeading eyebrow={giftingSection.eyebrow} title={giftingSection.title}>
            <a className="btn ghost" href={giftingSection.cta.href}>
              {giftingSection.cta.label}
            </a>
          </SectionHeading>
          <div className="gifting__content">
            {giftingSection.services.map((service) => (
              <div key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="lookbook">
          <div className="lookbook__media">
            <img src={lookbookSection.media} alt={lookbookSection.title} loading="lazy" />
          </div>
          <div className="lookbook__content">
            <p className="eyebrow">{lookbookSection.eyebrow}</p>
            <h2>{lookbookSection.title}</h2>
            <p>{lookbookSection.description}</p>
            <div className="lookbook__stats">
              {lookbookSection.stats.map((stat) => (
                <div key={stat.label}>
                  <span>{stat.value}</span>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>
            <a className="btn primary" href={lookbookSection.cta.href}>
              {lookbookSection.cta.label}
            </a>
          </div>
        </section>

        <section className="stores" id="about">
          <div className="stores__content">
            <p className="eyebrow">{storesSection.eyebrow}</p>
            <h2>{storesSection.title}</h2>
            <p>{storesSection.copy}</p>
            <a className="link" href="#">
              {storesSection.linkLabel}
            </a>
          </div>
          <div className="stores__map">
            <img src={storesSection.image} alt="Palmonas boutique" loading="lazy" />
            <div className="stores__meta">
              <p>{storesSection.meta.locations}</p>
              <span>{storesSection.meta.trust}</span>
            </div>
          </div>
        </section>

        <section className="faqs">
          <SectionHeading eyebrow="FAQs" title="Your questions, our straight answers." />
          <div className="faq-list">
            {faqList.map((faq) => (
              <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </section>

        <section className="testimonials" aria-label="Customer love">
          <SectionHeading eyebrow="Club Palmonas" title="Loved by a 500K+ community.">
            <span className="badge">{ctaSection.eyebrow}</span>
          </SectionHeading>
          <div className="testimonial-grid">
            {testimonials.map((testimonial) => (
              <article key={testimonial.author}>
                <p>“{testimonial.quote}”</p>
                <h4>{testimonial.author}</h4>
                <span>{testimonial.detail}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="cta">
          <div>
            <p className="eyebrow">{ctaSection.eyebrow}</p>
            <h2>{ctaSection.title}</h2>
            <p>{ctaSection.copy}</p>
          </div>
          <a className="btn primary" href={ctaSection.cta.href}>
            {ctaSection.cta.label}
          </a>
        </section>
      </main>

      <footer className="footer">
        <div className="footer__grid">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h4>{col.title}</h4>
              {col.links.map((link) => (
                <a key={link} href="#">
                  {link}
                </a>
              ))}
            </div>
          ))}
          <div>
            <h4>{footerExtras.appTitle}</h4>
            <p>{footerExtras.appCopy}</p>
            <div className="badge-row">
              {footerExtras.badges.map((badge) => (
                <span key={badge}>{badge}</span>
              ))}
            </div>
          </div>
        </div>
        <p className="footer__note">{footerExtras.note}</p>
      </footer>
    </>
  );
}

export default App;
