import React, {useState} from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function ProductAnalyze({ onAnalyze }) {
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');

  return (
    <View style={{padding:16}}>
      <Text style={{fontSize:18,fontWeight:'700'}}>Analyze a Product</Text>
      <TextInput placeholder="Paste product URL" value={url} onChangeText={setUrl}
        style={{borderWidth:1,padding:8,borderRadius:8,marginTop:12}} />
      <TextInput placeholder="Or enter title" value={title} onChangeText={setTitle}
        style={{borderWidth:1,padding:8,borderRadius:8,marginTop:12}} />
      <Button title="Analyze" onPress={() => onAnalyze({ url, title })} />
    </View>
  );
}
