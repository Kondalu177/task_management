import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import React, { useEffect } from 'react';
import './global.css';
import { NavigationContainer } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider } from 'react-redux';
import { store } from './src/reduxtools/store';
import Navigator from './src/Navigation/Navigator';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  scheduleNotification,
  setupNotificationChannel,
} from './src/Services/NotificationService';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../Services/FirebaseConfig';
import NetInfo from '@react-native-community/netinfo';
import { UserSchema } from './src/realm/schemas/UserSchema';


const App = () => {
  useEffect(() => {
    setupNotificationChannel();
    scheduleNotification();
  }, []);

  // useEffect(() => {
  //   const syncRealmToFirebase = async () => {
  //     const isConnected = await NetInfo.fetch().then(
  //       state => state.isConnected,
  //     );
  //     if (!isConnected) return;

  //     try {
  //       const realm = await Realm.open({
  //         schema: [UserSchema],
  //         path: 'userRealm',
  //       });

  //       const unsyncedUsers = realm.objects('User').filtered('synced == false');

  //       for (const user of unsyncedUsers) {
  //         try {
  //           const { user: firebaseUser } = await createUserWithEmailAndPassword(
  //             auth,
  //             user.email,
  //             user.password,
  //           );

  //           await setDoc(doc(db, 'users', firebaseUser.uid), {
  //             uid: firebaseUser.uid,
  //             custom_id: user._id,
  //             name: user.name,
  //             email: user.email,
  //             mobile: user.mobile,
  //             designation: user.designation,
  //             createdAt: new Date(),
  //           });

  //           realm.write(() => {
  //             user.synced = true;
  //           });
  //         } catch (error) {
  //           console.error('Sync error for user:', user.email, error.message);
  //         }
  //       }

  //       realm.close();
  //     } catch (realmErr) {
  //       console.error('Realm open failed:', realmErr.message);
  //     }
  //   };

  //   const unsubscribe = NetInfo.addEventListener(state => {
  //     if (state.isConnected) {
  //       syncRealmToFirebase();
  //     }
  //   });

  //   return () => unsubscribe();
  // }, []);

  return (
    <Provider store={store}>
      <PaperProvider>
        <NavigationContainer>
          {/* <SafeAreaView className="flex-1"> */}

          <KeyboardAvoidingView
            style={{ flex: 1 }}
            // behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          >
            <GestureHandlerRootView style={{ flex: 1 }}>
              {/* <ScrollView
              contentContainerStyle={{ flexGrow: 1 }}
              keyboardShouldPersistTaps="handled"
              className="flex-1"
            > */}
              <Navigator />
              {/* </ScrollView> */}
            </GestureHandlerRootView>
          </KeyboardAvoidingView>
          {/* </SafeAreaView> */}
        </NavigationContainer>
      </PaperProvider>
    </Provider>
  );
};

export default App;

const styles = StyleSheet.create({});
