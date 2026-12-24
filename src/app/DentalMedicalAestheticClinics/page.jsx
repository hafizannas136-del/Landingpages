
"use client";

import { useEffect, useRef, useState } from "react";

// Replace this with your landing page builder URL.
const CREATE_PAGE_URL = "https://your-website.com/create-page";

// Add your clinic video inside the public folder.
const HERO_VIDEO = "/clinic-video.mp4";

const photo = (id, width = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

const images = {
  hero: photo("photo-1629909613654-28e377c37b09", 2200),
  clinic: photo("photo-1606811971618-4486d14f3f99"),
  dental: photo("photo-1606811971618-4486d14f3f99"),
  medical: photo("photo-1576091160399-112ba8d25d1d"),
  aesthetic: photo("photo-1570172619644-dfd03ed5d881"),
  doctor: photo("photo-1559839734-2b71ea197ec2"),
  consultation: photo("photo-1573496359142-b8d87734a5a2"),
  interior: photo("photo-1629909613654-28e377c37b09"),
  booking: photo("photo-1512941937669-90a1b58e7e9c"),
  smile: photo("photo-1606811971618-4486d14f3f99"),
};

const services = [
  {
    number: "01",
    title: "Dental Care",
    subtitle: "A reason to smile.",
    description:
      "From preventive dentistry to cosmetic treatments, discover a more personal approach to oral health.",
    image: images.dental,
    treatments: "General Dentistry · Implants · Cosmetic Dentistry",
  },
  {
    number: "02",
    title: "Medical Care",
    subtitle: "Your health, reimagined.",
    description:
      "Thoughtful consultations, preventive care and personalized treatment designed around your lifestyle.",
    image: images.medical,
    treatments: "Consultations · Wellness · Preventive Care",
  },
  {
    number: "03",
    title: "Aesthetic Care",
    subtitle: "Confidence looks good on you.",
    description:
      "Discover personalized aesthetic treatments that celebrate your natural beauty and individuality.",
    image: images.aesthetic,
    treatments: "Skin Care · Facial Treatments · Rejuvenation",
  },
];

const statistics = [
  { value: 3500, suffix: "+", label: "Patients welcomed" },
  { value: 12, suffix: "+", label: "Years of experience" },
  { value: 25, suffix: "+", label: "Treatment options" },
  { value: 98, suffix: "%", label: "Patient satisfaction" },
];

const journey = [
  {
    title: "Book your visit",
    description:
      "Choose a convenient time and take the first step towards better health.",
    image: images.booking,
  },
  {
    title: "Meet your specialist",
    description:
      "We begin by listening to your concerns, preferences and personal goals.",
    image: images.doctor,
  },
  {
    title: "Care made for you",
    description:
      "Experience a personalized treatment plan in a welcoming environment.",
    image: images.clinic,
  },
  {
    title: "Feel the difference",
    description:
      "Leave feeling informed, supported and confident about your next steps.",
    image: images.smile,
  },
];

const reviews = [
  {
    name: "Sarah M.",
    type: "Dental Care",
    text: "The entire experience felt incredibly personal. The team explained every step and made me feel comfortable throughout my visit.",
  },
  {
    name: "James R.",
    type: "Medical Care",
    text: "A beautiful space with a genuinely caring team. I appreciated having the time to discuss my concerns without feeling rushed.",
  },
  {
    name: "Emily W.",
    type: "Aesthetic Care",
    text: "Such a refreshing approach to aesthetic care. Everything was explained clearly and the experience was wonderfully relaxing.",
  },
  {
    name: "Daniel K.",
    type: "Dental Care",
    text: "Professional, welcoming and thoughtful. The attention to detail made the whole experience feel different from a traditional clinic.",
  },
  {
    name: "Olivia A.",
    type: "Wellness",
    text: "From booking to consultation, everything felt seamless. The environment was calm and the team was incredibly attentive.",
  },
  {
    name: "Sophia L.",
    type: "Aesthetic Care",
    text: "I loved the personalized approach. The team listened carefully and helped me understand the options available to me.",
  },
];

const faqs = [
  {
    question: "What services does the clinic offer?",
    answer:
      "Our example clinic brings together dental, medical and aesthetic services, including preventive care, consultations and personalized treatments.",
  },
  {
    question: "What happens during my first appointment?",
    answer:
      "Your first appointment is an opportunity to discuss your goals, medical history and concerns with a qualified professional before exploring suitable treatment options.",
  },
  {
    question: "Can I customize this website for my own clinic?",
    answer:
      "Yes. This demonstration shows how a professional clinic landing page can present your services, team, branding, patient experiences and contact information.",
  },
  {
    question: "Can I add my own images and clinic video?",
    answer:
      "Yes. You can personalize your landing page with your clinic photography, brand colors, treatment information and background video.",
  },
  {
    question: "Is this website mobile friendly?",
    answer:
      "Yes. The layout automatically adapts to desktop computers, tablets and mobile phones.",
  },
  {
    question: "How can I create my own clinic landing page?",
    answer:
      "Select the Create your page button to visit the website builder and begin creating a personalized landing page for your clinic.",
  },
];

function Arrow({ diagonal = false, size = 19 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {diagonal ? (
        <path d="M6 18L18 6M6 6h12v12" />
      ) : (
        <path d="M3 12h17m-7-7 7 7-7 7" />
      )}
    </svg>
  );
}

function Logo() {
  return (
    <a href="#home" className="brand" aria-label="Aurelia Clinic home">
      <svg
        width="45"
        height="45"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M24 3C24 15 33 24 45 24C33 24 24 33 24 45C24 33 15 24 3 24C15 24 24 15 24 3Z"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <circle cx="24" cy="24" r="10" stroke="currentColor" />
        <circle cx="24" cy="24" r="2.5" fill="currentColor" />
      </svg>

      <span>
        <strong>AURELIA</strong>
        <small>HEALTH & AESTHETICS</small>
      </span>
    </a>
  );
}

function Counter({ value, suffix, label }) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame;
    let started = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;

        started = true;

        if (
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          setCount(value);
          observer.disconnect();
          return;
        }

        const start = performance.now();
        const duration = 2300;

        const animate = (time) => {
          const progress = Math.min((time - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 4);

          setCount(Math.round(value * eased));

          if (progress < 1) {
            frame = requestAnimationFrame(animate);
          }
        };

        frame = requestAnimationFrame(animate);
        observer.disconnect();
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <div className="stat-item" ref={ref}>
      <div className="stat-number">
        {count.toLocaleString("en-US")}
        <span>{suffix}</span>
      </div>
      <p>{label}</p>
    </div>
  );
}

function ReviewCard({ review }) {
  return (
    <article className="review-card">
      <div className="review-top">
        <span className="stars">★★★★★</span>
        <span className="quote-mark">“</span>
      </div>

      <p>{review.text}</p>

      <div className="review-person">
        <div className="avatar">{review.name.charAt(0)}</div>
        <div>
          <strong>{review.name}</strong>
          <small>{review.type}</small>
        </div>
      </div>
    </article>
  );
}

function ReviewRow({ items, reverse = false }) {
  return (
    <div className="marquee">
      <div className={`marquee-track ${reverse ? "reverse" : ""}`}>
        {[0, 1].map((copy) => (
          <div
            className="marquee-group"
            key={copy}
            aria-hidden={copy === 1 ? true : undefined}
          >
            {items.map((review, index) => (
              <ReviewCard key={index} review={review} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Dentalclinic() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const [videoPaused, setVideoPaused] = useState(false);
  const [compare, setCompare] = useState(50);
  const videoRef = useRef(null);
  const rootRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    const elements = rootRef.current?.querySelectorAll(".reveal");

    elements?.forEach((element) => {
      element.classList.add("will-reveal");
      observer.observe(element);
    });

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      videoRef.current?.pause();
      setVideoPaused(true);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  const toggleVideo = async () => {
    if (!videoRef.current) return;

    if (videoRef.current.paused) {
      try {
        await videoRef.current.play();
        setVideoPaused(false);
      } catch {
        setVideoPaused(true);
      }
    } else {
      videoRef.current.pause();
      setVideoPaused(true);
    }
  };

  return (
    <main className="clinic-page" ref={rootRef} id="home">
      {/* ================= NAVIGATION ================= */}

      <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-inner">
          <Logo />

          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            {[
              ["About", "#about"],
              ["Treatments", "#services"],
              ["Our Approach", "#approach"],
              ["Patient Stories", "#reviews"],
            ].map(([label, link]) => (
              <a
                href={link}
                key={label}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}

            <a className="mobile-create" href={CREATE_PAGE_URL}>
              Create your page <Arrow />
            </a>
          </nav>

          <a className="nav-cta" href={CREATE_PAGE_URL}>
            Create your page <Arrow diagonal size={17} />
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* ================= VIDEO HERO ================= */}

      <section
        className="hero"
        style={{ backgroundImage: `url("${images.hero}")` }}
      >
        <video
          ref={videoRef}
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster={images.hero}
          aria-hidden="true"
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>

        <div className="hero-overlay" />

        <div className="hero-content container">
          <div className="hero-copy">
            <div className="eyebrow hero-eyebrow">
              <span className="gold-line" />
              A NEW STANDARD OF CARE
            </div>

            <h1>
              Care that feels
              <br />
              <em>like you.</em>
            </h1>

            <p className="hero-description">
              Where exceptional dentistry, modern medicine and
              refined aesthetics come together in one thoughtfully
              designed experience.
            </p>

            <div className="hero-actions">
              <a className="btn btn-gold" href={CREATE_PAGE_URL}>
                Create your page <Arrow />
              </a>

              <a className="btn btn-outline" href="#services">
                Explore treatments <Arrow diagonal />
              </a>
            </div>

            <div className="hero-trust">
              <span className="status-dot" />
              <span>Dental · Medical · Aesthetic</span>
            </div>
          </div>

          <div className="hero-side">
            <span>01 — THE EXPERIENCE</span>
            <div className="vertical-line" />
            <span>DESIGNED AROUND YOU</span>
          </div>
        </div>

        <div className="hero-bottom container">
          <a href="#statistics" className="scroll-link">
            <span className="scroll-circle">↓</span>
            SCROLL TO DISCOVER
          </a>

          <span className="hero-demo-label">
            EXCLUSIVE CLINIC WEBSITE CONCEPT
          </span>

          <button
            className="video-control"
            onClick={toggleVideo}
            aria-label={videoPaused ? "Play video" : "Pause video"}
          >
            {videoPaused ? "▶" : "Ⅱ"}
          </button>
        </div>
      </section>

      {/* ================= ANIMATED STATISTICS ================= */}

      <section className="statistics" id="statistics">
        <div className="container">
          <div className="stats-grid">
            {statistics.map((stat) => (
              <Counter key={stat.label} {...stat} />
            ))}
          </div>

          <p className="demo-note">
            Illustrative statistics for this website demonstration.
          </p>
        </div>
      </section>

      {/* ================= ABOUT SECTION ================= */}

      <section className="about section-space" id="about">
        <div className="container about-grid">
          <div className="about-copy reveal">
            <div className="eyebrow">
              <span className="gold-line" />
              THE AURELIA PHILOSOPHY
            </div>

            <h2 className="section-title">
              More than care.
              <br />
              <em>A better feeling.</em>
            </h2>

            <div className="thin-divider" />

            <p className="lead">
              Your health. Your confidence. Your experience.
            </p>

            <p className="body-copy">
              We believe healthcare should feel personal, calm and
              considered. A place where modern expertise meets genuine
              human connection, and every detail is designed with your
              comfort in mind.
            </p>

            <p className="body-copy">
              From your first conversation to your ongoing care, our
              approach brings together thoughtful dentistry, medical
              expertise and aesthetic treatments.
            </p>

            <a className="text-link" href="#approach">
              Discover our philosophy <Arrow diagonal />
            </a>
          </div>

          <div className="about-images reveal">
            <div className="about-image image-one">
              <img src={images.dental} alt="Modern dental treatment" />
            </div>

            <div className="about-image image-two">
              <img src={images.doctor} alt="Healthcare professional" />
            </div>

            <div className="about-image image-three">
              <img src={images.aesthetic} alt="Aesthetic skin care" />
            </div>

            <div className="image-caption">
              THOUGHTFUL CARE. BEAUTIFUL SPACES.
            </div>
          </div>
        </div>
      </section>

      {/* ================= SPECIALTIES ================= */}

      <section className="services section-space" id="services">
        <div className="container">
          <div className="section-heading reveal">
            <div>
              <div className="eyebrow">
                <span className="gold-line" />
                OUR SPECIALTIES
              </div>

              <h2 className="section-title">
                Discover what's
                <br />
                <em>possible.</em>
              </h2>
            </div>

            <p className="body-copy">
              Three areas of expertise. One philosophy.
              <br />
              Exceptional care centered around you.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service, index) => (
              <article
                className="service-card reveal"
                key={service.title}
                style={{ "--delay": `${index * 130}ms` }}
              >
                <img src={service.image} alt={service.title} />

                <div className="service-overlay" />

                <div className="service-number">{service.number}</div>

                <a
                  href="#approach"
                  className="service-arrow"
                  aria-label={`Explore ${service.title}`}
                >
                  <Arrow diagonal size={23} />
                </a>

                <div className="service-content">
                  <span>{service.subtitle}</span>
                  <h3>{service.title}</h3>
                  <div className="service-extra">
                    <p>{service.description}</p>
                    <small>{service.treatments}</small>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="center-action reveal">
            <a href="#approach" className="btn btn-dark">
              Explore our approach <Arrow />
            </a>
          </div>
        </div>
      </section>

      {/* ================= EDITORIAL APPROACH ================= */}

      <section className="approach section-space" id="approach">
        <div className="container">
          <div className="approach-heading reveal">
            <div className="eyebrow">
              <span className="gold-line" />
              DESIGNED DIFFERENTLY
            </div>

            <h2 className="section-title">
              How we <em>care.</em>
            </h2>

            <p className="body-copy">
              A more considered approach to every part of your visit.
            </p>
          </div>

          {[
            {
              number: "01",
              label: "HUMAN CONNECTION",
              title: "You're in good hands.",
              text: "Every experience begins with a conversation. We listen, understand your needs and help you explore the care options that are right for you.",
              image: images.doctor,
            },
            {
              number: "02",
              label: "MODERN EXPERTISE",
              title: "Thoughtfully advanced.",
              text: "A modern approach to healthcare combines professional knowledge, considered treatment planning and technology that supports informed decisions.",
              image: images.medical,
            },
            {
              number: "03",
              label: "YOUR COMFORT",
              title: "A space to feel at ease.",
              text: "From calming interiors to a welcoming atmosphere, every detail is considered to make your time with us feel more comfortable.",
              image: images.interior,
            },
          ].map((item) => (
            <article className="approach-row reveal" key={item.number}>
              <div className="approach-index">
                <span>{item.number}</span>
                <small>{item.label}</small>
              </div>

              <div className="approach-copy">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>

              <div className="approach-image">
                <img src={item.image} alt={item.title} />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================= CLINIC EXPERIENCE ================= */}

      <section className="experience">
        <div className="experience-image">
          <img src={images.interior} alt="Premium clinic interior" />
          <div className="experience-image-label">
            THE ART OF FEELING BETTER
          </div>
        </div>

        <div className="experience-copy reveal">
          <div className="eyebrow">
            <span className="gold-line" />
            THE EXPERIENCE
          </div>

          <h2 className="section-title">
            Healthcare,
            <br />
            <em>beautifully human.</em>
          </h2>

          <p>
            Imagine a clinic where thoughtful design, modern
            technology and compassionate care exist in harmony.
          </p>

          <div className="experience-features">
            {[
              "Personalized consultations",
              "Calm and welcoming environment",
              "Modern treatment technology",
              "Care centered around your needs",
            ].map((feature) => (
              <div key={feature}>
                <span>✧</span>
                {feature}
              </div>
            ))}
          </div>

          <a href={CREATE_PAGE_URL} className="btn btn-gold">
            Create your page <Arrow />
          </a>
        </div>
      </section>

      {/* ================= IMAGE COMPARISON ================= */}

      <section className="comparison-section section-space">
        <div className="container comparison-grid">
          <div className="comparison-copy reveal">
            <div className="eyebrow">
              <span className="gold-line" />
              SHOWCASE YOUR WORK
            </div>

            <h2 className="section-title">
              Every smile
              <br />
              <em>has a story.</em>
            </h2>

            <p className="body-copy">
              Present your clinic's treatment portfolio through an
              interactive image comparison. Let visitors explore your
              work in an engaging, visual way.
            </p>

            <p className="comparison-note">
              Interactive design demonstration only. The images are
              not actual before-and-after treatment results.
            </p>

            <a className="text-link" href={CREATE_PAGE_URL}>
              Build your own showcase <Arrow diagonal />
            </a>
          </div>

          <div className="comparison reveal">
            <img
              src={images.smile}
              className="comparison-base"
              alt="Original demonstration photograph"
            />

            <img
              src={images.smile}
              className="comparison-layer"
              alt="Alternative monochrome photograph"
              style={{
                clipPath: `inset(0 ${100 - compare}% 0 0)`,
              }}
            />

            <span className="compare-label left-label">VIEW 01</span>
            <span className="compare-label right-label">VIEW 02</span>

            <div
              className="compare-divider"
              style={{ left: `${compare}%` }}
            >
              <span>↔</span>
            </div>

            <input
              type="range"
              min="0"
              max="100"
              value={compare}
              onChange={(e) => setCompare(Number(e.target.value))}
              aria-label="Compare demonstration images"
            />
          </div>
        </div>
      </section>

      {/* ================= PATIENT JOURNEY ================= */}

      <section className="journey section-space">
        <div className="container">
          <div className="center-heading reveal">
            <div className="eyebrow">
              <span className="gold-line" />
              YOUR JOURNEY
              <span className="gold-line" />
            </div>

            <h2 className="section-title">
              From hello to <em>feeling better.</em>
            </h2>

            <p>Four thoughtful steps. One seamless experience.</p>
          </div>

          <div className="journey-grid">
            {journey.map((step, index) => (
              <article
                className="journey-card reveal"
                key={step.title}
                style={{ "--delay": `${index * 120}ms` }}
              >
                <div className="journey-image">
                  <img src={step.image} alt={step.title} />
                  <span>0{index + 1}</span>
                </div>

                <div className="step-label">STEP 0{index + 1}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ANIMATED TESTIMONIALS ================= */}

      <section className="reviews section-space" id="reviews">
        <div className="container center-heading reveal">
          <div className="eyebrow">
            <span className="gold-line" />
            PATIENT STORIES
            <span className="gold-line" />
          </div>

          <h2 className="section-title">
            In our patients' <em>words.</em>
          </h2>

          <p>Good care is about how people feel.</p>
        </div>

        <div className="review-marquees reveal">
          <ReviewRow items={reviews} />
          <ReviewRow items={[...reviews].reverse()} reverse />
        </div>

        <p className="demo-note">
          Sample testimonials for layout demonstration, not real
          patient reviews. Hover over the cards to pause.
        </p>
      </section>

      {/* ================= FAQ ================= */}

      <section className="faq section-space" id="faq">
        <div className="container faq-grid">
          <div className="faq-intro reveal">
            <div className="eyebrow">
              <span className="gold-line" />
              GOOD TO KNOW
            </div>

            <h2 className="section-title">
              A few
              <br />
              <em>answers.</em>
            </h2>

            <p className="body-copy">
              Everything begins with a little clarity.
            </p>

            <a className="text-link" href={CREATE_PAGE_URL}>
              Create your own clinic page <Arrow diagonal />
            </a>
          </div>

          <div className="faq-list reveal">
            {faqs.map((faq, index) => (
              <div
                className={`faq-item ${
                  activeFaq === index ? "active" : ""
                }`}
                key={faq.question}
              >
                <button
                  className="faq-question"
                  onClick={() =>
                    setActiveFaq(activeFaq === index ? -1 : index)
                  }
                  aria-expanded={activeFaq === index}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span className="faq-number">
                    0{index + 1}
                  </span>
                  <span>{faq.question}</span>
                  <span className="faq-icon">
                    {activeFaq === index ? "−" : "+"}
                  </span>
                </button>

                <div
                  className="faq-answer"
                  id={`faq-answer-${index}`}
                  inert={activeFaq !== index ? true : undefined}
                >
                  <div>
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FINAL CONVERSION CTA ================= */}

      <section
        className="final-cta"
        style={{ backgroundImage: `url("${images.hero}")` }}
      >
        <div className="final-overlay" />

        <div className="final-content reveal">
          <div className="eyebrow">
            <span className="gold-line" />
            YOUR CLINIC. YOUR IDENTITY.
            <span className="gold-line" />
          </div>

          <h2>
            Your practice deserves
            <br />
            <em>a beautiful website.</em>
          </h2>

          <p>
            Create a professional landing page that reflects the
            quality, personality and care behind your clinic.
          </p>

          <a href={CREATE_PAGE_URL} className="btn btn-gold">
            Create your page <Arrow />
          </a>

          <small>DENTAL · MEDICAL · AESTHETIC CLINICS</small>
        </div>
      </section>

      {/* ================= FOOTER ================= */}

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <Logo />
              <p>
                A new perspective on healthcare.
                <br />
                Thoughtfully designed around you.
              </p>
            </div>

            <div className="footer-column">
              <h4>Discover</h4>
              <a href="#about">Our philosophy</a>
              <a href="#services">Treatments</a>
              <a href="#approach">Our approach</a>
              <a href="#reviews">Patient stories</a>
            </div>

            <div className="footer-column">
              <h4>Specialties</h4>
              <a href="#services">Dental care</a>
              <a href="#services">Medical care</a>
              <a href="#services">Aesthetic care</a>
              <a href="#faq">FAQs</a>
            </div>

            <div className="footer-column">
              <h4>Make it yours.</h4>
              <p>
                A premium website concept for modern clinics.
              </p>
              <a className="footer-create" href={CREATE_PAGE_URL}>
                Create your page <Arrow diagonal />
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} Aurelia Clinic Concept.
            </span>

            <span>Demonstration website — not an actual clinic.</span>

            <a href="#home">Back to top ↑</a>
          </div>
        </div>
      </footer>

      <a
        className="floating-create"
        href={CREATE_PAGE_URL}
        aria-label="Create your own landing page"
      >
        <span>✧</span>
        Create your page
        <Arrow diagonal size={16} />
      </a>

      {/* ================= COMPLETE CSS ================= */}

      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap");

        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
          scroll-padding-top: 95px;
        }

        body {
          margin: 0;
          background: #f6f1e9;
        }

        .clinic-page {
          --cream: #f6f1e9;
          --white: #fffdf9;
          --green: #193d35;
          --dark: #17221f;
          --gold: #c5a572;
          --muted: #6e746d;
          --serif: "Playfair Display", Georgia, serif;
          --sans: "DM Sans", Arial, sans-serif;
          background: var(--cream);
          color: var(--dark);
          font-family: var(--sans);
          overflow: clip;
        }

        .clinic-page h1,
        .clinic-page h2,
        .clinic-page h3,
        .clinic-page h4,
        .clinic-page p {
          margin: 0;
        }

        .clinic-page a {
          color: inherit;
          text-decoration: none;
        }

        .clinic-page button {
          font-family: inherit;
          cursor: pointer;
        }

        .clinic-page img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .clinic-page button:focus-visible,
        .clinic-page a:focus-visible,
        .clinic-page input:focus-visible {
          outline: 3px solid #c5a572;
          outline-offset: 5px;
        }

        .container {
          width: min(1380px, 90%);
          margin-inline: auto;
        }

        .section-space {
          padding: 115px 0;
        }

        .section-title {
          font-family: var(--serif);
          font-size: clamp(42px, 5vw, 76px);
          line-height: 1.13;
          font-weight: 400;
          letter-spacing: -2.8px;
        }

        .section-title em {
          font-weight: 400;
          color: #8b795c;
        }

        .eyebrow {
          display: flex;
          align-items: center;
          gap: 13px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 3px;
          color: #8c7854;
          margin-bottom: 24px;
        }

        .gold-line {
          display: inline-block;
          width: 35px;
          height: 1px;
          background: var(--gold);
          flex-shrink: 0;
        }

        .body-copy {
          font-size: 15px;
          line-height: 1.95;
          color: var(--muted);
        }

        .btn {
          min-height: 59px;
          display: inline-flex;
          justify-content: center;
          align-items: center;
          gap: 28px;
          padding: 17px 27px;
          font-size: 13px;
          font-weight: 600;
          transition: background 0.35s, color 0.35s,
            transform 0.35s, box-shadow 0.35s;
        }

        .btn:hover {
          transform: translateY(-4px);
        }

        .btn svg,
        .text-link svg {
          transition: transform 0.3s;
        }

        .btn:hover svg,
        .text-link:hover svg {
          transform: translateX(4px);
        }

        .btn-gold {
          background: #d3b681;
          color: #17221f !important;
          border: 1px solid #d3b681;
        }

        .btn-gold:hover {
          background: #e5cca0;
          box-shadow: 0 10px 35px #00000020;
        }

        .btn-outline {
          border: 1px solid #ffffff65;
          color: white !important;
          background: #ffffff08;
          backdrop-filter: blur(8px);
        }

        .btn-outline:hover {
          background: white;
          color: var(--dark) !important;
        }

        .btn-dark {
          background: var(--green);
          color: white !important;
          border: 1px solid var(--green);
        }

        .btn-dark:hover {
          background: #285346;
        }

        .text-link {
          display: inline-flex;
          align-items: center;
          gap: 25px;
          padding-bottom: 10px;
          border-bottom: 1px solid var(--gold);
          font-size: 13px;
          font-weight: 700;
          margin-top: 30px;
        }

        .will-reveal {
          opacity: 0;
          transform: translateY(35px);
          transition: opacity 0.85s ease,
            transform 0.85s cubic-bezier(0.2, 0.7, 0.2, 1);
          transition-delay: var(--delay, 0ms);
        }

        .will-reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* NAVIGATION */

        .navbar {
          position: fixed;
          inset: 0 0 auto;
          z-index: 100;
          color: white;
          transition: background 0.4s, color 0.4s,
            box-shadow 0.4s;
          border-bottom: 1px solid #ffffff20;
        }

        .navbar.scrolled {
          background: #f6f1e9f5;
          color: var(--dark);
          backdrop-filter: blur(20px);
          box-shadow: 0 5px 30px #00000009;
          border-bottom-color: #193d3515;
        }

        .nav-inner {
          width: 92%;
          max-width: 1600px;
          margin: auto;
          height: 90px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
        }

        .brand {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          flex-shrink: 0;
        }

        .brand svg {
          color: var(--gold);
        }

        .brand strong {
          display: block;
          font-family: var(--serif);
          font-size: 25px;
          font-weight: 400;
          letter-spacing: 5px;
          line-height: 1.1;
        }

        .brand small {
          display: block;
          font-size: 8px;
          letter-spacing: 2px;
          margin-top: 6px;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 30px;
        }

        .nav-links a {
          font-size: 13px;
          font-weight: 500;
          transition: color 0.3s;
        }

        .nav-links a:hover {
          color: var(--gold);
        }

        .nav-cta {
          display: flex;
          align-items: center;
          gap: 20px;
          border: 1px solid #c5a572;
          padding: 14px 20px;
          font-size: 12px;
          font-weight: 600;
          transition: background 0.3s, color 0.3s;
        }

        .nav-cta:hover {
          background: var(--gold);
          color: var(--dark);
        }

        .menu-toggle,
        .mobile-create {
          display: none;
        }

        /* VIDEO HERO */

        .hero {
          min-height: 800px;
          min-height: max(800px, 100svh);
          position: relative;
          display: flex;
          align-items: center;
          color: white;
          background-size: cover;
          background-position: center;
          background-color: #193d35;
          isolation: isolate;
        }

        .hero-video,
        .hero-overlay {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }

        .hero-video {
          object-fit: cover;
          z-index: -2;
        }

        .hero-overlay {
          z-index: -1;
          background: linear-gradient(
              90deg,
              rgba(13, 29, 25, 0.88) 0%,
              rgba(13, 29, 25, 0.56) 55%,
              rgba(13, 29, 25, 0.2) 100%
            ),
            linear-gradient(
              0deg,
              #10251f90,
              transparent 35%,
              #00000025
            );
        }

        .hero-content {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 145px 0 150px;
        }

        .hero-copy {
          max-width: 850px;
          animation: heroEntrance 1.2s ease both;
        }

        @keyframes heroEntrance {
          from {
            opacity: 0;
            transform: translateY(35px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .hero-eyebrow {
          color: #e2c99c;
          margin-bottom: 35px;
        }

        .hero h1 {
          font-family: var(--serif);
          font-weight: 400;
          font-size: clamp(65px, 8vw, 132px);
          line-height: 1.03;
          letter-spacing: -5px;
        }

        .hero h1 em {
          color: #e0c394;
          font-weight: 400;
        }

        .hero-description {
          max-width: 560px;
          margin-top: 30px !important;
          font-size: 17px;
          line-height: 1.85;
          color: #e2e5df;
        }

        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 15px;
          margin-top: 35px;
        }

        .hero-trust {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 11px;
          letter-spacing: 1.7px;
          margin-top: 30px;
          color: #e1dfd5;
        }

        .status-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #d3b681;
          box-shadow: 0 0 0 5px #d3b68125;
        }

        .hero-side {
          display: flex;
          align-items: center;
          gap: 20px;
          writing-mode: vertical-rl;
          font-size: 9px;
          letter-spacing: 3px;
          color: #ffffffaa;
        }

        .vertical-line {
          width: 1px;
          height: 90px;
          background: #ffffff55;
        }

        .hero-bottom {
          position: absolute;
          bottom: 35px;
          left: 5%;
          right: 5%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid #ffffff30;
          padding-top: 25px;
        }

        .scroll-link {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 9px;
          letter-spacing: 2px;
        }

        .scroll-circle {
          width: 35px;
          height: 35px;
          border-radius: 50%;
          border: 1px solid #ffffff55;
          display: grid;
          place-items: center;
          font-size: 19px;
          animation: scrollBounce 2s infinite;
        }

        @keyframes scrollBounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(4px);
          }
        }

        .hero-demo-label {
          font-size: 9px;
          letter-spacing: 2px;
          color: #ffffffaa;
        }

        .video-control {
          width: 43px;
          height: 43px;
          border: 1px solid #ffffff55;
          background: #ffffff10;
          color: white;
          border-radius: 50%;
          font-size: 17px;
        }

        /* STATISTICS */

        .statistics {
          background: var(--green);
          color: white;
          padding: 60px 0 30px;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
        }

        .stat-item {
          padding: 15px 35px 25px;
          border-right: 1px solid #ffffff25;
        }

        .stat-item:last-child {
          border-right: none;
        }

        .stat-number {
          font-family: var(--serif);
          font-size: clamp(40px, 4.7vw, 75px);
          font-weight: 400;
          letter-spacing: -2px;
          font-variant-numeric: tabular-nums;
          color: #f3e6cf;
        }

        .stat-number span {
          color: var(--gold);
          font-size: 0.65em;
        }

        .stat-item p {
          color: #c4d1c9;
          font-size: 13px;
          margin-top: 12px;
        }

        .demo-note {
          text-align: center;
          font-size: 11px;
          opacity: 0.75;
          margin-top: 25px !important;
        }

        /* ABOUT */

        .about {
          background: var(--cream);
        }

        .about-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 70px;
          align-items: center;
        }

        .thin-divider {
          height: 1px;
          background: #193d3525;
          margin: 28px 0;
        }

        .lead {
          font-size: 20px;
          font-weight: 500;
          margin-bottom: 20px !important;
        }

        .about-copy .body-copy + .body-copy {
          margin-top: 18px;
        }

        .about-images {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
          align-items: start;
        }

        .about-image {
          height: 430px;
          overflow: hidden;
        }

        .about-image img {
          transition: transform 0.8s;
        }

        .about-image:hover img {
          transform: scale(1.07);
        }

        .image-one {
          margin-top: 90px;
          border-radius: 110px 110px 4px 4px;
        }

        .image-two {
          margin-top: 45px;
          border-radius: 4px;
        }

        .image-three {
          border-radius: 110px 110px 4px 4px;
        }

        .image-caption {
          grid-column: 1 / -1;
          text-align: right;
          font-size: 9px;
          letter-spacing: 2px;
          color: #8b795c;
          margin-top: 10px;
        }

        /* SERVICE CARDS */

        .services {
          background: var(--white);
        }

        .section-heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 30px;
          margin-bottom: 50px;
        }

        .section-heading .body-copy {
          max-width: 360px;
          padding-bottom: 8px;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .service-card {
          height: 510px;
          position: relative;
          overflow: hidden;
          color: white;
          background: #40574e;
          border-radius: 3px;
        }

        .service-card > img {
          transition: transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1);
        }

        .service-card:hover > img {
          transform: scale(1.09);
        }

        .service-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            0deg,
            #10221ff5,
            #10221f25 75%
          );
          transition: background 0.4s;
        }

        .service-card:hover .service-overlay {
          background: linear-gradient(
            0deg,
            #10221f,
            #10221f55 90%
          );
        }

        .service-number {
          position: absolute;
          top: 25px;
          left: 25px;
          font-size: 12px;
          letter-spacing: 2px;
        }

        .service-arrow {
          position: absolute;
          top: 22px;
          right: 22px;
          width: 48px;
          height: 48px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          border: 1px solid #ffffff80;
          background: #ffffff15;
          backdrop-filter: blur(5px);
          transition: background 0.3s, color 0.3s;
        }

        .service-arrow:hover {
          background: var(--gold);
          color: var(--dark);
        }

        .service-content {
          position: absolute;
          left: 30px;
          right: 30px;
          bottom: 30px;
        }

        .service-content > span {
          font-size: 11px;
          color: #e3cda9;
          letter-spacing: 1px;
        }

        .service-content h3 {
          font-family: var(--serif);
          font-size: clamp(30px, 3vw, 45px);
          font-weight: 400;
          margin-top: 10px;
        }

        .service-extra {
          max-height: 0;
          overflow: hidden;
          opacity: 0;
          transition: max-height 0.6s, opacity 0.5s;
        }

        .service-card:hover .service-extra,
        .service-card:focus-within .service-extra {
          max-height: 250px;
          opacity: 1;
        }

        .service-extra p {
          font-size: 14px;
          line-height: 1.7;
          margin-top: 15px;
          color: #e5e5df;
        }

        .service-extra small {
          display: block;
          font-size: 10px;
          color: #d3b681;
          margin-top: 20px;
          line-height: 1.8;
        }

        .center-action {
          display: flex;
          justify-content: center;
          margin-top: 40px;
        }

        /* APPROACH */

        .approach {
          background-color: #eee7dc;
          background-image: repeating-linear-gradient(
            90deg,
            transparent,
            transparent 99px,
            #8d795408 100px
          );
        }

        .approach-heading {
          margin-bottom: 50px;
        }

        .approach-heading .body-copy {
          margin-top: 20px;
        }

        .approach-row {
          display: grid;
          grid-template-columns: 0.6fr 1.5fr 0.8fr;
          align-items: center;
          gap: 55px;
          padding: 42px 0;
          border-top: 1px solid #a58c7d45;
        }

        .approach-row:last-child {
          border-bottom: 1px solid #a58c7d45;
        }

        .approach-index {
          align-self: start;
          padding-top: 15px;
          color: #8b795c;
        }

        .approach-index > span {
          font-family: var(--serif);
          font-size: 30px;
          letter-spacing: 4px;
        }

        .approach-index small {
          display: block;
          margin-top: 10px;
          font-size: 10px;
          letter-spacing: 2px;
          font-weight: 600;
        }

        .approach-copy h3 {
          font-family: var(--serif);
          font-size: clamp(29px, 3vw, 48px);
          font-weight: 400;
          margin-bottom: 20px;
        }

        .approach-copy p {
          font-size: 15px;
          color: #626760;
          line-height: 1.9;
          max-width: 560px;
        }

        .approach-image {
          height: 220px;
          padding: 9px;
          background: #fffdf9;
          box-shadow: 0 10px 30px #193d350b;
          transition: transform 0.5s;
        }

        .approach-image:hover {
          transform: rotate(-2deg) scale(1.03);
        }

        /* EXPERIENCE */

        .experience {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 620px;
          background: var(--green);
          color: white;
        }

        .experience-image {
          position: relative;
          min-height: 550px;
        }

        .experience-image-label {
          position: absolute;
          bottom: 25px;
          left: 25px;
          background: #193d35dd;
          color: white;
          padding: 13px 18px;
          font-size: 9px;
          letter-spacing: 2px;
        }

        .experience-copy {
          padding: 75px clamp(35px, 6vw, 100px);
          align-self: center;
        }

        .experience-copy .eyebrow {
          color: #d3b681;
        }

        .experience-copy .section-title {
          font-size: clamp(40px, 4.3vw, 65px);
        }

        .experience-copy .section-title em {
          color: #d3b681;
        }

        .experience-copy > p {
          margin-top: 25px;
          color: #d0ddd4;
          line-height: 1.9;
          font-size: 15px;
        }

        .experience-features {
          display: grid;
          gap: 15px;
          margin: 30px 0 35px;
        }

        .experience-features > div {
          display: flex;
          align-items: center;
          gap: 15px;
          font-size: 14px;
          color: #e4e9e3;
        }

        .experience-features span {
          color: var(--gold);
          font-size: 23px;
        }

        /* COMPARISON */

        .comparison-section {
          background: var(--white);
        }

        .comparison-grid {
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: 80px;
          align-items: center;
        }

        .comparison-copy .body-copy {
          margin-top: 25px;
        }

        .comparison-note {
          font-size: 12px;
          color: #777;
          line-height: 1.7;
          margin-top: 20px !important;
        }

        .comparison {
          height: 440px;
          position: relative;
          overflow: hidden;
          border-radius: 5px;
          background: #e0d8cb;
        }

        .comparison-base,
        .comparison-layer {
          position: absolute;
          inset: 0;
        }

        .comparison-layer {
          filter: grayscale(1);
        }

        .comparison input {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          margin: 0;
          opacity: 0;
          cursor: ew-resize;
          z-index: 5;
        }

        .comparison:focus-within {
          outline: 3px solid var(--gold);
          outline-offset: 4px;
        }

        .compare-divider {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 2px;
          background: white;
          pointer-events: none;
          z-index: 3;
        }

        .compare-divider span {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 49px;
          height: 49px;
          background: white;
          color: var(--dark);
          border-radius: 50%;
          display: grid;
          place-items: center;
          font-size: 23px;
          box-shadow: 0 3px 20px #00000025;
        }

        .compare-label {
          position: absolute;
          top: 20px;
          padding: 9px 13px;
          background: #17221fbb;
          color: white;
          font-size: 10px;
          letter-spacing: 2px;
          z-index: 2;
        }

        .left-label {
          left: 20px;
        }

        .right-label {
          right: 20px;
        }

        /* PATIENT JOURNEY */

        .journey {
          background: #24463d;
          color: white;
        }

        .center-heading {
          text-align: center;
          margin-bottom: 50px;
        }

        .center-heading .eyebrow {
          justify-content: center;
        }

        .center-heading > p {
          font-size: 15px;
          line-height: 1.8;
          margin-top: 20px;
          color: #72776e;
        }

        .journey .center-heading > p {
          color: #d0ddd4;
        }

        .journey .eyebrow,
        .journey .section-title em {
          color: #d3b681;
        }

        .journey-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
        }

        .journey-image {
          height: 390px;
          border-radius: 140px 140px 8px 8px;
          position: relative;
          overflow: hidden;
          background: #a9b2a5;
        }

        .journey-image img {
          transition: transform 0.7s;
        }

        .journey-card:hover img {
          transform: scale(1.08);
        }

        .journey-image > span {
          position: absolute;
          bottom: 18px;
          left: 18px;
          width: 46px;
          height: 46px;
          display: grid;
          place-items: center;
          background: #f6f1e9;
          color: var(--dark);
          font-family: var(--serif);
          border-radius: 50%;
          font-size: 19px;
        }

        .step-label {
          margin: 25px 0 12px;
          font-size: 10px;
          letter-spacing: 2.5px;
          color: #d3b681;
        }

        .journey-card h3 {
          font-family: var(--serif);
          font-size: 25px;
          font-weight: 400;
          margin-bottom: 12px;
        }

        .journey-card p {
          font-size: 13px;
          line-height: 1.8;
          color: #ced9d2;
        }

        /* TESTIMONIALS */

        .reviews {
          background: var(--cream);
        }

        .review-marquees {
          display: grid;
          gap: 20px;
        }

        .marquee {
          overflow: hidden;
          mask-image: linear-gradient(
            90deg,
            transparent,
            black 7%,
            black 93%,
            transparent
          );
        }

        .marquee-track {
          display: flex;
          width: max-content;
          animation: marqueeMove 45s linear infinite;
        }

        .marquee-track.reverse {
          animation-direction: reverse;
          animation-duration: 50s;
        }

        .marquee:hover .marquee-track,
        .marquee:focus-within .marquee-track {
          animation-play-state: paused;
        }

        .marquee-group {
          display: flex;
          gap: 20px;
          padding-right: 20px;
          flex-shrink: 0;
        }

        @keyframes marqueeMove {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .review-card {
          width: 365px;
          min-height: 270px;
          display: flex;
          flex-direction: column;
          background: #fffdf9;
          border: 1px solid #193d350a;
          padding: 28px;
          border-radius: 13px;
          transition: background 0.4s, box-shadow 0.4s;
        }

        .review-card:hover {
          background: #e9e1d3;
          box-shadow: 0 10px 25px #193d350a;
        }

        .review-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 32px;
          margin-bottom: 15px;
        }

        .stars {
          font-size: 15px;
          color: #a88b51;
          letter-spacing: 3px;
        }

        .quote-mark {
          font-family: var(--serif);
          font-size: 65px;
          color: #d9c9ad;
          line-height: 1;
        }

        .review-card > p {
          font-family: var(--serif);
          font-size: 16px;
          line-height: 1.8;
          color: #454e46;
          margin-bottom: 25px;
        }

        .review-person {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: auto;
        }

        .avatar {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: #e9e1d3;
          color: #7c6947;
          display: grid;
          place-items: center;
          font-family: var(--serif);
        }

        .review-person strong {
          display: block;
          font-size: 12px;
          font-weight: 600;
        }

        .review-person small {
          display: block;
          color: #8b795c;
          font-size: 10px;
          margin-top: 4px;
        }

        /* FAQ */

        .faq {
          background: var(--white);
        }

        .faq-grid {
          display: grid;
          grid-template-columns: 0.8fr 1.2fr;
          gap: 90px;
        }

        .faq-intro .body-copy {
          margin-top: 25px;
        }

        .faq-item {
          border-bottom: 1px solid #193d3525;
        }

        .faq-item:first-child {
          border-top: 1px solid #193d3525;
        }

        .faq-question {
          display: flex;
          align-items: center;
          gap: 18px;
          width: 100%;
          text-align: left;
          border: none;
          background: transparent;
          color: var(--dark);
          padding: 25px 0;
          font-size: 15px;
          font-weight: 500;
        }

        .faq-number {
          font-size: 11px;
          color: #9b8259;
        }

        .faq-icon {
          margin-left: auto;
          font-size: 24px;
          font-weight: 400;
          color: #8b795c;
        }

        .faq-answer {
          display: grid;
          grid-template-rows: 0fr;
          opacity: 0;
          transition: grid-template-rows 0.4s, opacity 0.4s;
        }

        .faq-answer > div {
          overflow: hidden;
        }

        .faq-item.active .faq-answer {
          grid-template-rows: 1fr;
          opacity: 1;
        }

        .faq-answer p {
          padding: 0 30px 25px;
          font-size: 14px;
          line-height: 1.9;
          color: #72776e;
        }

        /* FINAL CTA */

        .final-cta {
          position: relative;
          background-size: cover;
          background-position: center;
          background-color: var(--green);
          background-attachment: fixed;
          min-height: 570px;
          display: grid;
          place-items: center;
          padding: 90px 25px;
          text-align: center;
          color: white;
          isolation: isolate;
        }

        .final-overlay {
          position: absolute;
          inset: 0;
          background: #102820d9;
          z-index: -1;
        }

        .final-content {
          max-width: 950px;
        }

        .final-content .eyebrow {
          justify-content: center;
          color: #e0c394;
        }

        .final-content h2 {
          font-family: var(--serif);
          font-size: clamp(40px, 5.8vw, 85px);
          font-weight: 400;
          letter-spacing: -2px;
          line-height: 1.15;
        }

        .final-content h2 em {
          color: #d3b681;
          font-weight: 400;
        }

        .final-content p {
          max-width: 570px;
          margin: 25px auto 30px;
          line-height: 1.9;
          font-size: 15px;
          color: #d7e0d8;
        }

        .final-content small {
          display: block;
          margin-top: 25px;
          font-size: 9px;
          letter-spacing: 3px;
          color: #d3b681;
        }

        /* FOOTER */

        .footer {
          background: #132b25;
          color: #f6f1e9;
          padding: 75px 0 25px;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1.2fr;
          gap: 45px;
          padding-bottom: 55px;
        }

        .footer-brand p,
        .footer-column p {
          color: #acbdb3;
          font-size: 13px;
          line-height: 1.9;
          margin-top: 22px;
        }

        .footer-column {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 13px;
        }

        .footer-column h4 {
          color: #d3b681;
          font-size: 13px;
          font-weight: 500;
          margin-bottom: 10px;
        }

        .footer-column > a {
          color: #c4d1c9;
          font-size: 13px;
          transition: color 0.3s;
        }

        .footer-column > a:hover {
          color: #d3b681;
        }

        .footer-column p {
          margin-top: 0;
        }

        .footer-create {
          display: flex;
          align-items: center;
          gap: 15px;
          border-bottom: 1px solid var(--gold);
          padding-bottom: 8px;
        }

        .footer-bottom {
          border-top: 1px solid #ffffff20;
          padding-top: 25px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          font-size: 10px;
          color: #a5b6ab;
        }

        .floating-create {
          position: fixed;
          bottom: 25px;
          right: 25px;
          z-index: 90;
          background: #d3b681;
          color: #17221f !important;
          border: 1px solid #b69b6a;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 19px;
          border-radius: 50px;
          box-shadow: 0 8px 30px #00000025;
          font-size: 12px;
          font-weight: 700;
          transition: transform 0.3s, background 0.3s;
        }

        .floating-create:hover {
          transform: translateY(-5px);
          background: #e5cca0;
        }

        .floating-create > span {
          font-size: 22px;
          line-height: 1;
        }

        /* TABLET RESPONSIVENESS */

        @media (max-width: 1100px) {
          .nav-links {
            gap: 18px;
          }

          .nav-links a {
            font-size: 12px;
          }

          .nav-cta {
            padding: 12px 14px;
            gap: 10px;
          }

          .about-grid {
            gap: 35px;
          }

          .about-image {
            height: 350px;
          }

          .service-card {
            height: 440px;
          }

          .journey-image {
            height: 300px;
          }

          .approach-row {
            gap: 30px;
          }

          .comparison-grid,
          .faq-grid {
            gap: 45px;
          }

          .footer-grid {
            gap: 25px;
          }
        }

        @media (max-width: 900px) {
          .section-space {
            padding: 80px 0;
          }

          .nav-inner {
            height: 75px;
          }

          .nav-cta {
            display: none;
          }

          .menu-toggle {
            display: flex;
            flex-direction: column;
            justify-content: center;
            gap: 7px;
            width: 43px;
            height: 43px;
            background: transparent;
            border: 1px solid currentColor;
            color: inherit;
            padding: 10px;
          }

          .menu-toggle span {
            width: 100%;
            height: 1px;
            background: currentColor;
          }

          .nav-links {
            display: none;
            position: absolute;
            top: 75px;
            left: 0;
            right: 0;
            background: #f6f1e9;
            color: #17221f;
            padding: 30px 5%;
            flex-direction: column;
            align-items: stretch;
            box-shadow: 0 20px 30px #00000010;
          }

          .nav-links.open {
            display: flex;
          }

          .nav-links a {
            font-size: 15px;
            padding: 10px 0;
          }

          .nav-links .mobile-create {
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: var(--green);
            color: white;
            padding: 16px;
          }

          .hero {
            min-height: 780px;
          }

          .hero-side {
            display: none;
          }

          .hero h1 {
            letter-spacing: -3px;
          }

          .about-grid {
            grid-template-columns: 1fr;
            gap: 45px;
          }

          .about-image {
            height: 400px;
          }

          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
            row-gap: 25px;
          }

          .stat-item:nth-child(2) {
            border-right: none;
          }

          .services-grid {
            gap: 12px;
          }

          .service-card {
            height: 420px;
          }

          .service-content {
            left: 20px;
            right: 20px;
          }

          .service-extra {
            max-height: 250px;
            opacity: 1;
          }

          .experience {
            grid-template-columns: 1fr;
          }

          .experience-image {
            min-height: 420px;
            height: 420px;
          }

          .experience-copy {
            padding: 65px 5%;
          }

          .journey-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 40px 20px;
          }

          .journey-image {
            height: 380px;
          }

          .comparison-grid,
          .faq-grid {
            grid-template-columns: 1fr;
          }

          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 40px;
          }
        }

        /* MOBILE RESPONSIVENESS */

        @media (max-width: 600px) {
          .container {
            width: 90%;
          }

          .section-space {
            padding: 65px 0;
          }

          .section-title {
            font-size: 42px;
            letter-spacing: -1.5px;
          }

          .eyebrow {
            font-size: 9px;
            letter-spacing: 2px;
            gap: 9px;
          }

          .gold-line {
            width: 22px;
          }

          .brand strong {
            font-size: 21px;
            letter-spacing: 4px;
          }

          .brand small {
            font-size: 7px;
            letter-spacing: 1.3px;
          }

          .brand svg {
            width: 36px;
            height: 36px;
          }

          .hero {
            min-height: 760px;
          }

          .hero-content {
            padding: 135px 0 130px;
          }

          .hero h1 {
            font-size: clamp(51px, 12vw, 75px);
            letter-spacing: -2.5px;
          }

          .hero-description {
            font-size: 15px;
            margin-top: 24px !important;
          }

          .hero-actions {
            flex-direction: column;
            align-items: stretch;
            max-width: 330px;
            gap: 12px;
          }

          .hero-actions .btn {
            justify-content: space-between;
          }

          .hero-demo-label {
            display: none;
          }

          .hero-bottom {
            bottom: 25px;
          }

          .hero-trust {
            font-size: 9px;
            letter-spacing: 1px;
          }

          .statistics {
            padding: 35px 0 25px;
          }

          .stat-item {
            padding: 12px 15px;
          }

          .stat-number {
            font-size: 43px;
          }

          .stat-item p {
            font-size: 11px;
          }

          .about-images {
            gap: 9px;
          }

          .about-image {
            height: 230px;
          }

          .image-one {
            margin-top: 50px;
          }

          .image-two {
            margin-top: 25px;
          }

          .image-caption {
            font-size: 8px;
            letter-spacing: 1px;
          }

          .section-heading {
            flex-direction: column;
            align-items: flex-start;
            margin-bottom: 30px;
          }

          .services-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .service-card {
            height: 430px;
          }

          .service-content h3 {
            font-size: 38px;
          }

          .service-content {
            bottom: 25px;
            left: 25px;
            right: 25px;
          }

          .approach-row {
            grid-template-columns: 1fr;
            gap: 20px;
            padding: 30px 0;
          }

          .approach-index {
            display: flex;
            align-items: center;
            gap: 15px;
            padding-top: 0;
          }

          .approach-index small {
            margin-top: 0;
          }

          .approach-copy h3 {
            font-size: 34px;
          }

          .approach-image {
            height: 270px;
          }

          .experience-image {
            min-height: 320px;
            height: 320px;
          }

          .experience-copy {
            padding: 55px 5%;
          }

          .comparison {
            height: 310px;
          }

          .journey-grid {
            gap: 30px 13px;
          }

          .journey-image {
            height: 245px;
            border-radius: 90px 90px 6px 6px;
          }

          .journey-card h3 {
            font-size: 21px;
          }

          .journey-card p {
            font-size: 12px;
          }

          .review-card {
            width: 290px;
            padding: 22px;
          }

          .review-card > p {
            font-size: 15px;
          }

          .marquee {
            mask-image: linear-gradient(
              90deg,
              transparent,
              black 3%,
              black 97%,
              transparent
            );
          }

          .faq-grid {
            gap: 35px;
          }

          .faq-question {
            font-size: 14px;
            gap: 12px;
          }

          .final-cta {
            background-attachment: scroll;
            min-height: 500px;
            padding: 70px 20px;
          }

          .final-content h2 {
            font-size: 43px;
            letter-spacing: -1.5px;
          }

          .footer {
            padding-bottom: 100px;
          }

          .footer-grid {
            gap: 35px 20px;
          }

          .footer-brand {
            grid-column: 1 / -1;
          }

          .footer-column:last-child {
            grid-column: 1 / -1;
          }

          .footer-bottom {
            flex-direction: column;
            align-items: flex-start;
            line-height: 1.7;
          }

          .floating-create {
            right: 15px;
            bottom: 15px;
            font-size: 11px;
            padding: 12px 15px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          html {
            scroll-behavior: auto;
          }

          .clinic-page *,
          .clinic-page *::before,
          .clinic-page *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }

          .will-reveal {
            opacity: 1;
            transform: none;
          }

          .marquee {
            overflow-x: auto;
            mask-image: none;
          }

          .marquee-track {
            animation: none !important;
          }

          .marquee-group[aria-hidden="true"] {
            display: none;
          }
        }
      `}</style>
    </main>
  );
}
