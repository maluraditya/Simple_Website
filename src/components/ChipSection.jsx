import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './ChipSection.module.css';

gsap.registerPlugin(ScrollTrigger);

const ChipSection = () => {
  const sectionRef = useRef(null);
  const chipImageRef = useRef(null);
  const headlineRef = useRef(null);
  const descRef = useRef(null);
  const barsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Chip image spin-in
      gsap.fromTo(chipImageRef.current,
        { opacity: 0, scale: 0.6, rotation: -15 },
        {
          opacity: 1, scale: 1, rotation: 0,
          duration: 1.4, ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Headline
      gsap.fromTo(headlineRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 1, delay: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      gsap.fromTo(descRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.8, delay: 0.35,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Performance bars animate width
      const bars = barsRef.current?.querySelectorAll('[data-bar]');
      bars?.forEach((bar, i) => {
        const fill = bar.querySelector('[data-fill]');
        const target = fill?.dataset.fill || '80';
        gsap.fromTo(fill,
          { width: '0%' },
          {
            width: `${target}%`, duration: 1.2,
            delay: i * 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: barsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            }
          }
        );
        gsap.fromTo(bar,
          { opacity: 0, x: -30 },
          {
            opacity: 1, x: 0, duration: 0.7,
            delay: i * 0.12,
            scrollTrigger: {
              trigger: barsRef.current,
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
    <section className={styles.section} ref={sectionRef} id="chip">
      <div className={styles.container}>
        {/* Left: Chip image */}
        <div className={styles.chipVisual}>
          <img
            ref={chipImageRef}
            src="/images/chip-a19.png"
            alt="A18 Pro chip"
            className={styles.chipImage}
            loading="lazy"
          />
        </div>

        {/* Right: Text + bars */}
        <div className={styles.chipInfo}>
          <p className={styles.eyebrow}>Performance</p>
          <h2 className={styles.headline} ref={headlineRef}>
            A18 Pro chip.<br />
            A monster win for gaming.
          </h2>
          <p className={styles.desc} ref={descRef}>
            A18 Pro is an entirely new class of iPhone chip that delivers the
            best graphic performance by far. Mobile games will look and feel
            so immersive, with incredibly detailed environments and characters.
            And with industry-leading speed and efficiency, A18 Pro can handle
            all the advanced features of iPhone 16 Pro, including hardware-accelerated
            ray tracing — a first for iPhone.
          </p>

          {/* Performance bars */}
          <div className={styles.bars} ref={barsRef}>
            <div className={styles.barRow} data-bar>
              <div className={styles.barLabel}>
                <span>CPU Performance</span>
                <span className={styles.barValue}>20% faster</span>
              </div>
              <div className={styles.barTrack}>
                <div className={styles.barFill} data-fill="92" style={{ background: 'linear-gradient(90deg, #2997ff, #5ce1e6)' }} />
              </div>
            </div>
            <div className={styles.barRow} data-bar>
              <div className={styles.barLabel}>
                <span>GPU Performance</span>
                <span className={styles.barValue}>30% faster</span>
              </div>
              <div className={styles.barTrack}>
                <div className={styles.barFill} data-fill="96" style={{ background: 'linear-gradient(90deg, #a855f7, #ec4899)' }} />
              </div>
            </div>
            <div className={styles.barRow} data-bar>
              <div className={styles.barLabel}>
                <span>Neural Engine</span>
                <span className={styles.barValue}>2x faster</span>
              </div>
              <div className={styles.barTrack}>
                <div className={styles.barFill} data-fill="88" style={{ background: 'linear-gradient(90deg, #f59e0b, #ef4444)' }} />
              </div>
            </div>
            <div className={styles.barRow} data-bar>
              <div className={styles.barLabel}>
                <span>Battery Life</span>
                <span className={styles.barValue}>All-day</span>
              </div>
              <div className={styles.barTrack}>
                <div className={styles.barFill} data-fill="85" style={{ background: 'linear-gradient(90deg, #22c55e, #16a34a)' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChipSection;
