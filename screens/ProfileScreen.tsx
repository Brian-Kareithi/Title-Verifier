import { Feather, Ionicons, MaterialIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View
} from 'react-native';

export default function SettingsScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  
  // Mock user data for frontend demonstration
  const [user, setUser] = useState({
    displayName: 'John Doe',
    email: 'john.doe@example.com',
    photoURL: null
  });
  
  // State for settings
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(colorScheme === 'dark');
  const [helpVisible, setHelpVisible] = useState(false);
  const [loginPromptVisible, setLoginPromptVisible] = useState(false);
  const [deleteAccountVisible, setDeleteAccountVisible] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [promptIntervals] = useState([20000]);
  const [promptIndex, setPromptIndex] = useState(0);

  // Load notification preference from storage
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const notifications = await AsyncStorage.getItem('notificationsEnabled');
        if (notifications !== null) {
          setNotificationsEnabled(JSON.parse(notifications));
        }
        
        // Load mock user data
        const userData = await AsyncStorage.getItem('mockUser');
        if (userData) {
          setUser(JSON.parse(userData));
        }
      } catch (error) {
        console.error('Error loading settings:', error);
      }
    };

    loadSettings();
  }, []);

  // Save notification preference to storage
  useEffect(() => {
    const saveNotificationSetting = async () => {
      try {
        await AsyncStorage.setItem(
          'notificationsEnabled',
          JSON.stringify(notificationsEnabled)
        );
      } catch (error) {
        console.error('Error saving notification setting:', error);
      }
    };

    saveNotificationSetting();
  }, [notificationsEnabled]);

  // Handle dark mode change
  useEffect(() => {
    // You would typically implement your theme context/provider here
    // For this example, we'll just log the change
    console.log('Dark mode:', darkModeEnabled ? 'enabled' : 'disabled');
  }, [darkModeEnabled]);

  // Handle login prompt
  useEffect(() => {
    const checkAndShowPrompt = async () => {
      if (user) return; // Don't show if already logged in

      try {
        const promptShown = await AsyncStorage.getItem('signupPromptShown');
        if (!promptShown) {
          const timeout = promptIntervals[promptIndex] || 120000;
          const timer = setTimeout(() => {
            setLoginPromptVisible(true);
            setPromptIndex((i) => Math.min(i + 1, promptIntervals.length - 1));
            AsyncStorage.setItem('signupPromptShown', 'true');
          }, timeout);
          return () => clearTimeout(timer);
        }
      } catch (error) {
        console.error('Error checking prompt status:', error);
      }
    };

    checkAndShowPrompt();
  }, [user]);

  const handleSignOut = async () => {
    try {
      // Clear mock user data
      await AsyncStorage.removeItem('mockUser');
      setUser(null);
      Alert.alert('Success', 'You have been signed out.');
    } catch (error) {
      console.error('Error signing out:', error);
      Alert.alert('Error', 'Failed to sign out. Please try again.');
    }
  };

  const handleLogin = async () => {
    // Create mock user data
    const mockUser = {
      displayName: 'John Doe',
      email: 'john.doe@example.com',
      photoURL: null
    };
    
    try {
      await AsyncStorage.setItem('mockUser', JSON.stringify(mockUser));
      setUser(mockUser);
      router.push('/');
    } catch (error) {
      console.error('Error logging in:', error);
      Alert.alert('Error', 'Failed to login. Please try again.');
    }
  };

  const handleDeleteAccount = async () => {
    setIsDeleting(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Clear user data
      await AsyncStorage.removeItem('mockUser');
      setUser(null);
      setDeleteAccountVisible(false);
      setCurrentPassword('');
      
      Alert.alert('Success', 'Your account has been deleted (demo).');
      router.replace('/');
    } catch (error) {
      console.error('Error deleting account:', error);
      Alert.alert('Error', 'Failed to delete account. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={[
      styles.container,
      darkModeEnabled && styles.darkContainer
    ]}>
      {/* Profile Section */}
      <View style={styles.avatarWrapper}>
        <Image
          source={user?.photoURL ? { uri: user.photoURL } : require('./assets/avatar.jpeg')}
          style={styles.avatar}
        />
        {user ? (
          <>
            <Text style={[
              styles.profileName,
              darkModeEnabled && styles.darkTitleText
            ]}>
              Hello, {user.displayName || user.email?.split('@')[0] || 'User'}
            </Text>
            <Text style={[styles.subText, darkModeEnabled && styles.darkSubText]}>
              {user.email}
            </Text>
            <TouchableOpacity
              style={[styles.loginBtn, styles.logoutBtn]}
              onPress={handleSignOut}
            >
              <Text style={styles.loginLink}>Sign Out</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <Text style={[
              styles.profileName,
              darkModeEnabled && styles.darkTitleText
            ]}>
              Guest User
            </Text>
            <TouchableOpacity
              style={styles.loginBtn}
              onPress={handleLogin}
            >
              <Text style={styles.loginLink}>Login / Register</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      {/* Toggle Settings */}
      {[
        {
          icon: 'notifications-outline',
          title: 'Notifications',
          description: 'Enable app notifications and alerts',
          value: notificationsEnabled,
          onChange: setNotificationsEnabled,
        },
        {
          icon: 'moon-outline',
          title: 'Dark Mode',
          description: 'Toggle between light and dark theme',
          value: darkModeEnabled,
          onChange: setDarkModeEnabled,
        },
      ].map((item, i) => (
        <View key={i} style={[
          styles.settingItem,
          darkModeEnabled && styles.darkSettingItem
        ]}>
          <Ionicons 
            name={item.icon as any} 
            size={28} 
            color={darkModeEnabled ? '#818cf8' : '#3B82F6'} 
          />
          <View style={styles.settingInfo}>
            <Text style={[
              styles.titleText,
              darkModeEnabled && styles.darkTitleText
            ]}>
              {item.title}
            </Text>
            <Text style={[
              styles.subText,
              darkModeEnabled && styles.darkSubText
            ]}>
              {item.description}
            </Text>
          </View>
          <Switch
            value={item.value}
            onValueChange={item.onChange}
            trackColor={{ false: '#E5E7EB', true: '#3B82F6' }}
            thumbColor={item.value ? '#fff' : '#f4f3f4'}
          />
        </View>
      ))}

      {/* Help Section */}
      <TouchableOpacity
        style={[
          styles.settingItem,
          darkModeEnabled && styles.darkSettingItem
        ]}
        onPress={() => setHelpVisible(true)}
      >
        <MaterialIcons 
          name="help-outline" 
          size={28} 
          color={darkModeEnabled ? '#818cf8' : '#3B82F6'} 
        />
        <View style={styles.settingInfo}>
          <Text style={[
            styles.titleText,
            darkModeEnabled && styles.darkTitleText
          ]}>
            Help & Support
          </Text>
          <Text style={[
            styles.subText,
            darkModeEnabled && styles.darkSubText
          ]}>
            Get help or send feedback
          </Text>
        </View>
      </TouchableOpacity>

      {/* Additional Options */}
      {[
        {
          label: 'Account Recovery',
          icon: 'refresh-cw',
          description: 'Recover your account data',
        },
        {
          label: 'Terms of Service',
          icon: 'file-text',
          description: 'View our terms and conditions',
        },
        {
          label: 'Privacy Policy',
          icon: 'shield',
          description: 'Learn how we handle your data',
        },
      ].map((item, i) => (
        <TouchableOpacity 
          key={i} 
          style={[
            styles.optionItem,
            darkModeEnabled && styles.darkOptionItem
          ]}
        >
          <Feather 
            name={item.icon as any} 
            size={20} 
            color={darkModeEnabled ? '#818cf8' : '#3B82F6'} 
          />
          <View style={{ marginLeft: 12 }}>
            <Text style={[
              styles.titleText,
              darkModeEnabled && styles.darkTitleText
            ]}>
              {item.label}
            </Text>
            <Text style={[
              styles.subText,
              darkModeEnabled && styles.darkSubText
            ]}>
              {item.description}
            </Text>
          </View>
        </TouchableOpacity>
      ))}

      {/* Danger Zone - Only show if logged in */}
      {user && (
        <TouchableOpacity 
          style={[
            styles.deleteAccount,
            darkModeEnabled && styles.darkDeleteAccount
          ]}
          onPress={() => setDeleteAccountVisible(true)}
        >
          <Feather name="trash-2" size={20} color="red" />
          <Text style={styles.deleteText}>Delete Account</Text>
        </TouchableOpacity>
      )}

      <View style={{ height: 60 }} />

      {/* Help Modal */}
      <Modal visible={helpVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={[
            styles.modalContent,
            darkModeEnabled && styles.darkModalContent
          ]}>
            <Text style={[
              styles.modalTitle,
              darkModeEnabled && styles.darkTitleText
            ]}>
              Help Center
            </Text>
            {[
              {
                q: 'How do I change my account settings?',
                a: 'Navigate to the settings page to update your preferences.',
              },
              {
                q: 'Where can I find my saved data?',
                a: 'Your saved data is available in the "My Data" section.',
              },
              {
                q: 'How do I contact customer support?',
                a: 'Use the contact form below to reach our support team.',
              },
            ].map((faq, i) => (
              <View key={i} style={{ marginBottom: 12 }}>
                <Text style={[
                  styles.faqQ,
                  darkModeEnabled && styles.darkTitleText
                ]}>
                  {faq.q}
                </Text>
                <Text style={[
                  styles.faqA,
                  darkModeEnabled && styles.darkSubText
                ]}>
                  {faq.a}
                </Text>
              </View>
            ))}
            <TouchableOpacity style={styles.contactButton}>
              <Text style={styles.contactText}>Contact Support</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.modalClose}
              onPress={() => setHelpVisible(false)}
            >
              <Text style={[
                styles.modalCloseText,
                darkModeEnabled && { color: '#818cf8' }
              ]}>
                Close
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Login Prompt Modal */}
      <Modal visible={loginPromptVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[
            styles.modalContent,
            darkModeEnabled && styles.darkModalContent
          ]}>
            <Text style={[
              styles.modalTitle,
              darkModeEnabled && styles.darkTitleText
            ]}>
              Get Full Access
            </Text>
            <Text style={[
              styles.modalText,
              darkModeEnabled && styles.darkSubText
            ]}>
              Create an account or login to access all features and save your preferences.
            </Text>
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={styles.promptButton}
                onPress={() => {
                  setLoginPromptVisible(false);
                  handleLogin();
                }}
              >
                <Text style={styles.buttonText}>Continue</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.promptButton, styles.promptSecondary]}
                onPress={() => setLoginPromptVisible(false)}
              >
                <Text style={[styles.buttonText, { color: '#3B82F6' }]}>
                  Maybe Later
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Delete Account Modal */}
      <Modal visible={deleteAccountVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[
            styles.modalContent,
            darkModeEnabled && styles.darkModalContent
          ]}>
            <Text style={[
              styles.modalTitle,
              darkModeEnabled && styles.darkTitleText
            ]}>
              Delete Your Account
            </Text>
            <Text style={[
              styles.modalText,
              darkModeEnabled && styles.darkSubText
            ]}>
              This action cannot be undone. All your data will be permanently deleted.
            </Text>
            
            <Text style={[
              styles.titleText,
              { marginBottom: 8 },
              darkModeEnabled && styles.darkTitleText
            ]}>
              Enter your password to confirm:
            </Text>
            
            <TextInput
              style={[
                styles.input,
                darkModeEnabled && styles.darkInput
              ]}
              placeholder="Current password"
              placeholderTextColor={darkModeEnabled ? '#9CA3AF' : '#6B7280'}
              secureTextEntry
              value={currentPassword}
              onChangeText={setCurrentPassword}
              autoCapitalize="none"
            />
            
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={[styles.promptButton, { backgroundColor: 'red' }]}
                onPress={handleDeleteAccount}
                disabled={isDeleting || !currentPassword}
              >
                {isDeleting ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.buttonText}>Delete Account</Text>
                )}
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.promptButton, styles.promptSecondary]}
                onPress={() => setDeleteAccountVisible(false)}
                disabled={isDeleting}
              >
                <Text style={[styles.buttonText, { color: '#3B82F6' }]}>
                  Cancel
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    backgroundColor: '#fff', 
    padding: 16,
    paddingTop: 24,
  },
  darkContainer: {
    backgroundColor: '#1F2937',
  },
  avatarWrapper: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatar: { 
    width: 100, 
    height: 100, 
    borderRadius: 50, 
    backgroundColor: '#E5E7EB',
    marginBottom: 12,
  },
  profileName: {
    fontSize: 20,
    color: '#1F2937',
    marginTop: 8,
    fontWeight: '600',
  },
  loginBtn: { 
    marginTop: 12,
    padding: 8,
    backgroundColor: '#3B82F6',
    borderRadius: 8,
    width: '60%',
    alignItems: 'center',
  },
  logoutBtn: {
    backgroundColor: '#EF4444',
  },
  loginLink: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: '600' 
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  darkSettingItem: {
    backgroundColor: '#374151',
    borderColor: '#4B5563',
  },
  settingInfo: { 
    flex: 1, 
    marginLeft: 16 
  },
  titleText: { 
    fontSize: 16, 
    color: '#1F2937', 
    fontWeight: '600' 
  },
  darkTitleText: {
    color: '#F9FAFB',
  },
  subText: { 
    fontSize: 14, 
    color: '#6B7280', 
    marginTop: 4 
  },
  darkSubText: {
    color: '#9CA3AF',
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    backgroundColor: '#F9FAFB',
  },
  darkOptionItem: {
    backgroundColor: '#374151',
  },
  deleteAccount: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginTop: 24,
    borderWidth: 1,
    borderColor: '#FEE2E2',
    backgroundColor: '#FEF2F2',
  },
  darkDeleteAccount: {
    backgroundColor: '#450A0A',
    borderColor: '#7F1D1D',
  },
  deleteText: {
    marginLeft: 12,
    fontSize: 16,
    color: 'red',
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
  },
  darkModalContent: {
    backgroundColor: '#374151',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 20,
  },
  faqQ: { 
    fontWeight: '600', 
    color: '#1F2937',
    fontSize: 15,
    marginBottom: 4,
  },
  faqA: { 
    color: '#6B7280', 
    fontSize: 14,
    lineHeight: 20,
  },
  contactButton: {
    backgroundColor: '#3B82F6',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 8,
  },
  contactText: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: '600' 
  },
  modalClose: { 
    alignSelf: 'flex-end',
    padding: 8,
  },
  modalCloseText: { 
    color: '#3B82F6', 
    fontSize: 16,
    fontWeight: '600',
  },
  modalText: { 
    fontSize: 16, 
    color: '#6B7280', 
    marginBottom: 24,
    lineHeight: 24,
  },
  buttonRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between',
    gap: 12,
  },
  promptButton: {
    flex: 1,
    padding: 14,
    borderRadius: 8,
    backgroundColor: '#3B82F6',
    alignItems: 'center',
  },
  promptSecondary: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#3B82F6',
  },
  buttonText: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: '600' 
  },
  input: {
    backgroundColor: '#F9FAFB',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 16,
    fontSize: 16,
  },
  darkInput: {
    backgroundColor: '#4B5563',
    borderColor: '#6B7280',
    color: '#F9FAFB',
  },
});