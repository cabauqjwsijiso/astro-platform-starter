/**
 * BodyCraft AI - Advanced Fitness App
 * Combines body scanning, AI-powered workouts, and nutrition tracking
 */

import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Alert,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Provider } from 'react-redux';
import { store } from './src/store';
import { useAppDispatch, useAppSelector } from './src/store';
import { loginUser, setUser } from './src/store/slices/userSlice';
import { HomeScreen } from './src/screens/Home/HomeScreen';
import { AuthService } from './src/services/AuthService';

// Login Screen Component
const LoginScreen: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
  const dispatch = useAppDispatch();
  const { isLoading, error } = useAppSelector(state => state.user);
  
  const [email, setEmail] = useState('demo@bodycraft.ai');
  const [password, setPassword] = useState('demo123');

  const handleLogin = async () => {
    try {
      await dispatch(loginUser({ email, password })).unwrap();
      onLogin();
    } catch (error) {
      Alert.alert('Login Failed', 'Please check your credentials and try again.');
    }
  };

  const handleDemoLogin = async () => {
    try {
      const demoUser = await AuthService.login('demo@bodycraft.ai', 'demo123');
      dispatch(setUser(demoUser));
      onLogin();
    } catch (error) {
      console.error('Demo login failed:', error);
    }
  };

  return (
    <LinearGradient
      colors={['#667eea', '#764ba2']}
      style={styles.loginContainer}
    >
      <StatusBar barStyle="light-content" backgroundColor="#667eea" />
      
      <View style={styles.loginContent}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>BodyCraft AI</Text>
          <Text style={styles.logoSubtext}>Your AI Fitness Companion</Text>
        </View>

        <View style={styles.featuresContainer}>
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>📸</Text>
            <Text style={styles.featureText}>3D Body Scanning</Text>
          </View>
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>🤖</Text>
            <Text style={styles.featureText}>AI-Powered Workouts</Text>
          </View>
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>📊</Text>
            <Text style={styles.featureText}>Smart Nutrition Tracking</Text>
          </View>
        </View>

        <View style={styles.loginForm}>
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#B0B8C4"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#B0B8C4"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          
          {error && (
            <Text style={styles.errorText}>{error}</Text>
          )}

          <TouchableOpacity
            style={styles.loginButton}
            onPress={handleLogin}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#667eea" />
            ) : (
              <Text style={styles.loginButtonText}>Sign In</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.demoButton}
            onPress={handleDemoLogin}
            disabled={isLoading}
          >
            <Text style={styles.demoButtonText}>Try Demo Account</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            New to fitness? Our AI will guide you every step of the way!
          </Text>
        </View>
      </View>
    </LinearGradient>
  );
};

// Main App Component
const AppContent: React.FC = () => {
  const { user, isAuthenticated } = useAppSelector(state => state.user);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Initialize app
    const initializeApp = async () => {
      try {
        // Check for existing user session
        const existingUser = await AuthService.getCurrentUser();
        if (existingUser) {
          // User is already logged in
        }
      } catch (error) {
        console.error('App initialization error:', error);
      } finally {
        setIsReady(true);
      }
    };

    initializeApp();
  }, []);

  if (!isReady) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#667eea" />
        <Text style={styles.loadingText}>Initializing BodyCraft AI...</Text>
      </View>
    );
  }

  if (!isAuthenticated || !user) {
    return <LoginScreen onLogin={() => {}} />;
  }

  return <HomeScreen />;
};

// Root App Component with Provider
const App: React.FC = () => {
  return (
    <Provider store={store}>
      <SafeAreaView style={styles.container}>
        <AppContent />
      </SafeAreaView>
    </Provider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: '#6C757D',
  },
  loginContainer: {
    flex: 1,
  },
  loginContent: {
    flex: 1,
    paddingHorizontal: 30,
    paddingTop: 60,
    justifyContent: 'space-between',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  logoSubtext: {
    fontSize: 18,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  featuresContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  featureIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  featureText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  loginForm: {
    marginBottom: 40,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 15,
    fontSize: 16,
    marginBottom: 15,
    color: '#333',
  },
  errorText: {
    color: '#FFE6E6',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 15,
  },
  loginButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    paddingVertical: 15,
    alignItems: 'center',
    marginBottom: 15,
  },
  loginButtonText: {
    color: '#667eea',
    fontSize: 18,
    fontWeight: 'bold',
  },
  demoButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 25,
    paddingVertical: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  demoButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 30,
  },
  footerText: {
    color: '#FFFFFF',
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.8,
    lineHeight: 20,
  },
});

export default App;