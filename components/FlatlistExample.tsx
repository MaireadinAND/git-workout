import { View, FlatList, Text, } from 'react-native';

const DATA = [
  {
    id: 'a',
    title: 'First Item',
  },
  {
    id: 'b',
    title: 'Second Item',
  },
  {
    id: 'c',
    title: 'Third Item',
  },
  {
    id: 'd',
    title: 'Fourth Item',
  },
  {
    id: 'e',
    title: 'Fifth Item',
  },
];

type ItemProps = { title: string };

const Item = ({ title }: ItemProps) => (
  <View className={styles.item}>
    <Text className={styles.title}>{title}</Text>
  </View>
);

const FlatlistExample = () => (
      <FlatList
        data={DATA}
        renderItem={({ item }) => <Item title={item.title} />}
        keyExtractor={(item) => item.id}
      />
);

const styles = {
  container: `flex-1`,
  item: `bg-yellow-100 my-8 mx-16 h-[400] m-5 p-5 rounded-xl`,
  title: `text-lg`,
};

export default FlatlistExample;
