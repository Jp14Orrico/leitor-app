// Stack Navigation da área logada: o Drawer é a tela base e "Detalhes"
// é empilhada por cima (acessível a partir do Início, Favoritos e Perfil).
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AppDrawer from './AppDrawer';
import DetailsScreen from '../screens/DetailsScreen';
import { colors } from '../theme';

const Stack = createNativeStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTintColor: colors.text,
        headerStyle: { backgroundColor: colors.card },
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="Main" component={AppDrawer} options={{ headerShown: false }} />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={{ title: 'Detalhes do post', headerBackTitle: 'Voltar' }}
      />
    </Stack.Navigator>
  );
}
