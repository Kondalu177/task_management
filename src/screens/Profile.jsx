import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Divider } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../Services/FirebaseConfig';
import { getAuth } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { useDispatch, useSelector } from 'react-redux';
import { toggleMode } from '../reduxtools/themeSlice';

const Profile = () => {
  const navigation = useNavigation();
  // const [isDayMode, setIsDayMode] = useState(true);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  // Redux change reducer and selector
  const dispatch = useDispatch();
  const isDayMode = useSelector(state => state.theme.isDayMode);

  const fetchUsers = async () => {
    try {
      const auth = getAuth();
      const currentUser = auth.currentUser;

      if (!currentUser) {
        console.log('No user is logged in.');
        return;
      }

      const userDoc = await getDoc(doc(db, 'users', currentUser.uid));

      if (userDoc.exists()) {
        setUsers({ id: userDoc.id, ...userDoc.data() });
      } else {
        console.log('No user document found');
      }
    } catch (error) {
      console.error('Error fetching current user:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);
  // Day and night theme button
  // const toggleMode = () => {
  //   setIsDayMode(prevMode => !prevMode); // Toggle the state
  // };
  return (
    <>
      <View className="flex-1">
        <ImageBackground
          source={
            isDayMode
              ? require('../assets/bg.png')
              : require('../assets/night.png')
          }
          className="h-[250px]"
        >
          <View className=" flex-row mt-[40px] ml-5 mb-6">
            <View className="flex-1 flex-row items-center ">
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('Tabs', { index: 0 });
                }}
              >
                <View>
                  <Icon name="arrow-left" size={30} color="#24252C" />
                </View>
              </TouchableOpacity>
            </View>
          </View>
          <View className="flex-1 items-center pt-[40px]">
            <Text
              className={`font-bold text-[27px] ${
                isDayMode ? 'text-[#5F33E1]' : 'text-white'
              }`}
            >
              My Profile
            </Text>
          </View>
        </ImageBackground>
        <View
          className={`flex-1 rounded-xl border-t-4  ${
            isDayMode
              ? 'bg-[#eee9fc] border-[#724CE4]'
              : 'bg-[#fffefe] border-[#724CE4]'
          }`}
        >
          <View className="position-relative items-center ">
            <Image
              elevation={8}
              className={`w-[120px] h-[120px] position-absolute top-[-60px] rounded-lg border-4  ${
                isDayMode ? 'border-[#724CE4]' : 'border-[#ffffff]'
              }`}
              source={{ uri: users.image }}
              alt="profile image"
            />
            <Text className="top-[-50px] font-bold text-[#101828] text-[30px]">
              {users.name}
            </Text>
            <Text className="top-[-45px] font-semibold text-[18px] text-[#724CE4]">
              {users.designation}
            </Text>
          </View>
          <View className=" flex-row top-[-30px]">
            <Text className=" ml-6 font-semibold text-[25px] text-[#101828]">
              Contact
            </Text>
            <TouchableOpacity className=" ml-2 justify-center items-center mr-3">
              <Icon
                name="square-edit-outline"
                onPress={() => navigation.navigate('UpdateProfile', { users })}
                size={30}
                color="#724CE4"
              />
            </TouchableOpacity>
          </View>
          <View className="flex-row top-[-20px] ml-5">
            <View className="justify-center items-center">
              <Icon name="email" size={26} color="#101828" />
            </View>
            <Text className="ml-2 font-semibold text-[20px] text-[#101828]">
              {users.email}
            </Text>
          </View>
          <View className=" flex-row top-[-20px] ml-5 mt-3">
            <View className="justify-center items-center">
              <Icon name="cellphone" size={26} color="#101828" />
            </View>
            <Text className="font-semibold ml-2 text-[20px] text-[#101828]">
              +91 {users.mobile}
            </Text>
          </View>

          <View className="justify-between flex-row ">
            <Text className=" ml-6 font-semibold text-[25px] text-[#101828]">
              Theme
            </Text>
            <View className=" ml-2 justify-center items-center mr-7">
              <TouchableOpacity onPress={() => dispatch(toggleMode())}>
                {isDayMode ? (
                  <Icon name="white-balance-sunny" size={30} color="#724CE4" />
                ) : (
                  <Icon name="weather-night" size={30} color="#724CE4" />
                )}
              </TouchableOpacity>

              <Text style={styles.statusText}>
                {isDayMode ? 'Day' : 'Night'}
              </Text>
            </View>
          </View>
          <View className=" flex-row ">
            <Text className=" ml-6 font-semibold text-[25px] text-[#101828]">
              Log Out
            </Text>
            <View className=" ml-2 justify-center items-center mr-3">
              <Icon
                name="logout"
                onPress={() => navigation.navigate('Login')}
                size={30}
                color="#724CE4"
              />
            </View>
          </View>
        </View>
      </View>
    </>
  );
};

export default Profile;

const styles = StyleSheet.create({});
