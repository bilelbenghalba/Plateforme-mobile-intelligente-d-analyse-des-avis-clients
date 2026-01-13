import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 20,
        justifyContent: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 30,
        textAlign: 'center',
    },
    stepTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 20,
        textAlign: 'center',
        color: '#555',
    },
    input: {
        height: 50,
        borderColor: '#ddd',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 15,
        marginBottom: 15,
        fontSize: 16,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 20,
        width: '50%', // Ajout important
    },
    buttonHalf: {
        width: '100%', // 48% pour laisser un espace entre les boutons
        height: 80, // Hauteur fixe
    },
    secondaryButton: {
        backgroundColor: '#e0e0e0',
    },
    genderTitle: {
        fontSize: 16,
        marginBottom: 10,
        color: '#555',
    },
    genderContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    genderButton: {
        flex: 1,
        padding: 15,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        alignItems: 'center',
        marginHorizontal: 5,
    },
    genderSelected: {
        backgroundColor: '#e3f2fd',
        borderColor: '#2196f3',
    },
    genderText: {
        fontSize: 16,
    },
});
