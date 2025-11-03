import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Foundation, FontAwesome, Ionicons } from '@expo/vector-icons';

const BottomNavBar = () => {
    const NavButton = ({ icon, name, isFocused, badgeCount }) => (
        <TouchableOpacity style={styles.navButton}>
            {badgeCount > 0 && (
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>{badgeCount}</Text>
                </View>
            )}
            <View style={{ alignItems: 'center' }}>
                {icon}
                <Text style={[styles.navText, isFocused && styles.focusedText]}>{name}</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <NavButton icon={<Foundation name="home" size={24} color="#000" />} name="Home" isFocused={true} />
            <NavButton icon={<FontAwesome name="group" size={24} color="#666" />} name="My Network" />
            <NavButton icon={<Ionicons name="add-circle-sharp" size={24} color="#666" />} name="Post" />
            <NavButton icon={<Ionicons name="notifications" size={24} color="#666" />} name="Notifications" badgeCount={25} />
            <NavButton icon={<FontAwesome name="briefcase" size={24} color="#666" />} name="Jobs" />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#ddd',
        paddingVertical: 8,
    },
    navButton: {
        alignItems: 'center',
    },
    navText: {
        fontSize: 12,
        color: '#666',
        marginTop: 4,
    },
    focusedText: {
        color: '#000',
    },
    badge: {
        position: 'absolute',
        top: -5,
        right: -10,
        backgroundColor: 'red',
        borderRadius: 10,
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1,
    },
    badgeText: {
        color: 'white',
        fontSize: 10,
        fontWeight: 'bold',
    },
});

export default BottomNavBar;