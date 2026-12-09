import { SafeAreaContainer } from 'components/SafeAreaContainer';
import './global.css';
import { Card } from 'components/Card';

import { ScrollView } from 'react-native';
import FlatlistExample from 'components/FlatlistExample';

export default function App() {
  return (
    <>
      <SafeAreaContainer>
        {/* <FlatlistExample /> */}
        <ScrollView>
          <Card title={"Card number 1"} description={"desc of card"}/>
          <Card title={"Card B"} description={"This one should be B"}/>
          <Card title={"Card C"} description={"The third card should be C"}/>
          <Card />
          <Card title={"Card E"} description={"The fourth card should be D"}/>
          <Card title={"Card F"} description={"The fifth card should be D"}/>
          <Card title={"Card G"} description={"The sixth card should be D"}/>
          <Card />
          <Card />
          <Card />
        </ScrollView>
      </SafeAreaContainer>
    </>
  );
}

