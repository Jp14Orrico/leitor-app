// Drawer Navigation (menu lateral) com ícones: Início, Favoritos, Perfil e Sair
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import DashboardScreen from '../screens/DashboardScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import ProfileScreen from '../screens/ProfileScreen';
import CustomDrawerContent from '../components/CustomDrawerContent';
import { colors } from '../theme';

const Drawer = createDrawerNavigator();

const drawerIcon =
  (name) =>
  ({ color, size }) =>
    <Ionicons name={name} size={size} color={color} />;

export default function AppDrawer() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerTintColor: colors.text,
        headerStyle: { backgroundColor: colors.card },
        drawerActiveTintColor: colors.primary,
        drawerActiveBackgroundColor: colors.primaryLight,
        drawerInactiveTintColor: colors.text,
        drawerLabelStyle: { fontSize: 15, fontWeight: '600' },
      }}
    >
      <Drawer.Screen
        name="Inicio"
        component={DashboardScreen}
        options={{ title: 'Início', drawerIcon: drawerIcon('home-outline') }}
      />
      <Drawer.Screen
        name="Favoritos"
        component={FavoritesScreen}
        options={{ title: 'Favoritos', drawerIcon: drawerIcon('star-outline') }}
      />
      <Drawer.Screen
        name="Perfil"
        component={ProfileScreen}
        options={{ title: 'Perfil', drawerIcon: drawerIcon('person-outline') }}
      />
    </Drawer.Navigator>
  );
}
