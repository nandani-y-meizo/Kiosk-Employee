import { IonContent, IonPage, IonButton, IonIcon } from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { checkmarkOutline, timeOutline, locationOutline, wifiOutline } from 'ionicons/icons';
import './TerminalPaired.css';

const TerminalPaired: React.FC = () => {
  const history = useHistory();

  const handleContinue = () => {
    history.push('/login');
  };

  return (
    <IonPage>
      <IonContent fullscreen className="terminal-paired-content">
        <div className="paired-wrapper">
          <div className="paired-card">
            
            {/* Success Icon */}
            <div className="success-icon">
              <IonIcon icon={checkmarkOutline} />
            </div>

            {/* Success Message */}
            <h1 className="paired-title">Terminal Paired!</h1>
            <p className="paired-subtitle">
              Your terminal is now connected and ready to use
            </p>

            {/* Terminal Info */}
            <div className="terminal-info">
              <div className="info-item">
                <IonIcon icon={locationOutline} />
                <div className="info-content">
                  <label>Terminal Location</label>
                  <span>Main Cafeteria - Counter 1</span>
                </div>
              </div>

              <div className="info-item">
                <IonIcon icon={timeOutline} />
                <div className="info-content">
                  <label>Paired Time</label>
                  <span>Today at 2:30 PM</span>
                </div>
              </div>

              <div className="info-item">
                <IonIcon icon={wifiOutline} />
                <div className="info-content">
                  <label>Connection Status</label>
                  <span className="status-active">Active</span>
                </div>
              </div>
            </div>

            {/* Continue Button */}
            <IonButton
              expand="block"
              className="continue-button"
              onClick={handleContinue}
            >
              Go To Login Page
            </IonButton>


          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default TerminalPaired;
