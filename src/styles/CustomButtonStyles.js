import { StyleSheet, Platform } from 'react-native';

// Si vous souhaitez être plus explicite sur les types, vous pouvez définir les types comme ceci
import { TextStyle, ViewStyle } from 'react-native';

const styles = StyleSheet.create({
    button: {
        width: '100%',
        borderRadius: 8,
        paddingVertical: 15,
        marginBottom: 15,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: Platform.OS === 'android' ? 3 : 0,  // Utilisation conditionnelle d'elevation pour Android
    },
    primary: {
        backgroundColor: '#3498db',
        borderWidth: 0,
    },
    secondary: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: '#3498db',
    },
    text: {
        fontSize: 16,
        fontWeight: '600',
    },
    primaryText: {
        color: '#ffffff',
    },
    secondaryText: {
        color: '#3498db',
    },
});

export default styles;
