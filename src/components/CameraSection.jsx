import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './CameraSection.module.css';

gsap.registerPlugin(ScrollTrigger);

const CameraSection = () => {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const imageRef = useRef(null);
  const cardsRef = useRef(null);
  const landscapeRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Headline
      gsap.fromTo(headlineRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 1.2, ease: 'power3.out',
          scrollTrigger: {
            trigger: headlineRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Camera close-up with scale zoom
      gsap.fromTo(imageRef.current,
        { scale: 1.2, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 1.6, ease: 'power2.out',
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Landscape parallax reveal
      gsap.fromTo(landscapeRef.current,
        { y: 100, scale: 1.1, opacity: 0 },
        {
          y: 0, scale: 1, opacity: 1,
          scrollTrigger: {
            trigger: landscapeRef.current,
            start: 'top bottom',
            end: 'center center',
            scrub: 1.5,
          }
        }
      );

      // Feature cards stagger
      const cards = cardsRef.current?.querySelectorAll('[data-card]');
      cards?.forEach((card, i) => {
        gsap.fromTo(card,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0, duration: 0.7,
            delay: i * 0.12,
            scrollTrigger: {
              trigger: cardsRef.current,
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
    <section className={styles.section} ref={sectionRef} id="camera">
      <div className={styles.introBlock}>
        <p className={styles.eyebrow}>Camera</p>
        <h2 className={styles.headline} ref={headlineRef}>
          A camera that captures<br />your wildest imagination.
        </h2>
      </div>

      {/* Close-up camera image */}
      <div className={styles.cameraImageWrapper}>
        <img
          ref={imageRef}
          src="/images/camera-closeup.png"
          alt="iPhone 16 Pro camera system close-up"
          className={styles.cameraImage}
          loading="lazy"
        />
      </div>

      {/* Feature cards */}
      <div className={styles.featureCards} ref={cardsRef}>
        <div className={styles.card} data-card>
          <div className={styles.cardIcon}>48<span>MP</span></div>
          <h3 className={styles.cardTitle}>Main Camera</h3>
          <p className={styles.cardBody}>
            With a quad-pixel sensor for super-high-resolution photos — up to 4x the resolution.
          </p>
        </div>
        <div className={styles.card} data-card>
          <div className={styles.cardIcon}>5×</div>
          <h3 className={styles.cardTitle}>Optical Zoom</h3>
          <p className={styles.cardBody}>
            The longest optical zoom on iPhone ever, enabled by the tetraprism design.
          </p>
        </div>
        <div className={styles.card} data-card>
          <div className={styles.cardIcon}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>
          </div>
          <h3 className={styles.cardTitle}>ProRAW & ProRes</h3>
          <p className={styles.cardBody}>
            Shoot ProRAW photos and ProRes video for maximum creative control.
          </p>
        </div>
        <div className={styles.card} data-card>
          <div className={styles.cardIcon}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>
          </div>
          <h3 className={styles.cardTitle}>Photonic Engine</h3>
          <p className={styles.cardBody}>
            Applies Deep Fusion earlier in the process to deliver extraordinary detail.
          </p>
        </div>
      </div>

      {/* Full-width landscape photo */}
      <div className={styles.landscapeWrapper}>
        <div className={styles.landscapeInner} ref={landscapeRef}>
          <img
            src="/images/hero-lifestyle.png"
            alt="Landscape photo shot on iPhone 16 Pro"
            className={styles.landscapeImage}
            loading="lazy"
          />
          <p className={styles.landscapeCaption}>Shot on iPhone 16 Pro</p>
        </div>
      </div>
    </section>
  );
};

export default CameraSection;
