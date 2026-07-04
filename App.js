import { useState } from 'react';
import {View, Text, TextInput, Image, StyleSheet } from 'react-native';

export default function App() {
    const [name, setName] = useState('');

    return (
        <View style={s.screen}>
            <Image
            source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
            style={s.photo}
        />

        <TextInput
        placeholder="Type your name..."
        onChangeText={setName}
        style={{
            height: 40,
            margin: 12, 
            borderWidth: 1,
            padding: 10,
            width: 200,
        }}
        />

        <Text style={s.name}>
            Hello, {name}!
        </Text>
    </View>
    );
}

const s = StyleSheet.create({
    screen: { flex:1, alignItems:'center', justifyContent:'center' },
    photo: { width:200, height:200, borderRadius:100, marginBottom:20 },
    name: { fontSize:20, fontWeight:'bold', marginTop:12 },
    bio: { fontSize:16, color:'#888' }
});