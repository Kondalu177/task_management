import {
  ActivityIndicator,
  Alert,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { Avatar, Searchbar } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { getAuth } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
} from 'firebase/firestore';
import { db } from '../Services/FirebaseConfig';
import DraggableFlatList from 'react-native-draggable-flatlist';
import { useSelector } from 'react-redux';
const tabs = ['All', 'To Do', 'In Progress', 'Completed'];
const tabStatusMap = {
  All: null,
  'To Do': 'todo',
  'In Progress': 'inprogress',
  Completed: 'completed',
};
const Tasks = () => {
  // Redux change reducer and selector
  const isDayMode = useSelector(state => state.theme.isDayMode);
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('All');
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  console.log(tasks);

  // Fetch users from Firestore
  const fetchUsers = async () => {
    try {
      const auth = getAuth();
      const currentUser = auth.currentUser;

      if (currentUser) {
        console.log('Logged-in UID:', currentUser.uid);

        const tasksRef = collection(db, 'tasks');
        const q = query(tasksRef, where('userId', '==', currentUser.uid));

        const querySnapshot = await getDocs(q);

        console.log('📦 Matched docs count:', querySnapshot.size);

        querySnapshot.forEach(doc => {
          console.log('Task:', doc.id, doc.data());
        });
      } else {
        console.log(' No user logged in');
      }
      if (!currentUser) {
        console.log('No user is logged in.');
        return;
      }
      const tasksRef = collection(db, 'tasks');
      console.log('Logged in user UID:', tasksRef);

      const userTasksQuery = query(
        tasksRef,
        where('userId', '==', currentUser.uid),
      );

      const querySnapshot = await getDocs(userTasksQuery);

      console.log(' Logged-in UID:', userTasksQuery);

      const taskData = [];

      querySnapshot.forEach(doc => {
        console.log('Processing doc:', doc.id, doc.data());
        taskData.push({ id: doc.id, ...doc.data() });
      });

      console.log('Fetched tasks:', taskData);
      setTasks(taskData);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);
  // Combined filter logic: tab + search
  const filteredTasks = tasks.filter(task => {
    const statusToMatch = tabStatusMap[activeTab];
    const matchesTab =
      statusToMatch === null || task.Progress?.toLowerCase() === statusToMatch;
    const matchesSearch = task.Title?.toLowerCase().includes(
      searchQuery.toLowerCase(),
    );
    return matchesTab && matchesSearch;
  });

  // Delete task
  const handleDeleteTask = async Task_id => {
    try {
      await deleteDoc(doc(db, 'tasks', Task_id));
      // Remove task from local state
      setTasks(prevTasks => prevTasks.filter(task => task.id !== Task_id));
      console.log('Task deleted:', Task_id);
      Alert.alert('Task Deleted Successfully');
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };
  // const renderItem = ({ item, drag, isActive }) => (
  //   <TouchableOpacity
  //     onLongPress={drag}
  //     disabled={isActive}
  //     className="bg-white mx-4 mt-4 rounded-2xl p-4 shadow-sm"
  //     style={{
  //       elevation: 4, // Android elevation
  //       shadowColor: '#000',
  //       shadowOffset: { width: 0, height: 2 },
  //       shadowOpacity: 0.1,
  //       shadowRadius: 4,
  //     }}
  //   >
  //     <View className="flex-row justify-between items-center">
  //       <Text className="text-[18px] text-[#6E6A7C]">{item.categories}</Text>
  //       <View
  //         className={`px-4 py-1 rounded-xl ${getStatusStyle(item.Progress)}`}
  //       >
  //         <Text className={`${getStatusTextStyle(item.Progress)}`}>
  //           {getStatusLabel(item.Progress)}
  //         </Text>
  //       </View>
  //     </View>

  //     <Text className="mt-2 text-[22px] font-bold text-[#313035]">
  //       {item.Title}
  //     </Text>

  //     <View className="flex-row justify-between items-center mt-4">
  //       <View className="flex-row items-center">
  //         <Icon name="clock-time-three" size={24} color="#AB94FF" />
  //         <Text className="ml-2 text-[18px] text-[#AB94FF]">
  //           {item.Last_date}
  //         </Text>
  //       </View>

  //       <View
  //         className={`px-3 py-1 rounded-xl ${getPriorityStyle(item.Priority)}`}
  //       >
  //         <Text className={`${getPriorityTextStyle(item.Priority)}`}>
  //           {item.Priority}
  //         </Text>
  //       </View>

  //       <View className="flex-row items-center space-x-3">
  //         <TouchableOpacity
  //           onPress={() => navigation.navigate('AddTask', { task: item })}
  //         >
  //           <Icon name="square-edit-outline" size={30} color="#0087FF" />
  //         </TouchableOpacity>
  //         <TouchableOpacity>
  //           <Icon name="delete" size={30} color="#FE2200" />
  //         </TouchableOpacity>
  //       </View>
  //     </View>
  //   </TouchableOpacity>
  // );
  return (
    <ImageBackground
      source={
        isDayMode ? require('../assets/bg.png') : require('../assets/night.png')
      }
      style={{ flex: 1 }}
    >
      <View className=" flex-row mt-[40px] ml-5 ">
        {/* <Avatar.Image size={60} source={require('../assets/image.png')} /> */}
        <View className="flex-1 flex-row items-center ">
          <View className="flex-1 flex-row items-center ">
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('Tabs', { index: 0 });
              }}
            >
              <View>
                <Icon
                  name="arrow-left"
                  size={30}
                  color={isDayMode ? '#24252C' : '#ffffff'}
                />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        <View className="ml-4 ">
          <Text
            className={`font-bold text-[27px] ${
              isDayMode ? 'text-[#24252C]' : 'text-white'
            }`}
          >
            Tasks
          </Text>
        </View>
        <View className="flex-1 flex-row justify-end items-center mr-5 position-relative">
          {/* <Icon name="bell" size={30} color="#24252C" />

          {notificationCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {notificationCount > 99 ? '99+' : notificationCount}
              </Text>
            </View>
          )} */}
        </View>
      </View>
      <View className="flex-row items-center mx-4 mt-8">
        <View className="flex-1 mr-2">
          <Searchbar
            placeholder="Search"
            onChangeText={setSearchQuery}
            value={searchQuery}
            style={{ backgroundColor: '#EEE9FF' }}
          />
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate('AddTask')}
          className=" bg-[#EDE8FF] p-2  rounded-2xl justify-center items-center mr-2"
        >
          <Icon name="plus-box-multiple" size={30} color="#5F33E1" />
          <Text className="text-[10px]">Add Task</Text>
        </TouchableOpacity>
      </View>
      <View className="flex-row items-center ml-4 mt-6 mr-5">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollViewContent}
        >
          <View className="flex-row px-4 mt-4">
            {tabs.map(tab => (
              <TouchableOpacity
                key={tab}
                onPress={() => setActiveTab(tab)}
                className={`rounded-2xl py-2 px-7 mr-3 ${
                  activeTab === tab ? 'bg-[#5F33E1]' : 'bg-[#EDE8FF]'
                }`}
              >
                <Text
                  className={`text-[20px] font-bold ${
                    activeTab === tab ? 'text-white' : 'text-[#5F33E1]'
                  }`}
                  style={{ elevation: 8 }}
                >
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#5F33E1" />
      ) : filteredTasks.length === 0 ? (
        <Text style={styles.noTasks}>No tasks found</Text>
      ) : (
        // <ScrollView
        //   contentContainerStyle={styles.container}
        //   keyboardShouldPersistTaps="handled"
        // >
        <View className="flex-1 mt-2">
          <DraggableFlatList
            data={filteredTasks}
            onDragEnd={({ data }) => setTasks(data)}
            keyExtractor={(item, index) => item.id || index.toString()}
            renderItem={({ item, drag, isActive }) => (
              <TouchableOpacity
                onLongPress={drag}
                disabled={isActive}
                className="bg-white mx-4 mt-4 rounded-2xl p-4 shadow-md"
                style={{
                  elevation: 4, // Android elevation
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 4,
                }}
              >
                <View className="flex-row justify-between items-center">
                  <Text className="text-[18px] text-[#6E6A7C]">
                    {item.categories}
                  </Text>
                  <View
                    className={`px-4 py-1 rounded-xl ${getStatusStyle(
                      item.Progress,
                    )}`}
                  >
                    <Text className={`${getStatusTextStyle(item.Progress)}`}>
                      {getStatusLabel(item.Progress)}
                    </Text>
                  </View>
                </View>

                <Text className="mt-2 text-[22px] font-bold text-[#313035]">
                  {item.Title}
                </Text>

                <View className="flex-row justify-between items-center mt-4">
                  <View className="flex-row items-center">
                    <Icon name="clock-time-three" size={24} color="#AB94FF" />
                    <Text className="ml-2 text-[18px] text-[#AB94FF]">
                      {item.Last_date}
                    </Text>
                  </View>

                  <View
                    className={`px-3 py-1 rounded-xl ${getPriorityStyle(
                      item.Priority,
                    )}`}
                  >
                    <Text className={`${getPriorityTextStyle(item.Priority)}`}>
                      {item.Priority}
                    </Text>
                  </View>

                  <View className="flex-row items-center space-x-3">
                    <TouchableOpacity
                      onPress={() =>
                        navigation.navigate('AddTask', { task: item })
                      }
                    >
                      <Icon
                        name="square-edit-outline"
                        size={30}
                        color="#0087FF"
                      />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handleDeleteTask(item.id)}>
                      <Icon name="delete" size={30} color="#FE2200" />
                    </TouchableOpacity>
                  </View>
                </View>
              </TouchableOpacity>
            )}
            contentContainerStyle={{ paddingBottom: 100 }} // ensure scroll space
          />
        </View>
        // </ScrollView>
      )}
    </ImageBackground>
  );
};

export default Tasks;

// Helpers remain the same, just change them to return Tailwind classes
const getStatusLabel = status => {
  if (status === 'todo') return 'To do';
  if (status === 'inprogress') return 'In Progress';
  if (status === 'completed') return 'Completed';
  return '';
};
const getStatusStyle = status => {
  if (status === 'todo') return 'bg-[#E3F2FF]';
  if (status === 'inprogress') return 'bg-[#fff1e3]';
  if (status === 'completed') return 'bg-[#e3ffe5]';
};
const getStatusTextStyle = status => {
  if (status === 'todo') return 'text-[#0087FF] font-bold';
  if (status === 'inprogress') return 'text-[#ff8c00] font-bold';
  if (status === 'completed') return 'text-[#1b9602] font-bold';
};
const getPriorityStyle = priority => {
  if (priority === 'High') return 'bg-[#ffe3e3]';
  if (priority === 'Medium') return 'bg-[#fff1e3]';
  if (priority === 'Low') return 'bg-[#E3F2FF]';
};
const getPriorityTextStyle = priority => {
  if (priority === 'High') return 'text-[#c90202] font-bold';
  if (priority === 'Medium') return 'text-[#ff8c00] font-bold';
  if (priority === 'Low') return 'text-[#0087FF] font-bold';
};
const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    right: -5,
    top: -3,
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
