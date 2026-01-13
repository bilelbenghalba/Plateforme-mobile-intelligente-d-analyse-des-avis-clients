import React, { useEffect, useRef } from 'react';
import {
    Text,
    Animated,
    View,
    Dimensions,
    SafeAreaView,
    Image,
    ImageBackground,
    ScrollView
} from 'react-native';
import CustomButton from '../components/CustomButton';
import styles from '../styles/HomeScreenStyles';

const { width, height } = Dimensions.get('window');

const charactersConfig = [
    {
        id: 1,
        avatar: require('../../assets/comic-characters/character1.png'),
        message: "Super !",
        position: height * 0.5,
        speed: 20000
    },
    {
        id: 2,
        avatar: require('../../assets/comic-characters/character2.png'),
        message: "Je recommande ce service.",
        position: height * 0.5,
        speed: 15000
    },
    {
        id: 3,
        avatar: require('../../assets/comic-characters/character3.png'),
        message: "Pas mal du tout !",
        position: height * 0.5,
        speed: 10000
    },
    {
        id: 4,
        avatar: require('../../assets/comic-characters/character4.png'),
        message: "Merci !",
        position: height * 0.5,
        speed: 12000
    }
];

const HomeScreen = ({ navigation }) => {
    const animValues = useRef(charactersConfig.map(() => new Animated.Value(0))).current;

    useEffect(() => {
        charactersConfig.forEach((char, index) => {
            Animated.loop(
                Animated.timing(animValues[index], {
                    toValue: 1,
                    duration: char.speed,
                    useNativeDriver: true,
                })
            ).start();
        });
    }, []);

    const renderCharacters = () => {
        return charactersConfig.map((character, index) => {
            const translateX = animValues[index].interpolate({
                inputRange: [0, 1],
                outputRange: [-100, width + 100],
            });

            return (
                <Animated.View
                    key={`char-${character.id}`}
                    style={[
                        styles.character,
                        {
                            bottom: character.position,
                            transform: [{ translateX }],
                            zIndex: 2,
                        },
                    ]}
                >
                    <View style={styles.bubble}>
                        <Text style={styles.bubbleText}>{character.message}</Text>
                    </View>
                    <Image
                        source={character.avatar}
                        style={styles.characterImg}
                    />
                </Animated.View>
            );
        });
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ImageBackground
                source={require('../../assets/background.png')}
                style={styles.background}
                resizeMode="cover"
            >
                <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                    <View style={styles.container}>
                        <View style={styles.header}>


                        </View>

                        <View style={styles.charactersArea}>
                            {renderCharacters()}
                        </View>

                        <View style={styles.actions}>
                            <CustomButton
                                title="Se Connecter"
                                onPress={() => navigation.navigate('Login')}
                                variant="primary"
                                style={{ marginBottom: 15 }}
                            />
                            <CustomButton
                                title="Créer un compte"
                                onPress={() => navigation.navigate('Register')}
                                variant="secondary"
                            />
                        </View>
                    </View>
                </ScrollView>
            </ImageBackground>
        </SafeAreaView>
    );
};

export default HomeScreen;
