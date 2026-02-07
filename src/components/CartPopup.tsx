import React from 'react';
import { IonIcon } from '@ionic/react';
import { cartOutline } from 'ionicons/icons';
import './CartPopup.css';

interface CartPopupProps {
  itemCount: number;
  onCartClick: () => void;
  onClose: () => void;
}

const CartPopup: React.FC<CartPopupProps> = ({ itemCount, onCartClick, onClose }) => {
  return (
    <div className="cart-popup-overlay" onClick={onClose}>
      <div className="cart-popup" onClick={(e) => e.stopPropagation()}>
        <div className="popup-content">
          <div className="popup-icon">
            <IonIcon icon={cartOutline} />
          </div>
          <div className="popup-text">
            <div className="items-count">{itemCount} items</div>
            <div className="popup-message">in your cart</div>
          </div>
          <button className="popup-cart-btn" onClick={onCartClick}>
            View Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPopup;
