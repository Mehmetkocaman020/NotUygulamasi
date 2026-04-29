import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';

const HomeScreen = ({ navigation, route }) => {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    if (route.params?.newNote) {
      setNotes((prevNotes) => [route.params.newNote, ...prevNotes]);
    }
    if (route.params?.deleteId) {
      setNotes((prevNotes) => prevNotes.filter(note => note.id !== route.params.deleteId));
    }
  }, [route.params?.newNote, route.params?.deleteId]);

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyCircle}>
        <Text style={{ fontSize: 70 }}>📝</Text>
      </View>
      <Text style={styles.emptyText}>Henüz bir not eklemedin</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notlarım</Text>
      </View>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.noteCard}
            onPress={() => navigation.navigate('NoteDetail', { note: item })}
          >
            <Text style={styles.noteTitle}>{item.title}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={{ flexGrow: 1 }}
      />

      <TouchableOpacity 
        style={styles.fab} 
        onPress={() => navigation.navigate('AddNote')}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { paddingHorizontal: 20, marginTop: 40, marginBottom: 20 },
  headerTitle: { fontSize: 28, fontWeight: '700', color: '#121212' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyCircle: { 
    width: 200, height: 200, borderRadius: 100, 
    backgroundColor: '#F2F2F7', justifyContent: 'center', alignItems: 'center', marginBottom: 20 
  },
  emptyText: { fontSize: 16, color: '#9E9E9E' },
  noteCard: { 
    backgroundColor: '#FFF', padding: 20, marginHorizontal: 20, 
    marginBottom: 10, borderRadius: 12, elevation: 2,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4
  },
  noteTitle: { fontSize: 18, fontWeight: '500' },
  fab: { 
    position: 'absolute', right: 30, bottom: 40, 
    width: 60, height: 60, borderRadius: 30, 
    backgroundColor: '#1A237E', justifyContent: 'center', alignItems: 'center', elevation: 5 
  },
  fabText: { color: '#FFF', fontSize: 32, fontWeight: '500' },
});

export default HomeScreen;import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, SafeAreaView } from 'react-native';

const AddNoteScreen = ({ navigation }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSave = () => {
    if (title.trim()) {
      const newNote = { id: Date.now().toString(), title, content };
      navigation.navigate('Home', { newNote });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Başlık..."
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Notunuzu buraya yazın..."
          value={content}
          onChangeText={setContent}
          multiline
        />
        <TouchableOpacity style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>KAYDET</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  form: { paddingHorizontal: 20, paddingTop: 60 },
  input: { 
    backgroundColor: '#FFFFFF', borderRadius: 12, padding: 15, 
    fontSize: 16, marginBottom: 15, elevation: 1 
  },
  textArea: { height: 250, textAlignVertical: 'top' },
  button: { 
    backgroundColor: '#2E7D32', width: 200, height: 55, 
    borderRadius: 12, justifyContent: 'center', alignItems: 'center', alignSelf: 'center', marginTop: 20 
  },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});

export default AddNoteScreen;import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './src/screens/HomeScreen';
import AddNoteScreen from './src/screens/AddNoteScreen';
import NoteDetailScreen from './src/screens/NoteDetailScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="AddNote" component={AddNoteScreen} />
        <Stack.Screen name="NoteDetail" component={NoteDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}