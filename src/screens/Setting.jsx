import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import React from 'react';

const Setting = () => {
  return (
    <ImageBackground source={require('../assets/bg.png')} style={{ flex: 1 }}>
      <View>
        <Text>Settings</Text>
      </View>
    </ImageBackground>
  );
};

export default Setting;

const styles = StyleSheet.create({});
