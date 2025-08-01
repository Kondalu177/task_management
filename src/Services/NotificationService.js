import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import { getAuth } from 'firebase/auth';
import { collection, addDoc } from 'firebase/firestore';
import { db } from './FirebaseConfig'; // 🔁 update this path accordingly
import PushNotification from 'react-native-push-notification';

// 1. Create Notification Channel (once during app startup)

export const setupNotificationChannel = () => {
  PushNotification.createChannel(
    {
      channelId: 'task-channel', // Must match with channelId in notification config
      channelName: 'Task Reminder Channel',
    },
    created => console.log(`Notification channel created: ${created}`),
  );
};

// 2. Schedule Task Notification ONLY if the due date is TODAY
// 🔔 Schedule a local notification and store it in Firebase
export const scheduleNotification = async task => {
  console.log(task);

  const now = new Date();
  const [day, month, year] = task.Last_date.split('-');
  const dueDate = new Date(`${year}-${month}-${day}`);
  console.log(dueDate);

  const isToday =
    dueDate &&
    dueDate.getFullYear() === now.getFullYear() &&
    dueDate.getMonth() === now.getMonth() &&
    dueDate.getDate() === now.getDate();

  if (isToday) {
    // Set notification time to 10:00 AM today
    // const notifyTime = new Date();
    const notifyTime = new Date(Date.now() + 5000);

    // Ensure time is still in future
    if (notifyTime > now) {
      PushNotification.localNotificationSchedule({
        channelId: 'task-channel',
        title: 'Task Due Reminder',
        message: `Today is the last day to complete: ${task.Title}`,
        date: notifyTime,
        allowWhileIdle: true,
      });

      try {
        await addDoc(collection(db, 'notifications'), {
          userId: task.userId,
          taskId: task.id,
          title: 'Task Due Reminder',
          message: `Today is the last day to complete: ${task.Title}`,
          timestamp: new Date(),
          read: false,
        });
        console.log('Notification saved to Firestore.');
      } catch (error) {
        console.error('Error saving notification:', error);
      }
    } else {
      console.log(
        '10:00 AM has already passed for today. Skipping notification.',
      );
    }
  }
};
