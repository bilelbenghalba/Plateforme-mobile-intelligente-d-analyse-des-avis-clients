import React from 'react';
import { NavigationContainer } from '@react-navigation/native';  // Import de NavigationContainer
import AppNavigator from './src/navigation/AppNavigator'; // Ton composant de navigation

const App = () => {
    return (
        <NavigationContainer>  {/* Envelopper l'ensemble de la navigation */}
            <AppNavigator />
        </NavigationContainer>
    );
};

export default App;
