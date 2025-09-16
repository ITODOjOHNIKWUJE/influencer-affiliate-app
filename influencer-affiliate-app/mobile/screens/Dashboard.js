import React from 'react';
import { View, Text, ScrollView } from 'react-native';

export default function Dashboard({ campaigns = [] }) {
  return (
    <ScrollView style={{padding:16}}>
      <Text style={{fontSize:18,fontWeight:'700'}}>Dashboard</Text>
      {campaigns.length === 0 && <Text style={{marginTop:12}}>No campaigns yet — create your first post!</Text>}
      {campaigns.map(c => (
        <View key={c.id} style={{borderWidth:1,padding:10,borderRadius:8,marginTop:12}}>
          <Text style={{fontWeight:'600'}}>{c.title}</Text>
          <Text>Clicks: {c.clicks || 0}  Conversions: {c.conversions || 0}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
