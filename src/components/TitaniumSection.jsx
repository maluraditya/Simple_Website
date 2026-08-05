import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './TitaniumSection.module.css';

gsap.registerPlugin(ScrollTrigger);

const TitaniumSection = () => {
  const sectionRef = useRef(null);
  const eyebrowRef = useRef(null);
  const headlineRef = useRef(null);
  const bodyRef = useRef(null);
  const imageRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Headline reveal
      gsap.fromTo(eyebrowRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.8,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      gsap.fromTo(headlineRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      gsap.fromTo(bodyRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.8, delay: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Image parallax
      gsap.fromTo(imageRef.current,
        { y: 80, scale: 0.95 },
        {
          y: -40, scale: 1, duration: 1,
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          }
        }
      );

      // Stats counter animation
      const statElements = statsRef.current?.querySelectorAll('[data-stat]');
      statElements?.forEach((stat) => {
        gsap.fromTo(stat,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, duration: 0.6,
            stagger: 0.15,
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className={styles.section} ref={sectionRef} id="titanium">
      {/* Dark intro block */}
      <div className={styles.introBlock}>
        <p className={styles.eyebrow} ref={eyebrowRef}>Design</p>
        <h2 className={styles.headline} ref={headlineRef}>
          Forged in titanium.
        </h2>
        <p className={styles.body} ref={bodyRef}>
          iPhone 17 Pro has a strong and light aerospace-grade titanium
          design with a textured matte-glass back. And it introduces a
          contoured edge and the thinnest borders ever on iPhone — for
          an even more immersive display.
        </p>
      </div>

      {/* Full-width parallax image */}
      <div className={styles.imageWrapper}>
        <div className={styles.imageInner} ref={imageRef}>
          <img
            src="/images/titanium-side.png"
            alt="iPhone 17 Pro titanium side view"
            className={styles.image}
            loading="lazy"
          />
        </div>
      </div>

      {/* Stats row */}
      <div className={styles.statsRow} ref={statsRef}>
        <div className={styles.stat} data-stat>
          <span className={styles.statNumber}>Grade 5</span>
          <span className={styles.statLabel}>Titanium</span>
        </div>
        <div className={styles.stat} data-stat>
          <span className={styles.statNumber}>2x</span>
          <span className={styles.statLabel}>More durable glass</span>
        </div>
        <div className={styles.stat} data-stat>
          <span className={styles.statNumber}>IP68</span>
          <span className={styles.statLabel}>Water resistance</span>
        </div>
        <div className={styles.stat} data-stat>
          <span className={styles.statNumber}>199g</span>
          <span className={styles.statLabel}>Featherlight</span>
        </div>
      </div>
    </section>
  );
};

export default TitaniumSection;
