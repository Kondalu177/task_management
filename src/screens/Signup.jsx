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
import React, { useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useFormik } from 'formik';
import {
  IconButton,
  Avatar,
  TextInput,
  Button,
  Checkbox,
} from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { signupValidationSchema } from '../Validations/AuthValidation';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../Services/FirebaseConfig';
import NetInfo from '@react-native-community/netinfo';
import { UserSchema } from '../realm/schemas/UserSchema';

// Generating Custom id
const generateCustomId = () => {
  const chars =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};
const Signup = () => {
  const Navigation = useNavigation();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      mobile: '',
      designation: '',
      password: '',
      confirmPassword: '',
      agree: false,
    },
    validationSchema: signupValidationSchema,
    onSubmit: async values => {
      const custom_id = generateCustomId();
      const isConnected = await NetInfo.fetch().then(
        state => state.isConnected,
      );
      if (isConnected) {
        try {
          const { user } = await createUserWithEmailAndPassword(
            auth,
            values.email,
            values.password,
          );

          await setDoc(doc(db, 'users', user.uid), {
            uid: user.uid,
            custom_id: custom_id,
            name: values.name,
            email: values.email,
            mobile: values.mobile,
            designation: values.designation,
            createdAt: new Date(),
          });

          Alert.alert('Success', 'Registered successfully!');
          Navigation.navigate('Login');
        } catch (error) {
          Alert.alert('Error', error.message);
          console.error('Signup Error:', error.message);
        }
      } else {
        try {
          const Realm = require('realm');
          const realm = await Realm.open({
            schema: [UserSchema],
            path: 'userRealm',
          });

          realm.write(() => {
            realm.create('User', {
              _id: custom_id,
              name: values.name,
              email: values.email,
              mobile: values.mobile,
              designation: values.designation,
              password: values.password,
              synced: false,
            });
          });

          Alert.alert('Offline', 'Data saved locally. Will sync later.');
          Navigation.navigate('Login');
        } catch (err) {
          console.error('Realm open failed:', err.message);
        }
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
  const toggleShowConfirmPassword = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };
  return (
    <View className="flex-1 bg-white">
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        className="flex-1 bg-white"
      >
        <View className="flex-1 bg-[#724CE4] ">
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
          <Text className="text-[12px] text-[#FFFFFF]  pl-4 mb-10">
            Create an account or log in to explore about our app
          </Text>
          <View className="flex-1 bg-white rounded-t-[20px] pt-[20px]">
            <View className="justify-between items-center mb-2">
              <Text className="text-[35px] text-[#724CE4] font-semibold">
                Sign Up
              </Text>
            </View>
            <View className="mr-4 ml-4 mb-2 pt-[10px]">
              <TextInput
                label="Full Name"
                value={values.name}
                mode="flat"
                outlineColor="#724CE4"
                activeUnderlineColor="#724CE4"
                onChangeText={handleChange('name')}
                onBlur={handleBlur('name')}
                error={touched.name && errors.name}
                left={<TextInput.Icon icon="account" />}
                style={{ backgroundColor: 'white' }}
                theme={{ colors: { background: 'white' } }}
              />
              {touched.name && errors.name && (
                <Text className="text-red-600 mt-1 text-[14px]">
                  {errors.name}
                </Text>
              )}
            </View>
            <View className="mr-4 ml-4 mb-2">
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
            <View className="mr-4 ml-4 mb-2">
              <TextInput
                label="Mobile Number"
                mode="flat"
                outlineColor="#724CE4"
                activeUnderlineColor="#724CE4"
                value={values.mobile}
                onChangeText={handleChange('mobile')}
                onBlur={handleBlur('mobile')}
                error={touched.mobile && errors.mobile}
                left={<TextInput.Icon icon="cellphone" />}
                style={{ backgroundColor: 'white' }}
                theme={{ colors: { background: 'white' } }}
              />
              {touched.mobile && errors.mobile && (
                <Text className="text-red-600 mt-1 text-[14px]">
                  {errors.mobile}
                </Text>
              )}
            </View>
            <View className="mr-4 ml-4 mb-2">
              <TextInput
                label="Designation"
                mode="flat"
                outlineColor="#724CE4"
                activeUnderlineColor="#724CE4"
                value={values.designation}
                onChangeText={handleChange('designation')}
                onBlur={handleBlur('designation')}
                error={touched.designation && errors.designation}
                left={<TextInput.Icon icon="briefcase" />}
                style={{ backgroundColor: 'white' }}
                theme={{ colors: { background: 'white' } }}
              />
              {touched.designation && errors.designation && (
                <Text className="text-red-600 mt-1 text-[14px]">
                  {errors.designation}
                </Text>
              )}
            </View>
            <View className="ml-4 mr-4 mb-2 ">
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
            <View className="ml-4 mr-4 mb-4 ">
              <TextInput
                label="Confirm Password"
                secureTextEntry={!showConfirmPassword}
                mode="flat"
                outlineColor="#724CE4"
                activeUnderlineColor="#724CE4"
                value={values.confirmPassword}
                onChangeText={handleChange('confirmPassword')}
                onBlur={handleBlur('confirmPassword')}
                error={touched.confirmPassword && errors.confirmPassword}
                left={<TextInput.Icon icon="lock-check" />}
                right={
                  <TextInput.Icon
                    icon={showConfirmPassword ? 'eye-off' : 'eye'}
                    onPress={toggleShowConfirmPassword}
                    accessibilityLabel={
                      showConfirmPassword
                        ? 'Hide confirm password'
                        : 'Show confirm password'
                    }
                  />
                }
                style={{ backgroundColor: 'white' }}
                theme={{ colors: { background: 'white' } }}
              />
              {touched.confirmPassword && errors.confirmPassword && (
                <Text className="text-red-600 mt-1 text-[14px]">
                  {errors.confirmPassword}
                </Text>
              )}
            </View>

            <View className="flex-row items-center justify-between w-full pb-1">
              <View className="flex-row items-center ml-4">
                <Checkbox
                  status={values.agree ? 'checked' : 'unchecked'}
                  onPress={() => setFieldValue('agree', !values.agree)}
                />
                <Text className="ml-2">Terms & Conditions</Text>
              </View>
            </View>
            {touched.agree && errors.agree && (
              <Text className="text-red-600 ml-5 text-[14px]">
                {errors.agree}
              </Text>
            )}
            <View className="flex-row justify-center m-4 rounded-full h-[40px]">
              <Button
                className="w-full"
                mode="contained"
                textColor="#ffffff"
                buttonColor="#724CE4"
                onPress={() => handleSubmit()}
              >
                Sign Up
              </Button>
            </View>
          </View>
          <View className="flex-row justify-center bg-white  items-center pb-3">
            <Text className="text-[16px] text-[#000000] font-semibold">
              Already have an account?
            </Text>

            <TouchableOpacity onPress={() => Navigation.navigate('Login')}>
              <Text className="text-[16px] text-[#724CE4] font-semibold ml-2">
                Log In
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default Signup;

const styles = StyleSheet.create({
  scrollViewContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
});
