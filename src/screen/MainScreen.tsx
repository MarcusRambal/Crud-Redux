// src/screen/MainScreen.tsx
import React from 'react';
import { View, ScrollView } from 'react-native';
import { Button, Text, Card, ActivityIndicator, List } from 'react-native-paper';
import { useAppDispatch, useAppSelector } from '../hooks'; 
import { fetchExternalUsers } from '../redux/apiSlice';

export default function MainScreen({ navigation }: any) {
  const dispatch = useAppDispatch();
  
  // Obtenemos el estado de la API y también del CRUD
  const { data, loading } = useAppSelector((state) => state.apiData);
  const personsCount = useAppSelector((state) => state.person.list.length);

  return (
    <ScrollView style={{ flex: 1, padding: 20, backgroundColor: '#f5f5f5' }}>
      <Text variant="headlineMedium" style={{ marginBottom: 20 }}>Dashboard</Text>

      {/* Sección de Navegación al CRUD */}
      <Card style={{ marginBottom: 15 }}>
        <Card.Title title="Gestión de Personas" subtitle={`${personsCount} registros locales`} />
        <Card.Content>
          <Button mode="contained" onPress={() => navigation.navigate('PersonScreen')}>
            Ir al CRUD de Personas
          </Button>
        </Card.Content>
      </Card>

      {/* Sección de API Externa */}
      <Card style={{ marginBottom: 15 }}>
        <Card.Title title="Datos de la API" subtitle="Demostración de estado persistente" />
        <Card.Content>
          <Button 
            mode="outlined" 
            loading={loading}
            onPress={() => dispatch(fetchExternalUsers())}
            style={{ marginBottom: 10 }}
          >
            Llamar Datos de API
          </Button>

          {loading && <ActivityIndicator animating={true} />}
          
          {data.length > 0 && (
            <View>
              <Text variant="labelLarge">Datos guardados en Redux:</Text>
              {data.slice(0, 3).map((user: any) => (
                <List.Item
                  key={user.id}
                  title={user.name}
                  description={user.email}
                  left={props => <List.Icon {...props} icon="account-globe" />}
                />
              ))}
              <Text style={{ color: 'gray', fontSize: 12 }}>... y {data.length - 3} más.</Text>
            </View>
          )}
        </Card.Content>
      </Card>
    </ScrollView>
  );
}