import { Text, View } from 'react-native';

export const Item = () => {
  const title = 'this is an item in a flat list';

  return (
    <>
      <View className={styles.itemContainer}>
        <Text className={styles.itemText}>{title}</Text>
      </View>   
    </>
  );
};

const styles = {
  itemContainer: `bg-yellow-300 h-[60] m-5 p-5 rounded-xl`,
  itemText: `text-xl`,
};
