import { IonContent, IonPage } from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { checkmarkCircle, timeOutline } from 'ionicons/icons';
import { IonIcon } from '@ionic/react';
import { useState, useEffect } from 'react';
import { useCart } from '../contexts/CartContext';
import './OrderConfirmed.css';

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
  total: number;
}

const OrderConfirmed: React.FC = () => {
  const history = useHistory();
  const { cart, clearCart, getTotalAmount } = useCart();
  const [countdown, setCountdown] = useState(1800); // 30 minutes in seconds

  // Generate order number
  const orderNumber = `#${Math.floor(Math.random() * 9000) + 1000}`;

  // Convert cart items to order items format
  const orderItems: OrderItem[] = cart.map(item => ({
    name: item.name,
    quantity: item.quantity,
    price: item.price,
    total: item.price * item.quantity
  }));

  const totalAmount = getTotalAmount();

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 0) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleNewOrder = () => {
    clearCart(); // Clear cart when starting new order
    history.push('/canteen-menu');
  };

  return (
    <IonPage>
      <IonContent fullscreen className="order-confirmed-content">
        <div className="order-container">
          {/* Success Header */}
          <div className="success-header">
            <div className="success-icon">
              <IonIcon icon={checkmarkCircle} />
            </div>
            <h1 className="success-title">Order Confirmed!</h1>
            <p className="order-message">Your order {orderNumber} is being prepared</p>
          </div>

          {/* Order Summary */}
          <div className="order-summary">
            <h2 className="summary-title">Order Summary</h2>
            <div className="order-items">
              {orderItems.map((item, index) => (
                <div key={index} className="order-item">
                  <div className="item-info">
                    <span className="item-name">{item.name}</span>
                    <span className="item-quantity">Qty: {item.quantity}</span>
                  </div>
                  <div className="item-total">₹{item.total}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Paid Badge */}
          <div className="paid-section">
            <div className="paid-badge">PAID</div>
          </div>

          {/* Total Amount */}
          <div className="total-section">
            <div className="total-label">TOTAL AMOUNT</div>
            <div className="total-amount">₹{totalAmount}</div>
          </div>

          {/* Session Reset Countdown */}
          <div className="session-reset">
            <div className="reset-info">
              <IonIcon icon={timeOutline} />
              <span>Session resets in</span>
            </div>
            <div className="countdown">{formatTime(countdown)}</div>
          </div>

          {/* New Order Button */}
          <button 
            className="new-order-btn"
            onClick={handleNewOrder}
          >
            Place New Order
          </button>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default OrderConfirmed;
