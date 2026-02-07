import { IonContent, IonPage } from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { basketOutline, closeOutline, removeOutline, addOutline, removeCircleOutline, addCircleOutline, trashOutline } from 'ionicons/icons';
import { IonIcon } from '@ionic/react';
import { useCart } from '../contexts/CartContext';
import './Cart.css';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

const Cart: React.FC = () => {
  const history = useHistory();
  const { cart, updateQuantity, removeFromCart, clearCart, getTotalAmount } = useCart();

  const handleQuantityChange = (id: number, change: number) => {
    updateQuantity(id, change);
  };

  const handleRemoveItem = (id: number) => {
    removeFromCart(id);
  };

  const handleClearAll = () => {
    clearCart();
  };

  const handleClose = () => {
    history.goBack();
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <IonPage>
      <IonContent fullscreen className="cart-content">
        {/* Header */}
        <div className="cart-header">
          <div className="header-left">
            <IonIcon icon={basketOutline} />
            <span>Your Basket</span>
            <span className="items-count">{getTotalItems()} ITEMS SELECTED</span>
          </div>
          <div className="header-right" onClick={handleClose}>
            <IonIcon icon={closeOutline} />
          </div>
        </div>

        {/* Cart Items */}
        <div className="cart-items-container">
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="item-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="item-details">
                  <div className="item-name">{item.name}</div>
                  <div className="item-price-info">
                    <span className="item-unit-price">₹{item.price} / unit</span>
                    <span className="item-price">₹{item.price}</span>
                  </div>
                </div>
                <div className="item-controls">
                  <div className="quantity-controls">
                    <button 
                      className="quantity-btn"
                      onClick={() => handleQuantityChange(item.id, -1)}
                    >
                      <IonIcon icon={removeCircleOutline} />
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button 
                      className="quantity-btn"
                      onClick={() => handleQuantityChange(item.id, 1)}
                    >
                      <IonIcon icon={addCircleOutline} />
                    </button>
                  </div>
                  <button 
                    className="remove-btn"
                    onClick={() => handleRemoveItem(item.id)}
                  >
                    <IonIcon icon={trashOutline} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Clear All */}
        {cart.length > 0 && (
          <div className="clear-section" onClick={handleClearAll}>
            <span>Clear all items from basket</span>
          </div>
        )}

        {/* Total and Checkout - Fixed at Bottom */}
        {cart.length > 0 && (
          <div className="checkout-section-bottom">
            <div className="total-section">
              <div className="total-label">
                <span className="total-dot"></span>
                <span>TOTAL AMOUNT</span>
              </div>
              <div className="total-amount">₹{getTotalAmount()}</div>
            </div>
            <div className="checkout-info">
              <span className="checkout-text">Checkout securely</span>
            </div>
            <button className="checkout-btn" onClick={() => history.push('/order-confirmed')}>
              Order & Pay Now
            </button>
          </div>
        )}

        {/* Empty Cart Message */}
        {cart.length === 0 && (
          <div className="empty-cart">
            <IonIcon icon={basketOutline} />
            <p>Your basket is empty</p>
            <button 
              className="continue-shopping-btn"
              onClick={() => history.push('/canteen-menu')}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Cart;
