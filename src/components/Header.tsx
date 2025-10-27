import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Props {
  title: string;
}

const Header = ({ title }: Props) => {
  return (
    <SafeAreaView edges={['top']}>
      <View style={styles.container}>
        <Text style={styles.text}>{title}</Text>
      </View>
    </SafeAreaView>
  );
};
export default memo(Header);

const styles = StyleSheet.create({
  container: {
    height: 32,
    alignItems: 'center',
  },
  text: {
    fontSize: 28,
    fontWeight: 700,
  },
});
