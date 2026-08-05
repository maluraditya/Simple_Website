import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      {/* Fine print */}
      <div className={styles.finePrint}>
        <p>
          * Pricing and availability may vary. Trade-in values will vary based on the condition, year,
          and configuration of your eligible trade-in device. You must be at least 18 years old.
        </p>
        <p>
          ** Apple Card Monthly Installments (ACMI) is a 0% APR payment option that is only available
          if you select it at checkout for eligible Apple products.
        </p>
      </div>

      <div className={styles.divider} />

      {/* Link columns */}
      <div className={styles.columns}>
        <div className={styles.column}>
          <h4 className={styles.colTitle}>Shop and Learn</h4>
          <ul>
            <li><a href="#store">Store</a></li>
            <li><a href="#mac">Mac</a></li>
            <li><a href="#ipad">iPad</a></li>
            <li><a href="#iphone">iPhone</a></li>
            <li><a href="#watch">Watch</a></li>
            <li><a href="#airpods">AirPods</a></li>
            <li><a href="#tv-home">TV & Home</a></li>
            <li><a href="#accessories">Accessories</a></li>
          </ul>
        </div>
        <div className={styles.column}>
          <h4 className={styles.colTitle}>Services</h4>
          <ul>
            <li><a href="#apple-music">Apple Music</a></li>
            <li><a href="#apple-tv-plus">Apple TV+</a></li>
            <li><a href="#apple-arcade">Apple Arcade</a></li>
            <li><a href="#icloud">iCloud</a></li>
            <li><a href="#apple-one">Apple One</a></li>
            <li><a href="#apple-card">Apple Card</a></li>
          </ul>
        </div>
        <div className={styles.column}>
          <h4 className={styles.colTitle}>Apple Store</h4>
          <ul>
            <li><a href="#find-a-store">Find a Store</a></li>
            <li><a href="#genius-bar">Genius Bar</a></li>
            <li><a href="#today-at-apple">Today at Apple</a></li>
            <li><a href="#apple-camp">Group Reservations</a></li>
            <li><a href="#financing">Financing</a></li>
            <li><a href="#order-status">Order Status</a></li>
            <li><a href="#shopping-help">Shopping Help</a></li>
          </ul>
        </div>
        <div className={styles.column}>
          <h4 className={styles.colTitle}>For Business</h4>
          <ul>
            <li><a href="#apple-and-business">Apple and Business</a></li>
            <li><a href="#shop-for-business">Shop for Business</a></li>
          </ul>
          <h4 className={styles.colTitle} style={{ marginTop: 20 }}>For Education</h4>
          <ul>
            <li><a href="#apple-and-education">Apple and Education</a></li>
            <li><a href="#shop-for-education">Shop for Education</a></li>
          </ul>
          <h4 className={styles.colTitle} style={{ marginTop: 20 }}>Apple Values</h4>
          <ul>
            <li><a href="#accessibility">Accessibility</a></li>
            <li><a href="#environment">Environment</a></li>
            <li><a href="#privacy">Privacy</a></li>
            <li><a href="#supply-chain">Supply Chain</a></li>
          </ul>
        </div>
        <div className={styles.column}>
          <h4 className={styles.colTitle}>About Apple</h4>
          <ul>
            <li><a href="#newsroom">Newsroom</a></li>
            <li><a href="#leadership">Apple Leadership</a></li>
            <li><a href="#career">Career Opportunities</a></li>
            <li><a href="#investors">Investors</a></li>
            <li><a href="#ethics">Ethics & Compliance</a></li>
            <li><a href="#events">Events</a></li>
            <li><a href="#contact">Contact Apple</a></li>
          </ul>
        </div>
      </div>

      <div className={styles.divider} />

      {/* Bottom bar */}
      <div className={styles.bottomBar}>
        <p className={styles.copyright}>
          Copyright © 2025 Apple Inc. All rights reserved.
        </p>
        <div className={styles.bottomLinks}>
          <a href="#privacy-policy">Privacy Policy</a>
          <span className={styles.bottomDivider}>|</span>
          <a href="#terms">Terms of Use</a>
          <span className={styles.bottomDivider}>|</span>
          <a href="#sales-refunds">Sales and Refunds</a>
          <span className={styles.bottomDivider}>|</span>
          <a href="#legal">Legal</a>
          <span className={styles.bottomDivider}>|</span>
          <a href="#sitemap">Site Map</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
