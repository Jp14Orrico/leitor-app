// Decide qual fluxo exibir: carregando sessão, telas de login ou área logada
import { NavigationContainer } from '@react-navigation/native';
import AuthStack from './AuthStack';
import AppStack from './AppStack';
import Loading from '../components/Loading';
import { useAuth } from '../hooks/useAuth';

export default function RootNavigator() {
  const { user, initializing } = useAuth();

  if (initializing) return <Loading message="Verificando sessão..." />;

  return <NavigationContainer>{user ? <AppStack /> : <AuthStack />}</NavigationContainer>;
}
