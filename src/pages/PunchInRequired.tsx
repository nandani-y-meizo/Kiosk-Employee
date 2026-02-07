import { IonContent, IonPage, IonInput, IonButton, IonIcon } from '@ionic/react';
import { arrowBackOutline, linkOutline } from 'ionicons/icons';
import { useHistory } from 'react-router-dom';
import './PunchInRequired.css';

const PunchInRequired: React.FC = () => {
  const history = useHistory();

  const handlePair = () => {
    // TODO: pairing API call
    console.log('Pair terminal');
    history.push('/terminal-paired');
  };

  return (
    <IonPage>
      <IonContent fullscreen className="pair-page">
        <div className="pair-wrapper">
          <div className="pair-card">
            
            {/* Icon */}
            <div className="pair-icon">
              <IonIcon icon={linkOutline} />
            </div>

            {/* Title */}
            <h2 className="pair-title">Pair Terminal</h2>
            <p className="pair-subtitle">
              Enter the pairing code from your admin portal to connect this tablet
            </p>

            {/* Input */}
            <div className="pair-input-group">
              <label>Pairing Code</label>
              <IonInput
                placeholder="A B C 1 2 3"
                className="pair-input"
              />
              <small className="pair-help">
                Get this code from Admin → Terminals → Pairing Code
              </small>
            </div>

            {/* Button */}
            <IonButton
              expand="block"
              className="pair-button"
              onClick={handlePair}
            >
              Pair This Terminal
            </IonButton>

            {/* Back */}
            <div className="pair-back" onClick={() => history.goBack()}>
              <IonIcon icon={arrowBackOutline} />
              <span>Back to Login</span>
            </div>

          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default PunchInRequired;
