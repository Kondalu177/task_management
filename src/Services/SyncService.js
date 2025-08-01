import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { realm } from '../Realm';
import { db } from './Services/FirebaseConfig';
import { setDoc, doc } from 'firebase/firestore';

const SyncService = async () => {
  const offlineUsers = realm.objects('User').filtered('synced == false');

  for (let user of offlineUsers) {
    try {
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        designation: user.designation,
        custom_id: user.custom_id,
        createdAt: user.createdAt,
      });

      // Update local Realm user as synced
      realm.write(() => {
        user.synced = true;
      });

      console.log(`Synced user: ${user.email}`);
    } catch (err) {
      console.log(`Failed to sync ${user.email}`, err.message);
    }
  }
};

export default SyncService;

const styles = StyleSheet.create({});
