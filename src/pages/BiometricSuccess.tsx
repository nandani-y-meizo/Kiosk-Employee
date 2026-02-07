import { IonContent, IonPage, IonButton, IonIcon } from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { checkmarkCircleOutline, personOutline } from 'ionicons/icons';
import './BiometricSuccess.css';

const BiometricSuccess: React.FC = () => {
  const history = useHistory();

  const handleContinue = () => {
    history.push('/canteen-menu');
  };

  return (
    <IonPage>
      <IonContent fullscreen className="biometric-success-page">
        <div className="success-wrapper">
          <div className="success-content">
            
            {/* Success Icon */}
            <div className="success-icon">
              <IonIcon icon={checkmarkCircleOutline} />
            </div>

            {/* Success Message */}
            <h1 className="success-title">Biometric Verified</h1>
            {/* <p className="success-subtitle">
              Your identity has been successfully authenticated
            </p> */}

            {/* User Info */}
            <div className="user-info">
              <div className="user-avatar">
                <IonIcon icon={personOutline} />
              </div>
              <div className="user-details">
                <h3>John Doe</h3>
                <p>Employee ID: EMP001234</p>
                <p>Department: Operations</p>
              </div>
            </div>

            {/* Authentication Details */}
            <div className="auth-details">
              <div className="detail-item">
                <span className="detail-label">Authentication Method</span>
                <span className="detail-value">Fingerprint</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Verification Time</span>
                <span className="detail-value">2024-02-07 18:21:30</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Terminal ID</span>
                <span className="detail-value">TERM-CANTEEN-02</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Session Code</span>
                <span className="detail-value">AQW8Y7</span>
              </div>
            </div>

            {/* Continue Button */}
            <IonButton
              expand="block"
              className="continue-button"
              onClick={handleContinue}
            >
              Continue to Canteen Menu
            </IonButton>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default BiometricSuccess;
