import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Button, FlatList } from 'react-native';
import { getAssistantReply } from '../services/chat/assistant';

export default function ChatScreen() {
  const [messages, setMessages] = useState<{ id: string; role: 'user' | 'assistant'; text: string }[]>([]);
  const [input, setInput] = useState('');

  const send = () => {
    if (!input.trim()) return;
    const userMessage = { id: String(Date.now()), role: 'user' as const, text: input.trim() };
    setMessages(prev => [userMessage, ...prev]);
    setInput('');
    getAssistantReply(userMessage.text).then((reply) => {
      setMessages(prev => [{ id: String(Date.now() + 1), role: 'assistant', text: reply }, ...prev]);
    });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        inverted
        renderItem={({ item }) => (
          <View style={[styles.bubble, item.role === 'user' ? styles.user : styles.assistant]}>
            <Text style={{ color: item.role === 'user' ? '#fff' : '#111' }}>{item.text}</Text>
          </View>
        )}
      />
      <View style={styles.composer}>
        <TextInput style={styles.input} placeholder="Scrivi un messaggio" value={input} onChangeText={setInput} />
        <Button title="Invia" onPress={send} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  bubble: { padding: 10, borderRadius: 12, marginVertical: 6, maxWidth: '85%' },
  user: { alignSelf: 'flex-end', backgroundColor: '#111' },
  assistant: { alignSelf: 'flex-start', backgroundColor: '#eee' },
  composer: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  input: { flex: 1, borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10 },
});

