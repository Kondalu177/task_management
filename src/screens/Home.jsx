import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { Avatar, MD3Colors, ProgressBar } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
} from 'firebase/firestore';
import { db } from '../Services/FirebaseConfig';
import { getAuth } from 'firebase/auth';
import { scheduleNotification } from '../Services/NotificationService';
import { useSelector } from 'react-redux';
import Profile from './Profile';

const Home = () => {
  // redux select
  const isDayMode = useSelector(state => state.theme.isDayMode);
  const navigation = useNavigation();
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  console.log(tasks);
  console.log(users.name);

  //Total Task
  const totalTasks = tasks?.length || 0;

  const completedTasks =
    tasks?.filter(task => task?.Progress?.toLowerCase() === 'completed')
      ?.length || 0;

  const pendingTasks = totalTasks - completedTasks;
  const totalRate = totalTasks > 0 ? totalTasks / totalTasks : 0;
  const completionRate = totalTasks > 0 ? completedTasks / totalTasks : 0;
  const pendingRate = totalTasks > 0 ? pendingTasks / totalTasks : 0;
  //categories Filter data
  const personalWorkCount =
    tasks?.filter(task => task?.categories === 'Personal')?.length || 0;
  const officeWorkCount =
    tasks?.filter(task => task?.categories === 'Office')?.length || 0;
  const dailyStudyCount =
    tasks?.filter(task => task?.categories === 'Daily')?.length || 0;
  console.log(officeWorkCount, personalWorkCount, dailyStudyCount);

  // Fetch users from Firestore
  const fetchUserAndTasks = async () => {
    try {
      const auth = getAuth();
      const currentUser = auth.currentUser;

      if (!currentUser) {
        console.warn('No user is logged in.');
        return;
      }
      const userRef = doc(db, 'users', currentUser.uid);
      const userSnap = await getDoc(userRef);
      if (userSnap.exists()) {
        setUsers(userSnap.data());
      } else {
        console.warn('User document not found!');
        setUsers([]);
      }
      const tasksRef = collection(db, 'tasks');
      const userTasksQuery = query(
        tasksRef,
        where('userId', '==', currentUser.uid),
      );
      const querySnapshot = await getDocs(userTasksQuery);

      const taskData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
      taskData.forEach(task => {
        scheduleNotification(task);
      });
      setTasks(taskData);
    } catch (error) {
      console.error('Error fetching user and tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserAndTasks();
  }, []);
  return (
    <>
      <ImageBackground
        source={
          isDayMode
            ? require('../assets/bg.png')
            : require('../assets/night.png')
        }
        style={{ flex: 1 }}
      >
        <View className=" flex-row mt-8 ml-4 ">
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('Profile');
            }}
          >
            <Avatar.Image
              size={60}
              source={{ uri: users.image }}
              style={{ zIndex: 1 }} // Add this
            />
          </TouchableOpacity>

          <View className="ml-4 ">
            <Text
              className={`text-[16px] font-normal ${
                isDayMode ? 'text-[#24252C]' : 'text-white'
              }`}
            >
              Hello !
            </Text>
            <Text
              className={`font-bold text-[27px] ${
                isDayMode ? 'text-[#24252C]' : 'text-white'
              }`}
            >
              {users.name}
            </Text>
          </View>
          {/* <View className="flex-1 flex-row justify-end items-center mr-5 position-relative">
            <Icon name="bell" size={30} color="#24252C" />

            {notificationCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  {notificationCount > 99 ? '99+' : notificationCount}
                </Text>
              </View>
            )}
          </View> */}
        </View>
        <View className="flex-row mt-8 ml-4">
          <Text
            className={`font-bold text-[27px] ${
              isDayMode ? 'text-[#24252C]' : 'text-white'
            }`}
          >
            Task Overview
          </Text>
        </View>
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          <View
            className="flex-row mt-4 ml-4 mr-4 p-4 rounded-lg bg-white"
            style={{ elevation: 5 }}
          >
            <View className="bg-[#E7F3FF] p-4 rounded-lg justify-center items-center">
              <Icon
                name="format-list-bulleted-type"
                size={32}
                color="#0087FF"
              />
            </View>
            <View className="ml-4">
              <Text className="text-[#313035] font-bold text-[23px] mb-4">
                Total Tasks
              </Text>
              <ProgressBar
                progress={Math.round(totalRate * 100)}
                color="#0087FF"
              />
            </View>
            <View className="flex-1 flex-row justify-end items-center mr-4">
              <Text className="text-[#313035] font-bold text-[30px]">
                {totalTasks}
              </Text>
            </View>
          </View>
          <View
            className="flex-row mt-4 ml-4 mr-4 p-4 rounded-lg bg-white"
            style={{ elevation: 5 }}
          >
            <View className="bg-[#D8FDDC] p-4 rounded-lg justify-center items-center">
              <Icon name="check-circle" size={32} color="#07B11B" />
            </View>
            <View className="ml-4">
              <Text className="text-[#313035] font-bold text-[23px] mb-4">
                Completed Tasks
              </Text>
              <ProgressBar
                progress={Math.round(completionRate * 100)}
                color="#07B11B"
              />
            </View>
            <View className="flex-1 flex-row justify-end items-center mr-4">
              <Text className="text-[#313035] font-bold text-[30px]">
                {completedTasks}
              </Text>
            </View>
          </View>
          <View
            className="flex-row mt-4 ml-4 mr-4 p-4 rounded-lg bg-white"
            style={{ elevation: 5 }}
          >
            <View className="bg-[#FFDDD9] p-4 rounded-lg justify-center items-center">
              <Icon name="account-clock" size={32} color="#E41903" />
            </View>
            <View className="ml-4">
              <Text className="text-[#313035] font-bold text-[23px] mb-4">
                Pending Tasks
              </Text>
              <ProgressBar
                progress={Math.round(pendingRate * 100)}
                color="#E41903"
              />
            </View>
            <View className="flex-1 flex-row justify-end items-center mr-4">
              <Text className="text-[#313035] font-bold text-[30px]">
                {pendingTasks}
              </Text>
            </View>
          </View>

          <View className="flex-row mt-8 ml-4">
            <Text
              className={`font-bold text-[27px] ${
                isDayMode ? 'text-[#24252C]' : 'text-white'
              }`}
            >
              Task Categories
            </Text>
          </View>
          <View
            className="flex-row mt-8 ml-4 mr-4 p-4 rounded-lg bg-white"
            style={{ elevation: 5 }}
          >
            <View className="bg-[#FFE4F2] p-4 rounded-lg justify-center items-center">
              <Icon name="briefcase" size={32} color="#F478B8" />
            </View>
            <View className="ml-4">
              <Text className="text-[#313035] font-bold text-[23px]">
                Office Work
              </Text>
              <Text className="text-[#6E6A7C] text-[16px] font-normal">
                {officeWorkCount} Tasks
              </Text>
            </View>
          </View>
          <View
            className="flex-row mt-4 ml-4 mr-4 p-4 rounded-lg bg-white"
            style={{ elevation: 5 }}
          >
            <View className="bg-[#EDE4FF] p-4 rounded-lg justify-center items-center">
              <Icon name="shield-account" size={32} color="#9260F4" />
            </View>
            <View className="ml-4">
              <Text className="text-[#313035] font-bold text-[23px]">
                Personal Work
              </Text>
              <Text className="text-[#6E6A7C] text-[16px] font-normal">
                {personalWorkCount} Tasks
              </Text>
            </View>
          </View>
          <View
            className="flex-row mt-4 ml-4 mr-4 p-4 rounded-lg bg-white"
            style={{ elevation: 5 }}
          >
            <View className="bg-[#FFE6D4] p-4 rounded-lg justify-center items-center">
              <Icon name="book-open-variant" size={32} color="#FF9E59" />
            </View>
            <View className="ml-4">
              <Text className="text-[#313035] font-bold text-[23px]">
                Daily Study
              </Text>
              <Text className="text-[#6E6A7C] text-[16px] font-normal">
                {dailyStudyCount} Tasks
              </Text>
            </View>
          </View>
        </ScrollView>
      </ImageBackground>
    </>
  );
};

export default Home;

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    right: -5,
    top: 7,
    backgroundColor: 'red',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
