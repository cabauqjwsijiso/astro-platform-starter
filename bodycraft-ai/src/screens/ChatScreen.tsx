import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList } from 'react-native';

interface Message { role: 'user' | 'assistant'; content: string }

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Ciao! Sono BodyCraft AI. Come posso aiutarti oggi?' }
  ]);
  const [input, setInput] = useState('');

  const send = () => {
    if (!input.trim()) return;
    const userMsg: Message = { role: 'user', content: input.trim() };
    setMessages((m) => [...m, userMsg, { role: 'assistant', content: 'Demo: ricevo la tua domanda e risponderò con consigli personalizzati presto.' }]);
    setInput('');
  };

  return (
    <View style={styles.container}>
      <FlatList
        style={{ flex: 1 }}
        data={messages}
        keyExtractor={(_, i) => String(i)}
        renderItem={({ item }) => (
          <View style={[styles.bubble, item.role === 'user' ? styles.right : styles.left]}>
            <Text style={styles.text}>{item.content}</Text>
          </View>
        )}
      />
      <View style={styles.inputRow}>
        <TextInput style={styles.input} placeholder="Scrivi un messaggio..." value={input} onChangeText={setInput} />
        <TouchableOpacity style={styles.send} onPress={send}><Text style={{ color: '#fff' }}>Invia</Text></TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  bubble: { maxWidth: '80%', margin: 8, padding: 12, borderRadius: 14, backgroundColor: '#f1f5f9' },
  left: { alignSelf: 'flex-start', backgroundColor: '#e2e8f0' },
  right: { alignSelf: 'flex-end', backgroundColor: '#0ea5e9' },
  text: { color: '#111' },
  inputRow: { flexDirection: 'row', padding: 8 },
  input: { flex: 1, borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, paddingHorizontal: 12, height: 44 },
  send: { marginLeft: 8, backgroundColor: '#111827', borderRadius: 12, paddingHorizontal: 16, alignItems: 'center', justifyContent: 'center' }
});

