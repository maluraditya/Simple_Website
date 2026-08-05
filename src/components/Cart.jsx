import { useCart } from '../context/CartContext';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import styles from './Cart.module.css';

const Cart = () => {
  const { cartItems, isCartOpen, toggleCart, removeFromCart, addToCart } = useCart();

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      {/* Overlay */}
      <div
        className={`${styles.overlay} ${isCartOpen ? styles.overlayVisible : ''}`}
        onClick={toggleCart}
      />

      {/* Cart Panel */}
      <div className={`${styles.panel} ${isCartOpen ? styles.panelOpen : ''}`}>
        <div className={styles.header}>
          <h3 className={styles.headerTitle}>Your Bag</h3>
          <button className={styles.closeBtn} onClick={toggleCart} aria-label="Close bag">
            <X size={20} />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className={styles.empty}>
            <p className={styles.emptyTitle}>Your bag is empty.</p>
            <p className={styles.emptySubtitle}>
              Find something you love and add it to your bag.
            </p>
          </div>
        ) : (
          <>
            <div className={styles.items}>
              {cartItems.map((item) => (
                <div className={styles.item} key={item.id}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className={styles.itemImage}
                  />
                  <div className={styles.itemInfo}>
                    <p className={styles.itemName}>{item.name}</p>
                    <p className={styles.itemMeta}>{item.color} · {item.storage}</p>
                    <div className={styles.itemActions}>
                      <div className={styles.qty}>
                        <button
                          className={styles.qtyBtn}
                          onClick={() => {
                            if (item.quantity <= 1) {
                              removeFromCart(item.id);
                            } else {
                              // Decrease by readding with negative — use context method
                              removeFromCart(item.id);
                              for (let i = 0; i < item.quantity - 1; i++) {
                                addToCart({ ...item, quantity: undefined });
                              }
                            }
                          }}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>
                        <span className={styles.qtyValue}>{item.quantity}</span>
                        <button
                          className={styles.qtyBtn}
                          onClick={() => addToCart(item)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        className={styles.removeBtn}
                        onClick={() => removeFromCart(item.id)}
                        aria-label="Remove item"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  <p className={styles.itemPrice}>${(item.price * item.quantity).toLocaleString()}</p>
                </div>
              ))}
            </div>

            <div className={styles.footer}>
              <div className={styles.subtotalRow}>
                <span>Subtotal</span>
                <span className={styles.subtotalValue}>${subtotal.toLocaleString()}</span>
              </div>
              <button className={styles.checkoutBtn}>
                Check Out
              </button>
              <p className={styles.footerNote}>
                Free delivery and free returns.
              </p>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default Cart;
