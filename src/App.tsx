import { Redirect, Route } from 'react-router-dom';
import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import Home from './pages/Home';
import PunchPage from './pages/LoginPage';
import BiometricSuccess from './pages/BiometricSuccess';
import PunchInSuccess from './pages/PunchInSuccess';
import PunchInRequired from './pages/PunchInRequired';
import TerminalPaired from './pages/TerminalPaired';
import CanteenMenu from './pages/CanteenMenu';
import Cart from './pages/Cart';
import OrderConfirmed from './pages/OrderConfirmed';
import { CartProvider } from './contexts/CartContext';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

/* import '@ionic/react/css/palettes/dark.always.css'; */
/* import '@ionic/react/css/palettes/dark.class.css'; */
import '@ionic/react/css/palettes/dark.system.css';

/* Theme variables */
import './theme/variables.css';

setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <CartProvider>
      <IonReactRouter>
        <IonRouterOutlet>
          <Route exact path="/home">
            <Home />
          </Route>
          <Route exact path="/login">
            <PunchPage />
          </Route>
          <Route exact path="/biometric-success">
            <BiometricSuccess />
          </Route>
          <Route exact path="/punch-in-required">
            <PunchInRequired />
          </Route>
          <Route exact path="/terminal-paired">
            <TerminalPaired />
          </Route>
          <Route exact path="/punch-in-success">
            <PunchInSuccess />
          </Route>
          <Route exact path="/canteen-menu">
            <CanteenMenu />
          </Route>
          <Route exact path="/cart">
            <Cart />
          </Route>
          <Route exact path="/order-confirmed">
            <OrderConfirmed />
          </Route>
          <Route exact path="/">
            <Redirect to="/punch-in-required" />
          </Route>
        </IonRouterOutlet>
      </IonReactRouter>
    </CartProvider>
  </IonApp>
);

export default App;
