import { IonContent, IonPage, IonButton, IonIcon } from '@ionic/react';
import { copyOutline, fingerPrintOutline } from 'ionicons/icons';
import { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import './LoginPage.css';

const PunchPage: React.FC = () => {
  const history = useHistory();
  const [seconds, setSeconds] = useState(15);
  const sessionCode = 'AQW8Y7';

  useEffect(() => {
    if (seconds === 0) return;
    const timer = setInterval(() => {
      setSeconds((s) => s - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [seconds]);

  const handleSimulateSuccess = () => {
    history.push('/biometric-success');
  };

  // const handleSimulateError = () => {
  //   // TODO: Handle error simulation
  //   console.log('Simulate error');
  // };

  return (
    <IonPage>
      <IonContent fullscreen className="punch-page">
        <div className="punch-container">

         

          {/* Main */}
          <div className="content">

            <h1>Please Punch</h1>
            <p className="subtitle">Use the biometric scanner to authenticate</p>

            {/* Fingerprint */}
            <div className="fingerprint-ring">
              <IonIcon icon={fingerPrintOutline} className="fingerprint-icon" />
            </div>

            {/* Session Card */}
            <div className="session-card">
              <span className="label">SESSION CODE</span>

              <div className="code-row">
                <span className="code">{sessionCode}</span>
                <IonIcon
                  icon={copyOutline}
                  className="copy-icon"
                  onClick={() => navigator.clipboard.writeText(sessionCode)}
                />
              </div>

              <div className="device">
                <span className="dot" />
                Device: BIO-CANTEEN-01
              </div>
            </div>

            {/* Status */}
            <div className="status-pill">
              Waiting for biometric punch…
            </div>

            {/* Timer */}
            <p className="timer">Session expires in {seconds}s</p>

            {/* Demo Controls */}
            <div className="demo">
              <IonButton color="success" fill="solid" onClick={handleSimulateSuccess}>
                Simulate Success
              </IonButton>
              {/* <IonButton color="danger" fill="outline" onClick={handleSimulateError}>
                Simulate Error
              </IonButton> */}
            </div>

          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default PunchPage;
