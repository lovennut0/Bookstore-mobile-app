import React, { useState } from 'react'
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable, TouchableWithoutFeedback
} from 'react-native'
import { Link } from 'expo-router'
import { Keyboard } from 'react-native';

const signup = () => {
    const [email, setEmail] = React.useState('');
    const [username, setUsername] = React.useState('');
    const [password, setPassword] = React.useState('');
    const handleSubmit = () => {
        // Handle signup logic here
        console.log('Signup button pressed');
    }
    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        
        <View style={styles.container}>
            <View style={styles.box}>
            <Text style={styles.title}> Register for an Account </Text>

            <TextInput style={styles.txtinput} 
            placeholder="Registered Email" keyboardType = "email-address" onChangeText={setEmail} value = {email} />

            <TextInput style={styles.txtinput} 
            placeholder="Username" keyboardType = "username" onChangeText={setUsername} value = {username} />
            
            <TextInput style={styles.txtinput}
            placeholder="Password" onChangeText={setPassword} value = {password} secureTextEntry />

            <Pressable onPress={handleSubmit}
            style={({pressed}) => [styles.btn, pressed && styles.pressed]}
            >
            <Text style={{color:'white', fontSize:16}}> Sign Up </Text>
            </Pressable>

            <Link href="/" style = {styles.link} > Back to previous page </Link>
            </View>
        </View>
        </TouchableWithoutFeedback>
    );
};
export default signup;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: "#E88504"
    },
    box:{
        width:'80%',
        height: 40,
        flex: 0.5,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor:'white',
        borderRadius:20,
    },
    title: {
        fontSize: 20,
        marginBottom: 10,
        fontWeight: 'bold'
    },
    txtinput: {
        backgroundColor:'lightgrey',
        padding:10,
        fontColor:'black',
        width: '80%',
        marginBottom: 20
    },

    link:{
        fontSize:15, 
        color:'black',
        opacity:0.7,
        marginTop:15
    },
    btn:{
        paddingVertical:12,
        paddingHorizontal:32,
        borderRadius:4,
        backgroundColor:'#4e9bde'
        },
    pressed:{
        opacity:0.75
    }
});
