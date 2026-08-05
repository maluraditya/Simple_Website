import { Search, ShoppingBag, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useState } from 'react';
import styles from './Navbar.module.css';

const Navbar = () => {
  const { cartItems, toggleCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className={styles.navbar} id="global-nav">
      <div className={styles.navContainer}>
        {/* Apple Logo */}
        <a href="/" className={styles.logo} aria-label="Apple">
          <svg height="44" viewBox="0 0 14 44" width="14" xmlns="http://www.w3.org/2000/svg">
            <path d="m13.0729 17.6825a3.61 3.61 0 0 0 -1.7502 3.0365 3.5132 3.5132 0 0 0 2.1369 3.2223 8.394 8.394 0 0 1 -1.0952 2.2592c-.6817.9877-1.3968 1.9753-2.4966 1.9753s-1.3593-.6457-2.6178-.6457-1.5785.6618-2.5838.6618-1.7178-.9365-2.5172-2.0643a9.7842 9.7842 0 0 1 -1.6923-5.5694 4.8543 4.8543 0 0 1 4.5749-5.1843 3.6 3.6 0 0 1 2.0534.7962c.5765.4786.8582.7122 1.2845.7122s.7927-.2741 1.4689-.7281a3.9549 3.9549 0 0 1 2.1811-.7543 4.2014 4.2014 0 0 1 2.0534.5765zm-3.1051-2.1148a3.5257 3.5257 0 0 0 .8739-2.5027 .2054.2054 0 0 0 -.0321-.0482 3.5091 3.5091 0 0 0 -2.3155 1.2039 3.2459 3.2459 0 0 0 -.8901 2.3958.26.26 0 0 0 .0161.048 3.2876 3.2876 0 0 0 2.3477-1.1348z" fill="currentColor"/>
          </svg>
        </a>

        {/* Desktop Nav Links */}
        <ul className={styles.navLinks}>
          <li><a href="#store">Store</a></li>
          <li><a href="#mac">Mac</a></li>
          <li><a href="#ipad">iPad</a></li>
          <li><a href="#iphone">iPhone</a></li>
          <li><a href="#watch">Watch</a></li>
          <li><a href="#airpods">AirPods</a></li>
          <li><a href="#tv-home">TV & Home</a></li>
          <li><a href="#entertainment">Entertainment</a></li>
          <li><a href="#accessories">Accessories</a></li>
          <li><a href="#support">Support</a></li>
        </ul>

        {/* Right Icons */}
        <div className={styles.navActions}>
          <button className={styles.iconBtn} aria-label="Search">
            <Search size={15} strokeWidth={1.8} />
          </button>
          <button className={styles.iconBtn} aria-label="Shopping Bag" onClick={toggleCart}>
            <ShoppingBag size={15} strokeWidth={1.8} />
            {totalItems > 0 && <span className={styles.cartBadge}>{totalItems}</span>}
          </button>
          <button
            className={`${styles.iconBtn} ${styles.mobileMenuBtn}`}
            aria-label="Menu"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${mobileOpen ? styles.mobileMenuOpen : ''}`}>
        <ul className={styles.mobileNavLinks}>
          <li><a href="#store" onClick={() => setMobileOpen(false)}>Store</a></li>
          <li><a href="#mac" onClick={() => setMobileOpen(false)}>Mac</a></li>
          <li><a href="#ipad" onClick={() => setMobileOpen(false)}>iPad</a></li>
          <li><a href="#iphone" onClick={() => setMobileOpen(false)}>iPhone</a></li>
          <li><a href="#watch" onClick={() => setMobileOpen(false)}>Watch</a></li>
          <li><a href="#airpods" onClick={() => setMobileOpen(false)}>AirPods</a></li>
          <li><a href="#tv-home" onClick={() => setMobileOpen(false)}>TV & Home</a></li>
          <li><a href="#entertainment" onClick={() => setMobileOpen(false)}>Entertainment</a></li>
          <li><a href="#accessories" onClick={() => setMobileOpen(false)}>Accessories</a></li>
          <li><a href="#support" onClick={() => setMobileOpen(false)}>Support</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
