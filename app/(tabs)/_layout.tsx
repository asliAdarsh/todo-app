import React from 'react'
import { Tabs } from 'expo-router'
import IonIcons from '@expo/vector-icons/Ionicons'
import { useTheme } from '@/hooks/useTheme'

const TabsLayout = () => {
  const {colors} = useTheme()
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary ,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: 90,
          paddingBottom: 30,
          paddingTop: 10,
        },
        tabBarLabelStyle:{
          fontSize: 14,
          fontWeight: 'bold',
        },
        headerShown: false
      }}>
      <Tabs.Screen 
      name="index" 
      options={{ 
        title: "To-Dos", 
        tabBarIcon: ({color, size}) => (
          <IonIcons name='list' color={color} size={size} />
        ),
      }}
      />
      <Tabs.Screen 
      name="settings" 
      options={{ 
        title: "Settings", 
        tabBarIcon: ({color, size}) => (
          <IonIcons name='settings' color={color} size={size} />
        ),
      }}
      />

    </Tabs>
  )
}

export default TabsLayout