import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './DisplaySection.module.css';

gsap.registerPlugin(ScrollTrigger);

const DisplaySection = () => {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const phoneRef = useRef(null);
  const specCardsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Headline
      gsap.fromTo(headlineRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 1.2,
          scrollTrigger: {
            trigger: headlineRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Phone float-in with glow
      gsap.fromTo(phoneRef.current,
        { opacity: 0, y: 100, scale: 0.88 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 1.6, ease: 'power2.out',
          scrollTrigger: {
            trigger: phoneRef.current,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Parallax float on phone
      gsap.to(phoneRef.current, {
        y: -60,
        scrollTrigger: {
          trigger: phoneRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 2,
        }
      });

      // Spec cards stagger
      const cards = specCardsRef.current?.querySelectorAll('[data-spec]');
      cards?.forEach((card, i) => {
        gsap.fromTo(card,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, duration: 0.6,
            delay: i * 0.1,
            scrollTrigger: {
              trigger: specCardsRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className={styles.section} ref={sectionRef} id="display">
      <div className={styles.introBlock}>
        <p className={styles.eyebrow}>Display</p>
        <h2 className={styles.headline} ref={headlineRef}>
          Super Retina XDR display.<br />
          <span className={styles.gradientText}>Oh-so pro.</span>
        </h2>
      </div>

      {/* Phone with glow */}
      <div className={styles.phoneWrapper}>
        <div className={styles.glow} />
        <img
          ref={phoneRef}
          src="/images/display-screen.png"
          alt="iPhone 17 Pro display showing vivid underwater scene"
          className={styles.phoneImage}
          loading="lazy"
        />
      </div>

      {/* Spec cards */}
      <div className={styles.specGrid} ref={specCardsRef}>
        <div className={styles.specCard} data-spec>
          <span className={styles.specValue}>6.7"</span>
          <span className={styles.specLabel}>Super Retina XDR display</span>
        </div>
        <div className={styles.specCard} data-spec>
          <span className={styles.specValue}>ProMotion</span>
          <span className={styles.specLabel}>Adaptive 120Hz refresh rate</span>
        </div>
        <div className={styles.specCard} data-spec>
          <span className={styles.specValue}>2000 nits</span>
          <span className={styles.specLabel}>Peak outdoor brightness</span>
        </div>
        <div className={styles.specCard} data-spec>
          <span className={styles.specValue}>Always-On</span>
          <span className={styles.specLabel}>display technology</span>
        </div>
        <div className={styles.specCard} data-spec>
          <span className={styles.specValue}>Dynamic Island</span>
          <span className={styles.specLabel}>Alerts, activities, and more</span>
        </div>
        <div className={styles.specCard} data-spec>
          <span className={styles.specValue}>HDR</span>
          <span className={styles.specLabel}>Dolby Vision & HDR10+ support</span>
        </div>
      </div>
    </section>
  );
};

export default DisplaySection;
