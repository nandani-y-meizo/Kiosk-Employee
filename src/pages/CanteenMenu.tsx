import { IonContent, IonPage } from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { personOutline, cartOutline, arrowForwardOutline, starOutline, removeCircleOutline, addCircleOutline } from 'ionicons/icons';
import { IonIcon } from '@ionic/react';
import { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import './CanteenMenu.css';

interface FoodItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  popular: boolean;
  category: 'snacks' | 'beverages';
}

interface CartItem extends FoodItem {
  quantity: number;
}

const CanteenMenu: React.FC = () => {
  const history = useHistory();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { cart, addToCart, updateQuantity, getCartItemCount } = useCart();

  const foodItems: FoodItem[] = [
    {
      id: 1,
      name: 'Vada Pav',
      description: 'Crispy potato fritter sandwiched in soft bread...',
      price: 30,
      image: '/assets/Vada paw.png',
      popular: true,
      category: 'snacks'
    },
    {
      id: 2,
      name: 'Coffee',
      description: 'Rich aromatic South Indian filter coffee with perfect froth',
      price: 25,
      image: '/assets/Coffee.png',
      popular: true,
      category: 'beverages'
    },
    {
      id: 3,
      name: 'Chai',
      description: 'Traditional Indian tea with aromatic spices and ginger',
      price: 15,
      image: '/assets/Chai.png',
      popular: true,
      category: 'beverages'
    },
    {
      id: 4,
      name: 'Samosa',
      description: 'Golden crispy pastry filled with spiced potatoes and...',
      price: 20,
      image: '/assets/Samosa.png',
      popular: true,
      category: 'snacks'
    }
  ];

  const handleAddToCart = (item: FoodItem) => {
    addToCart(item);
  };

  const handleQuantityChange = (id: number, change: number) => {
    updateQuantity(id, change);
  };

  const getItemQuantity = (id: number) => {
    const cartItem = cart.find(item => item.id === id);
    return cartItem ? cartItem.quantity : 0;
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
  };

  const handleCartClick = () => {
    history.push('/cart');
  };

  const getFilteredFoodItems = () => {
    if (selectedCategory === 'all') {
      return foodItems;
    }
    return foodItems.filter(item => item.category === selectedCategory);
  };

  return (
    <IonPage>
      <IonContent fullscreen className="canteen-menu-content">
        {/* Header */}
        <div className="header">
          <div className="user-info">
            <div className="user-avatar">
              <IonIcon icon={personOutline} />
            </div>
            <div className="user-details">
              <div className="welcome-text">Welcome, Sarah Johnson</div>
              <div className="user-role">Staff</div>
              <div className="session-status">Session active</div>
            </div>
          </div>
          <div className="cart-section" onClick={handleCartClick}>
            <IonIcon icon={cartOutline} />
            <span>Cart</span>
            <IonIcon icon={arrowForwardOutline} />
            {getCartItemCount() > 0 && (
              <div className="cart-badge">{getCartItemCount()}</div>
            )}
          </div>
        </div>

        {/* Menu Section */}
        <div className="menu-section">
          <div className="menu-header">
            <div className="special-menu">
              <IonIcon icon={starOutline} />
              <span>Today's Special Menu</span>
            </div>
            <div className="canteen-info">
              <h2>Building A Canteen</h2>
              <p>Saturday, 7 February</p>
            </div>
          </div>

          {/* Category Buttons */}
          <div className="category-buttons">
            <button 
              className={`category-btn ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => handleCategoryChange('all')}
            >
              All Items
            </button>
            <button 
              className={`category-btn ${selectedCategory === 'snacks' ? 'active' : ''}`}
              onClick={() => handleCategoryChange('snacks')}
            >
              Snacks
            </button>
            <button 
              className={`category-btn ${selectedCategory === 'beverages' ? 'active' : ''}`}
              onClick={() => handleCategoryChange('beverages')}
            >
              Beverages
            </button>
          </div>

          {/* Food Items Grid */}
          <div className="food-grid">
            {getFilteredFoodItems().map((item) => {
              const quantity = getItemQuantity(item.id);
              return (
                <div key={item.id} className="food-card">
                  {item.popular && (
                    <div className="popular-tag">Popular</div>
                  )}
                  <div className="food-image">
                    <img 
                      src={item.image}
                      alt={item.name}
                    />
                  </div>
                  <div className="food-details">
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <div className="food-footer">
                      <span className="price">₹{item.price} per item</span>
                      {quantity > 0 ? (
                        <div className="quantity-controls">
                          <button 
                            className="quantity-btn"
                            onClick={() => handleQuantityChange(item.id, -1)}
                          >
                            <IonIcon icon={removeCircleOutline} />
                          </button>
                          <span className="quantity">{quantity}</span>
                          <button 
                            className="quantity-btn"
                            onClick={() => handleQuantityChange(item.id, 1)}
                          >
                            <IonIcon icon={addCircleOutline} />
                          </button>
                        </div>
                      ) : (
                        <button 
                          className="add-btn"
                          onClick={() => handleAddToCart(item)}
                        >
                          <IonIcon icon={addCircleOutline} />
                          Add
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default CanteenMenu;
