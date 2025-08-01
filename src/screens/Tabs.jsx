import { StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { BottomNavigation } from 'react-native-paper';
import Home from './Home';
import Tasks from './Tasks';
import Setting from './Setting';
import Notifications from './Notifications';
import Profile from './Profile';
import { useRoute } from '@react-navigation/native';
import { useSelector } from 'react-redux';

const Tabs = () => {
  // Redux Day adn night Selector
  const isDayMode = useSelector(state => state.theme.isDayMode);
  const [index, setIndex] = useState(0);
  const route = useRoute();
  useEffect(() => {
    if (route?.params?.index !== undefined) {
      setIndex(route.params.index);
    }
  }, [route?.params?.index]);

  const [routes] = useState([
    {
      key: 'Home',
      title: 'Home',
      focusedIcon: 'home',
      unfocusedIcon: 'home-variant-outline',
    },
    {
      key: 'Tasks',
      title: 'Tasks',
      focusedIcon: 'view-list',
      unfocusedIcon: 'view-list-outline',
    },
    {
      key: 'notifications',
      title: 'Notifications',
      focusedIcon: 'bell',
      unfocusedIcon: 'bell-outline',
    },
    {
      key: 'Settings',
      title: 'Settings',
      focusedIcon: 'cog',
      unfocusedIcon: 'cog-outline',
    },
  ]);
  const renderScene = BottomNavigation.SceneMap({
    Home: Home,
    Tasks: Tasks,
    Settings: Profile,
    notifications: Notifications,
  });
  return (
    <View style={{ flex: 1 }}>
      <BottomNavigation
        navigationState={{ index, routes }}
        onIndexChange={setIndex}
        renderScene={renderScene}
        barStyle={{
          backgroundColor: isDayMode ? '#EEE9FF' : '#24252C',
          paddingBottom: 0,
        }}
        activeColor={isDayMode ? '#5F33E1' : '#BB86FC'}
        inactiveColor={isDayMode ? '#B5A0F3' : '#888'}
      />
    </View>
  );
};

export default Tabs;

const styles = StyleSheet.create({});
