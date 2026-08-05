import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Hero.module.css';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const imageRef = useRef(null);
  const priceRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial load animation
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(titleRef.current,
        { opacity: 0, y: 30, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 1.2 }
      )
        .fromTo(subtitleRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.6'
        )
        .fromTo(priceRef.current,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.4'
        )
        .fromTo(ctaRef.current,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.3'
        )
        .fromTo(imageRef.current,
          { opacity: 0, y: 60, scale: 0.92 },
          { opacity: 1, y: 0, scale: 1, duration: 1.4, ease: 'power2.out' },
          '-=0.8'
        );

      // Parallax on scroll
      gsap.to(imageRef.current, {
        y: -80,
        scale: 1.05,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        }
      });

      gsap.to(titleRef.current, {
        y: -120,
        opacity: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: '15% top',
          end: '50% top',
          scrub: 1,
        }
      });

      gsap.to([subtitleRef.current, priceRef.current, ctaRef.current], {
        y: -80,
        opacity: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: '10% top',
          end: '40% top',
          scrub: 1,
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className={styles.hero} ref={sectionRef} id="hero">
      <div className={styles.content}>
        <h1 className={styles.title} ref={titleRef}>iPhone 16 Pro</h1>
        <h2 className={styles.subtitle} ref={subtitleRef}>Titanium. So strong. So light. So Pro.</h2>
        <p className={styles.price} ref={priceRef}>From $1199 or $49.95/mo. for 24 mo.*</p>
        <div className={styles.cta} ref={ctaRef}>
          <a href="#buy" className="btn-primary">Buy</a>
          <a href="#learn-more" className="link-cta">
            Learn more
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
          </a>
        </div>
      </div>
      <div className={styles.imageContainer} ref={imageRef}>
        <img
          src="/images/iphone-hero.png"
          alt="iPhone 17 Pro in Natural Titanium"
          className={styles.heroImage}
          loading="eager"
          fetchPriority="high"
        />
      </div>
    </section>
  );
};

export default Hero;
