import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { TextInput, Button, Card, Text, IconButton, Divider, ActivityIndicator } from 'react-native-paper';
import { useAppDispatch, useAppSelector } from '../../../../hooks';


import { 
  savePersonAction, 
  deletePersonAction, 
  updatePersonAction, 
  fetchPersonsAction 
} from '../../../../redux/personSlice';
import { Person } from '../../domain/entities/Person';

export default function PersonScreen() {
  const dispatch = useAppDispatch();
  const { list, loading } = useAppSelector((state) => state.person);

  const [formData, setFormData] = useState<Person>({
    id: '',
    name: '',
    lastname: '',
    Age: 0,
    phone: '',
    email: '',
  });

  const [isEditing, setIsEditing] = useState(false);

  // Cargar datos al entrar a la pantalla
  useEffect(() => {
    dispatch(fetchPersonsAction());
  }, [dispatch]);

  const handleSave = () => {
    if (isEditing) {
      dispatch(updatePersonAction(formData));
      setIsEditing(false);
    } else {
      const newPerson = { ...formData, id: Date.now().toString() };
      dispatch(savePersonAction(newPerson));
    }
    clearForm();
  };

  const handleEdit = (person: Person) => {
    setFormData(person);
    setIsEditing(true);
  };

  const clearForm = () => {
    setFormData({ id: '', name: '', lastname: '', Age: 0, phone: '', email: '' });
    setIsEditing(false);
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text variant="headlineSmall" style={styles.title}>
          {isEditing ? 'Editar Registro' : 'Nueva Persona'}
        </Text>

        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.row}>
              <TextInput
                label="Nombre"
                value={formData.name}
                onChangeText={(text) => setFormData({ ...formData, name: text })}
                style={[styles.input, { flex: 1, marginRight: 8 }]}
                mode="outlined"
              />
              <TextInput
                label="Apellido"
                value={formData.lastname}
                onChangeText={(text) => setFormData({ ...formData, lastname: text })}
                style={[styles.input, { flex: 1 }]}
                mode="outlined"
              />
            </View>

            <TextInput
              label="Edad"
              value={formData.Age === 0 ? '' : formData.Age.toString()}
              keyboardType="numeric"
              onChangeText={(text) => setFormData({ ...formData, Age: parseInt(text) || 0 })}
              style={styles.input}
              mode="outlined"
            />

            <TextInput
              label="Correo Electrónico"
              value={formData.email}
              keyboardType="email-address"
              onChangeText={(text) => setFormData({ ...formData, email: text })}
              style={styles.input}
              mode="outlined"
            />

            <Button 
              mode="contained" 
              onPress={handleSave} 
              style={styles.button}
              loading={loading} 
              disabled={loading}
              icon={isEditing ? "pencil" : "plus"}
            >
              {isEditing ? 'Actualizar' : 'Guardar'}
            </Button>
            {isEditing && (
              <Button onPress={clearForm} textColor="red" disabled={loading}>Cancelar</Button>
            )}
          </Card.Content>
        </Card>

        <Divider style={styles.divider} />

        <Text variant="titleMedium" style={styles.subtitle}>Registros Actuales</Text>

        {loading && list.length === 0 ? (
          <ActivityIndicator style={{ marginTop: 20 }} />
        ) : (
          list.map((item) => (
            <Card key={item.id} style={styles.listCard}>
              <Card.Title
                title={`${item.name} ${item.lastname}`}
                subtitle={item.email}
                left={(props) => <IconButton {...props} icon="account" />}
                right={(props) => (
                  <View style={{ flexDirection: 'row' }}>
                    <IconButton 
                      icon="pencil" 
                      onPress={() => handleEdit(item)} 
                    />
                    <IconButton 
                      icon="delete" 
                      iconColor="red"
                      onPress={() => dispatch(deletePersonAction(item.id))} 
                    />
                  </View>
                )}
              />
            </Card>
          ))
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#f6f6f6' },
  title: { marginBottom: 16, fontWeight: 'bold', textAlign: 'center' },
  card: { marginBottom: 20, elevation: 4 },
  row: { flexDirection: 'row', marginBottom: 10 },
  input: { marginBottom: 12 },
  button: { marginTop: 8 },
  divider: { marginVertical: 20 },
  subtitle: { marginBottom: 12 },
  listCard: { marginBottom: 8 },
});