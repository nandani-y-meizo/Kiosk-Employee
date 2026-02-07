import { IonContent, IonPage } from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { useEffect } from 'react';
import './PunchInSuccess.css';

const PunchInSuccess: React.FC = () => {
  const history = useHistory();

  useEffect(() => {
    // Auto-navigate to canteen menu after 3 seconds
    const timer = setTimeout(() => {
      history.push('/canteen-menu');
    }, 3000);

    return () => clearTimeout(timer);
  }, [history]);

  const handleManualNavigate = () => {
    history.push('/canteen-menu');
  };

  return (
    <IonPage>
      <IonContent fullscreen className="punch-in-success-content">
        <div className="punch-in-container" onClick={handleManualNavigate}>
          {/* Header Text */}
          <div className="header-text">Canteen Punch In required</div>
          
          {/* Success Card */}
          <div className="success-card">
            {/* Green Top Section */}
            <div className="card-header"></div>
            
            {/* Success Circle */}
            <div className="success-circle">
              <div className="checkmark">✓</div>
            </div>
            
            {/* White Bottom Section with Text */}
            <div className="card-content">
              <h2 className="success-title">Punch In Successful</h2>
              <p className="success-message">
                Enjoy your lunch! Fresh meals and quick service await you.
              </p>
              <div className="auto-navigate-text">
                Redirecting to menu... Tap to continue
              </div>
            </div>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default PunchInSuccess;
