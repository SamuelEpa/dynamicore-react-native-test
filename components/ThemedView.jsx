import { SafeAreaView } from 'react-native'
import { Colors } from '../constants/Colors'

const ThemedView = ({ style, children, ...props }) => {
 
  return (
    <SafeAreaView
      style={[{ flex: 1, backgroundColor: Colors.background }, style]}
      {...props}
    >
      {children}
    </SafeAreaView>
  )
}

export default ThemedView