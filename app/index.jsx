import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {Link } from 'expo-router';
import {Image} from 'react-native';
import Logo from '../assets/book_logo.png';

const Home = () => {
    return (
        <View style={styles.container}>

            <Image source={Logo} style={styles.img} />

            <Text style={styles.title}> BookApp </Text>

            <Text style={{marginTop:20, marginBottom: 20, fontSize:20}}> Welcome to our Bookstore App </Text>
        
            <Link href="/login" style = {styles.link} > Go to Login </Link>

            <Link href="/signup" style = {styles.link} > Go to Signup </Link>

        </View>
    );
};
export default Home;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },  
    title: {
        fontSize: 20,
        fontWeight: 'Italic'
    },

    img: {
        marginVertical:10,
        width:150,
        height:150,
        resizeMode:'contain'
    },
    link:{
        fontSize:18, 
        color:'white',
        padding:10,
        backgroundColor:'#E88504',
        bordererRadius:8,
        boxShadow:'4px 4px rgba(0, 0, 0, 0.1)',
        marginTop:15
    }
});
