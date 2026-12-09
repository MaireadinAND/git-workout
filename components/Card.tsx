import { Text, View } from 'react-native';

interface CardProps {
  title?: String
  description?: String;
  image?: Image;
}

export const Card = ({ description, title }: CardProps) => {
  // const title = 'this is a card component';

  return (
    <>
      <View className={styles.cardContainer}>
        <Text className={styles.cardText}>{title}</Text>
        <Text>{description}</Text>
      </View>
    </>
  );
};

const styles = {
  cardContainer: `bg-slate h-[450] m-5 p-5 rounded-xl`,
  cardText: `text-2xl`,
};
