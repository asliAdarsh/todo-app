import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from '@/styles/style';
import { useTheme } from '@/hooks/useTheme';

const SettingScreen = () => {
  const  {toggleDarkMode}  = useTheme();
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Settings Screen</Text>
      <TouchableOpacity onPress={toggleDarkMode}>
        <Text style={styles.text}>Click</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SettingScreen;