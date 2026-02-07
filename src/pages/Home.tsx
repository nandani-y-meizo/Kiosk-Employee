import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonButton } from '@ionic/react';
import { useHistory } from 'react-router-dom';
import ExploreContainer from '../components/ExploreContainer';
import './Home.css';

const Home: React.FC = () => {
  const history = useHistory();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Blank</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Blank</IonTitle>
          </IonToolbar>
        </IonHeader>
        <ExploreContainer />
        <div style={{ padding: '20px', textAlign: 'center' }}>
          <IonButton 
            expand="block" 
            onClick={() => history.push('/punch-in-success')}
            style={{ margin: '20px 0' }}
          >
            View Punch In Success UI
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Home;
