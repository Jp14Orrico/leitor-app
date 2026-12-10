// Mostra uma mensagem simples funcionando no celular (Alert) e no navegador (window.alert)
import { Alert, Platform } from 'react-native';

export default function notify(title, message) {
  if (Platform.OS === 'web') {
    window.alert(message ? `${title}\n\n${message}` : title);
  } else {
    Alert.alert(title, message);
  }
}
