import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

const SearchBar = ({ searchQuery, setSearchQuery }) => {
    return (
        <View style={styles.searchBar}>
            <FontAwesome5
                name="search"
                size={20}
                color="#4361ee"
                style={styles.icon}
            />
            <TextInput
                style={styles.input}
                placeholder="Rechercher..."
                placeholderTextColor="#aaa"
                value={searchQuery}
                onChangeText={text => setSearchQuery(text)}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    searchBar: {
        backgroundColor: "#fff",
        borderRadius: 25,
        marginHorizontal: 16,
        marginTop: 10,
        paddingHorizontal: 16,
        paddingVertical: 12,
        flexDirection: "row",
        alignItems: "center",
        shadowColor: "#aaa",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },
    icon: {
        marginRight: 8,
    },
    input: {
        fontSize: 16,
        flex: 1,
    },
});

export default SearchBar;
