import React, {useState} from 'react';
import { View, Text, Button } from 'react-native';
import ProductAnalyze from './screens/ProductAnalyze';
import PostBuilder from './screens/PostBuilder';
import Dashboard from './screens/Dashboard';

export default function App() {
  const [stage, setStage] = useState('home');
  const [product, setProduct] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [campaigns, setCampaigns] = useState([]);

  function handleAnalyze(payload) {
    fetch('http://10.0.2.2:3000/api/analyze', {
      method:'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(payload)
    }).then(r=>r.json()).then(j=>{
      setProduct(payload);
      setAnalysis(j.analysis || j);
      setStage('post');
    }).catch(e=> {
      console.error(e);
      setProduct({title: payload.title || 'Demo Product'});
      setAnalysis({
        summary: 'Demo summary',
        buyer_persona: 'Young adult',
        keywords: ['demo','product'],
        hashtags: ['#demo'],
        suggested_captions: ['Demo caption short','Demo caption medium']
      });
      setStage('post');
    });
  }

  function handlePublish({caption}) {
    const newCamp = { id: Date.now().toString(), title: product?.title || 'Product', clicks:0, conversions:0, caption };
    setCampaigns([newCamp, ...campaigns]);
    setStage('dashboard');
  }

  return (
    <View style={{flex:1, paddingTop:40}}>
      <View style={{padding:12, borderBottomWidth:1, flexDirection:'row', justifyContent:'space-between'}}>
        <Text style={{fontSize:20, fontWeight:'700'}}>InfluencerAffiliate</Text>
        <Button title="Dashboard" onPress={()=>setStage('dashboard')} />
      </View>

      {stage === 'home' && <ProductAnalyze onAnalyze={handleAnalyze} />}
      {stage === 'post' && analysis && <PostBuilder product={product} analysis={analysis} onPublish={handlePublish} />}
      {stage === 'dashboard' && <Dashboard campaigns={campaigns} />}

    </View>
  );
}
