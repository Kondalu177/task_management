import {
  Alert,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Picker } from '@react-native-picker/picker';
import { Button, TextInput } from 'react-native-paper';
import { useFormik } from 'formik';
import { taskValidationSchema } from '../Validations/TaskValidation';
import { db } from '../Services/FirebaseConfig';
import { collection, addDoc, updateDoc, doc } from 'firebase/firestore';
import { getAuth } from '@firebase/auth';
import { useSelector } from 'react-redux';

const generateCustomId = () => {
  const chars =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < 7; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};
const AddTask = () => {
  // Redux change reducer and selector
  const isDayMode = useSelector(state => state.theme.isDayMode);
  const navigation = useNavigation();
  const route = useRoute();
  const editTask = route.params?.task;
  console.log(editTask);

  const formik = useFormik({
    initialValues: {
      Title: editTask?.Title || '',
      Start_date: editTask?.Start_date || '',
      Last_date: editTask?.Last_date || '',
      categories: editTask?.categories || '',
      Progress: editTask?.Progress || '',
      Priority: editTask?.Priority || '',
      Description: editTask?.Description || '',
    },
    validationSchema: taskValidationSchema,
    enableReinitialize: true, // allows initialValues to be set after mount
    onSubmit: async (values, { resetForm }) => {
      console.log(values);

      try {
        if (editTask) {
          // Update task
          const taskRef = doc(db, 'tasks', editTask.id);
          await updateDoc(taskRef, {
            ...values,
            updatedAt: new Date().toISOString(),
          });
          Alert.alert('Success', 'Task updated successfully!');
        } else {
          // Add new task
          const auth = getAuth();
          const currentUser = auth.currentUser;
          await addDoc(collection(db, 'tasks'), {
            ...values,
            Task_id: generateCustomId(),
            createdAt: new Date().toISOString(),
            userId: currentUser.uid,
          });
          Alert.alert('Success', 'Task added successfully!');
        }

        resetForm();
        navigation.navigate('Tabs', { index: 1 });
      } catch (error) {
        console.error('Error adding task:', error);
        Alert.alert('Error', 'Something went wrong while adding the task.');
      }
    },
  });

  const [selectedcategories, setSelectedcategories] = useState();
  const [selectedpriority, setSelectedpriority] = useState();
  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    setFieldValue,
  } = formik;

  return (
    <ImageBackground
      source={
        isDayMode ? require('../assets/bg.png') : require('../assets/night.png')
      }
      style={{ flex: 1 }}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View className=" flex-row mt-9 ml-5 mb-6">
          <View className="flex-1 pt-[15px] flex-row items-center ">
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('Tabs', { index: 1 });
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
          <View className="ml-4 mt-2">
            <Text
              className={`font-bold text-[27px] ${
                isDayMode ? 'text-[#24252C]' : 'text-white'
              }`}
            >
              {editTask ? 'Update Task' : 'Create Task'}
            </Text>
          </View>
          <View className="flex-1 flex-row justify-end items-center mr-5 position-relative"></View>
        </View>
        <View className="mr-4 ml-4 mb-4 pt-[10px]">
          <TextInput
            label="Task Title"
            mode="flat"
            outlineColor="#2567E8"
            activeUnderlineColor="#2567E8"
            value={values.Title}
            onChangeText={handleChange('Title')}
            onBlur={handleBlur('Title')}
            error={touched.Title && !!errors.Title}
            style={{ backgroundColor: 'white' }}
            theme={{ colors: { background: 'white' } }}
          />
          {touched.Title && errors.Title && (
            <Text style={{ color: 'red' }}>{errors.Title}</Text>
          )}
        </View>
        <View className="mr-4 ml-4 mb-4">
          <TextInput
            label="Start Date"
            mode="flat"
            placeholder="DD-MM-YYYY"
            outlineColor="#2567E8"
            activeUnderlineColor="#2567E8"
            value={values.Start_date}
            onChangeText={handleChange('Start_date')}
            onBlur={handleBlur('Start_date')}
            error={touched.Start_date && !!errors.Start_date}
            left={<TextInput.Icon icon="calendar" />}
            style={{ backgroundColor: 'white' }}
            theme={{ colors: { background: 'white' } }}
          />
          {touched.Start_date && errors.Start_date && (
            <Text className="text-red-600 mt-1 text-[14px]">
              {errors.Start_date}
            </Text>
          )}
        </View>
        <View className="mr-4 ml-4 mb-4">
          <TextInput
            label="Last Date"
            mode="flat"
            placeholder="DD-MM-YYYY"
            outlineColor="#2567E8"
            activeUnderlineColor="#2567E8"
            value={values.Last_date}
            onChangeText={handleChange('Last_date')}
            onBlur={handleBlur('Last_date')}
            error={touched.Last_date && !!errors.Last_date}
            left={<TextInput.Icon icon="calendar" />}
            style={{ backgroundColor: 'white' }}
            theme={{ colors: { background: 'white' } }}
          />
          {touched.Last_date && errors.Last_date && (
            <Text className="text-red-600 mt-1 text-[14px]">
              {errors.Last_date}
            </Text>
          )}
        </View>
        <View className="mx-4 rounded-lg mb-4 ">
          <Text
            className={`text-[16px] mb-[10px] ${
              isDayMode ? 'text-[#24252C]' : 'text-white'
            }`}
          >
            Task Categories
          </Text>
          <View className="border-[#ccc] border-[0.5px] border-r-[0.5px] rounded-lg overflow-hidden bg-white">
            <Picker
              selectedValue={values.categories}
              onValueChange={value => setFieldValue('categories', value)}
            >
              <Picker.Item label="Select a category" value="" />
              <Picker.Item label="Personal Work" value="Personal" />
              <Picker.Item label="Office Work" value="Office" />
              <Picker.Item label="Daily Study" value="Daily" />
            </Picker>
          </View>
          {touched.categories && errors.categories && (
            <Text style={{ color: 'red' }}>{errors.categories}</Text>
          )}
        </View>
        <View className="mx-4 rounded-lg mb-4 ">
          <Text
            className={`text-[16px] mb-[10px] ${
              isDayMode ? 'text-[#24252C]' : 'text-white'
            }`}
          >
            Progress
          </Text>
          <View className="border-[#ccc] border-[0.5px] border-r-[0.5px] rounded-lg overflow-hidden bg-white">
            <Picker
              selectedValue={values.Progress}
              onValueChange={value => setFieldValue('Progress', value)}
            >
              <Picker.Item label="Select a category" value="" />
              <Picker.Item label="To DO" value="todo" />
              <Picker.Item label="In Progress" value="inprogress" />
              <Picker.Item label="Completed" value="completed" />
            </Picker>
          </View>
          {touched.Progress && errors.Progress && (
            <Text style={{ color: 'red' }}>{errors.Progress}</Text>
          )}
        </View>
        <View className="mx-4 rounded-lg mb-4 ">
          <Text
            className={`text-[16px] mb-[10px] ${
              isDayMode ? 'text-[#24252C]' : 'text-white'
            }`}
          >
            Priority
          </Text>
          <View className="border-[#ccc] border-[0.5px] border-r-[0.5px] rounded-lg overflow-hidden bg-white">
            <Picker
              selectedValue={values.Priority}
              onValueChange={value => setFieldValue('Priority', value)}
            >
              <Picker.Item label="Select priority" value="" />
              <Picker.Item label="High" value="High" />
              <Picker.Item label="Medium" value="Medium" />
              <Picker.Item label="Low" value="Low" />
            </Picker>
          </View>
          {touched.Priority && errors.Priority && (
            <Text style={{ color: 'red' }}>{errors.Priority}</Text>
          )}
        </View>
        <View className="ml-4 mr-4 mb-4 ">
          <Text
            className={`text-[16px] mb-[10px] ${
              isDayMode ? 'text-[#24252C]' : 'text-white'
            }`}
          >
            Description:
          </Text>
          <TextInput
            className="border-[#ccc] border-[0.5px] bg-white border-r-[0.5px] rounded-lg h-[100px]"
            mode="flat"
            outlineColor="#2567E8"
            activeUnderlineColor="#2567E8"
            value={values.Description}
            onChangeText={handleChange('Description')}
            onBlur={handleBlur('Description')}
            error={touched.Description && !!errors.Description}
            theme={{ colors: { background: 'white' } }}
            placeholder="Enter your description here..."
            numberOfLines={4}
            multiline={true}
            textAlignVertical="top"
          />
          {touched.Description && errors.Description && (
            <Text className="text-red-600 mt-1 text-[14px]">
              {errors.Description}
            </Text>
          )}
        </View>
        <View className="flex-row justify-center m-4 rounded h-[40px]">
          <Button
            className="w-full"
            mode="contained"
            textColor="#ffffff"
            buttonColor="#724CE4"
            onPress={handleSubmit}
          >
            {editTask ? 'Update Task' : 'Add Task'}
          </Button>
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

export default AddTask;

const styles = StyleSheet.create({});
