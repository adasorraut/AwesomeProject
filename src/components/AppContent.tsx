import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useGetListFact } from '../hooks/useAnimalQueries';
import Header from './Header';
import { CatFactData } from '../type';

const AppContent = () => {
  const { data } = useGetListFact();

  const renderItem = ({ item }: { item: CatFactData }) => {
    return (
      <View style={styles.item}>
        <Text>{item.fact}</Text>
      </View>
    );
  };

  const renderEmpty = () => {
    return <ActivityIndicator />;
  };

  return (
    <View style={styles.container}>
      <Header title="adaa" />
      <FlatList
        data={data?.data}
        style={styles.list}
        renderItem={renderItem}
        ListEmptyComponent={renderEmpty}
        keyExtractor={item => item.fact}
      />
    </View>
  );
};

export default AppContent;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  item: {
    marginBottom: 16,
  },
  list: {
    marginTop: 24,
  },
});
