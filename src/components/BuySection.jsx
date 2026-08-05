import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCart } from '../context/CartContext';
import styles from './BuySection.module.css';

gsap.registerPlugin(ScrollTrigger);

const COLORS = [
  { name: 'Natural Titanium', hex: '#a8a9ad', price: 1199 },
  { name: 'Blue Titanium', hex: '#3d4f6b', price: 1199 },
  { name: 'White Titanium', hex: '#f0ece4', price: 1199 },
  { name: 'Black Titanium', hex: '#4a4a4c', price: 1199 },
];

const STORAGE = [
  { label: '256GB', price: 0 },
  { label: '512GB', price: 100 },
  { label: '1TB', price: 300 },
];

const BuySection = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedStorage, setSelectedStorage] = useState(0);
  const { addToCart } = useCart();

  const totalPrice = COLORS[selectedColor].price + STORAGE[selectedStorage].price;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(contentRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1, y: 0, duration: 1.2, ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleBuy = () => {
    addToCart({
      id: `iphone17pro-${COLORS[selectedColor].name}-${STORAGE[selectedStorage].label}`,
      name: 'iPhone 17 Pro',
      color: COLORS[selectedColor].name,
      storage: STORAGE[selectedStorage].label,
      price: totalPrice,
      image: '/images/iphone-hero.png',
    });
  };

  return (
    <section className={styles.section} ref={sectionRef} id="buy">
      <div className={styles.container} ref={contentRef}>
        {/* Left: Color lineup image */}
        <div className={styles.imageCol}>
          <img
            src="/images/iphone-colors.png"
            alt="iPhone 17 Pro color lineup"
            className={styles.colorsImage}
            loading="lazy"
          />
        </div>

        {/* Right: Configurator */}
        <div className={styles.configCol}>
          <p className={styles.eyebrow}>New</p>
          <h2 className={styles.headline}>
            Buy iPhone 17 Pro
          </h2>
          <p className={styles.fromPrice}>From ${totalPrice}</p>

          {/* Color picker */}
          <div className={styles.optionGroup}>
            <p className={styles.optionLabel}>Color — <span>{COLORS[selectedColor].name}</span></p>
            <div className={styles.colorSwatches}>
              {COLORS.map((color, i) => (
                <button
                  key={color.name}
                  className={`${styles.swatch} ${selectedColor === i ? styles.swatchActive : ''}`}
                  style={{ backgroundColor: color.hex }}
                  onClick={() => setSelectedColor(i)}
                  aria-label={color.name}
                  title={color.name}
                />
              ))}
            </div>
          </div>

          {/* Storage picker */}
          <div className={styles.optionGroup}>
            <p className={styles.optionLabel}>Storage</p>
            <div className={styles.storagePills}>
              {STORAGE.map((s, i) => (
                <button
                  key={s.label}
                  className={`${styles.pill} ${selectedStorage === i ? styles.pillActive : ''}`}
                  onClick={() => setSelectedStorage(i)}
                >
                  <span className={styles.pillSize}>{s.label}</span>
                  <span className={styles.pillPrice}>
                    {s.price === 0 ? `$${COLORS[selectedColor].price}` : `+$${s.price}`}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Price + Buy */}
          <div className={styles.buyBlock}>
            <div className={styles.priceDisplay}>
              <span className={styles.priceTotal}>${totalPrice}</span>
              <span className={styles.priceMonthly}>or ${(totalPrice / 24).toFixed(2)}/mo. for 24 mo.*</span>
            </div>
            <button className={styles.buyBtn} onClick={handleBuy}>
              Add to Bag
            </button>
            <p className={styles.finePrint}>
              * Apple Card Monthly Installments (ACMI) is available at select stores.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BuySection;
