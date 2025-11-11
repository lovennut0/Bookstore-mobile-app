import {StyleSheet, Text, View ,Pressable, TextInput, TouchableWithoutFeedback} from 'react-native';
import React , { use, useState } from 'react';
import {Link } from 'expo-router';
import { Keyboard } from 'react-native';

const login = () => {
    const [username, setUsername] = React.useState('');

    const [password, setPassword] = React.useState('');
    const handleSubmit = () => {
        // Handle signup logic here
        console.log('Login form submitted with:', { email, password });
    }
    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
            

            <View style={styles.box}>
                <Text style={styles.title}> Login to your account </Text>

                <TextInput style={styles.txtinput} 
                placeholder="Username" keyboardType = "username" onChangeText={setUsername} value = {username} />
            
                <TextInput style={styles.txtinput}
                placeholder="Password" onChangeText={setPassword} value = {password} secureTextEntry />

                <Pressable onPress={handleSubmit}
                style={({pressed}) => [styles.btn, pressed && styles.pressed]}>
                <Text style={{color:'white', fontSize:16}}> Sign Up </Text>
                </Pressable>

                <Link href="/" style = {styles.link} > Back to previous page </Link>
                <Link href="/forgetpass" style = {styles.link} > Forget your password ? </Link>

            </View>
        </View>
        </TouchableWithoutFeedback>
    );
};
export default login;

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
