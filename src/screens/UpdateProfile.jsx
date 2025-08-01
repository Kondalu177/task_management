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
import { launchImageLibrary } from 'react-native-image-picker';
import { Image } from 'react-native';
import { useFormik } from 'formik';
import { UpdateProfileSchema } from '../Validations/UpdateProfile';
import { getAuth, updateEmail, updatePassword } from 'firebase/auth';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../Services/FirebaseConfig';
import { useSelector } from 'react-redux';
const UpdateProfile = () => {
  // Redux change reducer and selector
  const isDayMode = useSelector(state => state.theme.isDayMode);
  const navigation = useNavigation();
  const route = useRoute();
  const editUsers = route.params?.users;
  console.log(editUsers);
  const formik = useFormik({
    initialValues: {
      name: editUsers?.name || '',
      email: editUsers?.email || '',
      mobile: editUsers?.mobile || '',
      designation: editUsers?.designation || '',
      password: editUsers?.password || '',
      confirmPassword: editUsers?.confirmPassword || '',
    },
    validationSchema: UpdateProfileSchema,
    onSubmit: async values => {
      try {
        const auth = getAuth();
        const currentUser = auth.currentUser;

        if (!currentUser) {
          console.log('No user is logged in.');
          return;
        }

        // Update Firestore user document
        const userRef = doc(db, 'users', currentUser.uid);
        await updateDoc(userRef, {
          name: values.name,
          email: values.email,
          mobile: values.mobile,
          designation: values.designation,
          password: values.password,
          confirmPassword: values.confirmPassword,
          image: imageUri || null,
        });

        // Update Firebase Auth email & password
        if (values.email !== currentUser.email) {
          await updateEmail(currentUser, values.email);
        }

        if (values.password) {
          await updatePassword(currentUser, values.password);
        }

        alert('Profile updated successfully');
        navigation.navigate('Tabs', { index: 3 });
      } catch (error) {
        console.error('Update error:', error);
        alert('Failed to update: ' + error.message);
      }
    },
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [imageUri, setImageUri] = useState(null);

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };
  const toggleShowConfirmPassword = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const pickImage = () => {
    const options = {
      mediaType: 'photo',
      quality: 0.7,
    };

    launchImageLibrary(options, response => {
      if (response.didCancel || response.errorCode) {
        console.log('User cancelled image picker or error occurred');
      } else if (response.assets && response.assets.length > 0) {
        setImageUri(response.assets[0].uri);
      }
    });
  };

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
                navigation.navigate('Tabs', { index: 3 });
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
          <View className="ml-4 ">
            <Text
              className={`font-bold text-[27px] mt-2 ${
                isDayMode ? 'text-[#24252C]' : 'text-white'
              }`}
            >
              Update Profile
            </Text>
          </View>
          <View className="flex-1 flex-row justify-end items-center mr-5 position-relative"></View>
        </View>
        <View className="mr-4 ml-4 mb-2 pt-[10px]">
          <TextInput
            label="Full Name"
            mode="flat"
            outlineColor="#2567E8"
            activeUnderlineColor="#2567E8"
            value={values.name}
            onChangeText={handleChange('name')}
            onBlur={handleBlur('name')}
            error={touched.name && errors.name}
            left={<TextInput.Icon icon="account" />}
            style={{ backgroundColor: 'white' }}
            theme={{ colors: { background: 'white' } }}
          />
          {touched.name && errors.name && (
            <Text className="text-red-600 mt-1 text-[14px]">{errors.name}</Text>
          )}
        </View>
        <View className="mr-4 ml-4 mb-2">
          <TextInput
            label="Email"
            mode="flat"
            outlineColor="#2567E8"
            activeUnderlineColor="#2567E8"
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
            outlineColor="#2567E8"
            activeUnderlineColor="#2567E8"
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
            name="designation"
            mode="flat"
            outlineColor="#2567E8"
            activeUnderlineColor="#2567E8"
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
        {/* Image Upload */}
        <View className="mx-4">
          <Text
            className={`text-[16px] mt-2 mb-[10px] ${
              isDayMode ? 'text-[#24252C]' : 'text-white'
            }`}
          >
            Profile Image
          </Text>
          {imageUri ? (
            <Image
              source={{ uri: imageUri }}
              style={{
                width: '100%',
                height: 250,
                borderRadius: 8,
                marginBottom: 10,
              }}
            />
          ) : (
            <View
              style={{
                width: '100%',
                backgroundColor: '#eee',
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: 8,
                marginBottom: 10,
              }}
            ></View>
          )}
          <Button
            icon="camera"
            mode="outlined"
            onPress={pickImage}
            style={{
              borderColor: isDayMode ? '#724CE4' : '#ffffff',
              marginBottom: 20,
            }}
            textColor={isDayMode ? '#724CE4' : '#ffffff'}
          >
            Upload Image
          </Button>
        </View>
        <View className="ml-4 mr-4 mb-2 ">
          <TextInput
            label="Password"
            secureTextEntry={!showPassword}
            mode="flat"
            outlineColor="#2567E8"
            activeUnderlineColor="#2567E8"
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
            outlineColor="#2567E8"
            activeUnderlineColor="#2567E8"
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

        {/* <View className="flex-row items-center justify-between w-full pb-4">
          <View className="flex-row items-center ml-4">
            <Checkbox
              status={form.agree ? 'checked' : 'unchecked'}
              onPress={() => setForm({ ...form, agree: !form.agree })}
            />
            <Text className="ml-2">Terms & Conditions</Text>
          </View>
          <View className="flex-row justify-end mr-5">
            <Text className="text-[16px] text-[#5978D9] font-semibold">
              Forgot Password ?
            </Text>
          </View>
        </View> */}
        <View className="flex-row justify-center m-4 rounded h-[40px]">
          <Button
            className="w-full"
            mode="contained"
            textColor="#ffffff"
            buttonColor="#724CE4"
            onPress={() => handleSubmit()}
          >
            Update Profile
          </Button>
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

export default UpdateProfile;

const styles = StyleSheet.create({});
