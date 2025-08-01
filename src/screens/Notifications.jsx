import {
  ActivityIndicator,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Divider } from 'react-native-paper';
import { db } from '../Services/FirebaseConfig';
import { getAuth } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  where,
} from 'firebase/firestore';
import { useSelector } from 'react-redux';
const Notifications = () => {
  // Redux change reducer and selector
  const isDayMode = useSelector(state => state.theme.isDayMode);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  console.log(notifications);

  const fetchNotifications = async () => {
    const user = getAuth().currentUser;
    if (!user) return;

    try {
      const q = query(
        collection(db, 'notifications'),
        where('userId', '==', user.uid),
      );

      const querySnapshot = await getDocs(q);
      const userNotifications = [];

      querySnapshot.forEach(doc => {
        userNotifications.push({ id: doc.id, ...doc.data() });
      });

      setNotifications(userNotifications);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);
  const formatTime = timestamp => {
    if (!timestamp || !timestamp.seconds) return '';

    const date = new Date(timestamp.seconds * 1000); // Convert to milliseconds
    return date.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };
  return (
    <ImageBackground
      source={
        isDayMode ? require('../assets/bg.png') : require('../assets/night.png')
      }
      style={{ flex: 1 }}
    >
      <View className=" flex-row mt-9 ml-5 mb-6">
        {/* <Avatar.Image size={60} source={require('../assets/image.png')} /> */}
        <View className="flex-1 flex-row items-center ">
          <Icon
            name="arrow-left"
            size={30}
            color={isDayMode ? '#24252C' : '#ffffff'}
          />
        </View>

        <View className="ml-4 ">
          <Text
            className={`font-bold text-[27px] ${
              isDayMode ? 'text-[#24252C]' : 'text-white'
            }`}
          >
            Messages
          </Text>
        </View>
        <View className="flex-1 flex-row justify-end items-center mr-5 position-relative"></View>
      </View>
      <Divider />
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        {loading ? (
          <ActivityIndicator size="large" color="#5F33E1" />
        ) : notifications.length === 0 ? (
          <Text style={styles.noTasks}>No Notification found</Text>
        ) : (
          notifications.map((notification, index) => (
            <View key={index}>
              <View className="flex-row py-4 px-2 pt-4 mt-2 rounded-lg bg-white">
                <View className="bg-[#EAEAFF] px-2 pt-4 rounded-lg justify-center items-center">
                  <Icon
                    name="file-document-outline"
                    size={40}
                    color="#2512FC"
                  />
                </View>
                <View className="ml-2">
                  <View className="flex-row justify-between">
                    <Text className="text-[#313035] font-semibold text-[20px] ">
                      {notification.title}
                    </Text>
                    <Text className="text-[#313035]  font-normal text-[15px] ml-4 ">
                      {formatTime(notification.timestamp)}
                    </Text>
                  </View>
                  <View className="mr-4">
                    <Text className="text-[#313035] font-medium ">
                      {notification.message}
                    </Text>
                  </View>
                </View>
              </View>
              <Divider />
            </View>
          ))
        )}

        {/* <View className="flex-row py-4  px-2 pt-4 rounded-lg bg-white">
          <View className="bg-[#EAEAFF] px-2 pt-4 rounded-lg justify-center items-center">
            <Icon name="file-document-outline" size={40} color="#2512FC" />
          </View>
          <View className=" ml-2">
            <View className="flex-row">
              <Text className="text-[#313035] font-semibold text-[20px] ">
                Expense has been approved!
              </Text>
              <Text className="text-[#313035] font-normal text-[15px] ml-4 ">
                9:00 AM
              </Text>
            </View>
            <View className="mr-4">
              <Text className="text-[#313035] font-medium ">
                Your expense has been been approved by CEO, view expense report
                here
              </Text>
            </View>
          </View>
        </View> */}
        {/* <Divider /> */}
        {/* <View className="flex-row py-4  px-2 pt-4 rounded-lg bg-white">
          <View className="bg-[#EAEAFF] px-2 pt-4 rounded-lg justify-center items-center">
            <Icon name="file-document-outline" size={40} color="#2512FC" />
          </View>
          <View className=" ml-2">
            <View className="flex-row">
              <Text className="text-[#313035] font-semibold text-[20px] ">
                Expense has been approved!
              </Text>
              <Text className="text-[#313035] font-normal text-[15px] ml-4 ">
                9:00 AM
              </Text>
            </View>
            <View className="mr-4">
              <Text className="text-[#313035] font-medium ">
                Your expense has been been approved by CEO, view expense report
                here
              </Text>
            </View>
          </View>
        </View> */}
        {/* <Divider /> */}
        {/* <View className="flex-row py-4  px-2 pt-4 rounded-lg bg-white">
          <View className="bg-[#EAEAFF] px-2 pt-4 rounded-lg justify-center items-center">
            <Icon name="file-document-outline" size={40} color="#2512FC" />
          </View>
          <View className=" ml-2">
            <View className="flex-row">
              <Text className="text-[#313035] font-semibold text-[20px] ">
                Expense has been approved!
              </Text>
              <Text className="text-[#313035] font-normal text-[15px] ml-4 ">
                9:00 AM
              </Text>
            </View>
            <View className="mr-4">
              <Text className="text-[#313035] font-medium ">
                Your expense has been been approved by CEO, view expense report
                here
              </Text>
            </View>
          </View>
        </View> */}
        {/* <Divider /> */}
      </ScrollView>
    </ImageBackground>
  );
};

export default Notifications;

const styles = StyleSheet.create({});
