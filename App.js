// Ponto de entrada do app
import 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/hooks/useAuth';
import RootNavigator from './src/navigation/RootNavigator';
import MessageView from './src/components/MessageView';
import { isFirebaseConfigured } from './firebaseConfig';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        {isFirebaseConfigured ? (
          <AuthProvider>
            <RootNavigator />
          </AuthProvider>
        ) : (
          <MessageView
            icon="construct-outline"
            title="Firebase não configurado"
            message={
              'Copie o arquivo .env.example para .env, preencha com as chaves do seu projeto Firebase e reinicie com "npx expo start -c".'
            }
          />
        )}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
