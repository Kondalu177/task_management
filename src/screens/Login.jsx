import {
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { IconButton, Avatar, TextInput, Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useFormik } from 'formik';
import { loginValidationSchema } from '../Validations/AuthValidation';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db, auth } from '../Services/FirebaseConfig';
import { signInWithEmailAndPassword } from 'firebase/auth';

const Login = () => {
  const Navigation = useNavigation();
  const [showPassword, setShowPassword] = useState(false);
  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: loginValidationSchema,
    onSubmit: async values => {
      try {
        const userCredential = await signInWithEmailAndPassword(
          auth,
          values.email,
          values.password,
        );
        console.log('Login place');
        const user = userCredential.user;
        Alert.alert('Login successful!');
        Navigation.navigate('Tabs');
        formik.resetForm();
      } catch (error) {
        // console.error('Login error: Login Failed');
        Alert.alert('Login failed', 'Invalid email or password.');
        formik.resetForm();
      }
    },
  });

  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    setFieldValue,
  } = formik;
  // Password Toggling
  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };
  return (
    <View className="flex-1 bg-white">
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1  bg-[#724CE4] ">
          <View className="flex-row items-center pt-[40px] pb-[10px]">
            <Image
              className="w-[50px] h-[50px] rounded-full mb-[10px] ml-4"
              source={require('../assets/logo.png')}
              alt="logo"
            />
            <Text className="text-[30px] font-semibold text-[#FFFFFF] mb-2 pl-4">
              GetDone
            </Text>
          </View>
          <Text className="text-[30px] font-semibold  text-[#FFFFFF] mb-2 pl-4">
            Get Started now
          </Text>
          <Text className="text-[12px] text-[#FFFFFF]  pl-4 mb-3">
            Create an account or log in to explore about our app
          </Text>
          <Image
            className="w-full h-[200px] mb-[10px] justify-center items-center mx-auto"
            source={require('../assets/taskm.png')}
            alt="task management image"
          />
          <View className="flex-1 bg-white rounded-t-[20px] pt-[30px]">
            <View className="justify-between items-center mt-4 ">
              <Text className="text-[35px] text-[#724CE4] font-semibold">
                Login
              </Text>
            </View>
            <View className="mx-4 pt-[30px]">
              <TextInput
                label="Email"
                mode="flat"
                outlineColor="#724CE4"
                activeUnderlineColor="#724CE4"
                value={values.email}
                onChangeText={handleChange('email')}
                onBlur={handleBlur('email')}
                error={touched.email && errors.email}
                left={<TextInput.Icon icon="email" />}
                style={{ backgroundColor: 'white' }}
                theme={{ colors: { background: 'white' } }}
              />
              {touched.email && errors.email && (
                <Text className="text-red-600 mt-1 text-[14px]">
                  {errors.email}
                </Text>
              )}
            </View>
            <View className="m-4">
              <TextInput
                label="Password"
                secureTextEntry={!showPassword}
                mode="flat"
                outlineColor="#724CE4"
                activeUnderlineColor="#724CE4"
                value={values.password}
                onChangeText={handleChange('password')}
                onBlur={handleBlur('password')}
                error={touched.password && errors.password}
                left={<TextInput.Icon icon="lock" />}
                right={
                  <TextInput.Icon
                    icon={showPassword ? 'eye-off' : 'eye'}
                    onPress={toggleShowPassword}
                    accessibilityLabel={
                      showPassword
                        ? 'Hide confirm password'
                        : 'Show confirm password'
                    }
                  />
                }
                style={{ backgroundColor: 'white' }}
                theme={{ colors: { background: 'white' } }}
              />
              {touched.password && errors.password && (
                <Text className="text-red-600 mt-1 text-[14px]">
                  {errors.password}
                </Text>
              )}
            </View>
            <View className="flex-row justify-end mr-5">
              <Text className="text-[16px] text-[#724CE4] font-semibold">
                Forgot Password ?
              </Text>
            </View>
            <View className="flex-row justify-center m-4 rounded-full h-[40px]">
              <Button
                className="w-full"
                mode="contained"
                textColor="#ffffff"
                buttonColor="#724CE4"
                onPress={() => handleSubmit()}
              >
                Log In
              </Button>
            </View>
          </View>
          <View className="flex-row justify-center bg-white items-center pt-3 ">
            <Text className="text-[16px] text-[#000000] font-semibold">
              Don't have an account?
            </Text>

            <TouchableOpacity onPress={() => Navigation.navigate('Signup')}>
              <Text className="text-[16px] text-[#724CE4] font-semibold ml-2">
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  scrollViewContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
});
