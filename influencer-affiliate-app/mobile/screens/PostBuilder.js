import React, {useState} from 'react';
import { View, Text, TextInput, Button, ScrollView, TouchableOpacity } from 'react-native';
export default function PostBuilder({ product, analysis, onPublish }) {
  const [selected, setSelected] = useState(analysis?.suggested_captions?.[0] || '');
  return (
    <ScrollView style={{padding:16}}>
      <Text style={{fontSize:18,fontWeight:'700'}}>Create Post</Text>
      <Text style={{marginTop:8}}>Product: {product?.title}</Text>
      <Text style={{marginTop:12,fontWeight:'600'}}>Suggested Captions</Text>
      {analysis?.suggested_captions?.map((c,i)=>(
        <TouchableOpacity key={i} onPress={()=>setSelected(c)} style={{padding:8,marginTop:6,borderWidth:1,borderRadius:6}}>
          <Text>{c}</Text>
        </TouchableOpacity>
      ))}
      <Text style={{marginTop:12,fontWeight:'600'}}>Selected Caption</Text>
      <TextInput value={selected} onChangeText={setSelected} multiline style={{borderWidth:1,minHeight:80,padding:8,borderRadius:6,marginTop:8}} />
      <Button title="Publish" onPress={()=> onPublish({caption:selected})} />
    </ScrollView>
  );
}
