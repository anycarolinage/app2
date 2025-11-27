import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { initDatabase, getItems, deleteItem, toggleItemCompleted, getTotalPrice, clearCompletedItems } from '../database/database';
import ShoppingItem from '../components/ShoppingItem';

const HomeScreen = ({ navigation }) => {
  const [items, setItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [loading, setLoading] = useState(true);

  // Carrega os itens quando a tela ganha foco
  useFocusEffect(
    React.useCallback(() => {
      loadItems();
    }, [])
  );

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      await initDatabase();
      await loadItems();
    } catch (error) {
      console.error('Error initializing app:', error);
      Alert.alert('Erro', 'Não foi possível inicializar o aplicativo');
    }
  };

  const loadItems = async () => {
    try {
      console.log('Carregando itens...');
      const itemsData = await getItems();
      const total = await getTotalPrice();
      console.log('Itens carregados:', itemsData);
      setItems(itemsData);
      setTotalPrice(total);
    } catch (error) {
      console.error('Error loading items:', error);
      Alert.alert('Erro', 'Não foi possível carregar os itens');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteItem = (id) => {
    Alert.alert(
      'Confirmar Exclusão',
      'Tem certeza que deseja excluir este item?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteItem(id);
              await loadItems();
              Alert.alert('Sucesso', 'Item excluído com sucesso!');
            } catch (error) {
              console.error('Error deleting item:', error);
              Alert.alert('Erro', 'Não foi possível excluir o item');
            }
          }
        }
      ]
    );
  };

  const handleToggleCompleted = async (id, completed) => {
    try {
      await toggleItemCompleted(id, !completed);
      await loadItems();
    } catch (error) {
      console.error('Error toggling item:', error);
      Alert.alert('Erro', 'Não foi possível atualizar o item');
    }
  };

  const handleEditItem = (item) => {
    navigation.navigate('EditItem', { itemId: item.id });
  };

  const handleClearCompleted = () => {
    Alert.alert(
      'Limpar Itens Comprados',
      'Deseja remover todos os itens marcados como comprados?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Limpar',
          style: 'destructive',
          onPress: async () => {
            try {
              await clearCompletedItems();
              await loadItems();
              Alert.alert('Sucesso', 'Itens comprados removidos!');
            } catch (error) {
              console.error('Error clearing completed items:', error);
              Alert.alert('Erro', 'Não foi possível limpar os itens');
            }
          }
        }
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text>Carregando lista...</Text>
      </View>
    );
  }

  const pendingItems = items.filter(item => !item.completed);
  const completedItems = items.filter(item => item.completed);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.totalText}>
          Total: R$ {totalPrice.toFixed(2)}
        </Text>
        <Text style={styles.itemsCount}>
          {pendingItems.length} itens para comprar
          {completedItems.length > 0 && ` • ${completedItems.length} comprados`}
        </Text>
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('AddItem')}
        >
          <Text style={styles.addButtonText}>+ Adicionar Item</Text>
        </TouchableOpacity>

        {completedItems.length > 0 && (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={handleClearCompleted}
          >
            <Text style={styles.clearButtonText}>Limpar Comprados</Text>
          </TouchableOpacity>
        )}
      </View>

      {items.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Lista de compras vazia</Text>
          <Text style={styles.emptySubText}>
            Toque no botão acima para adicionar seu primeiro item!
          </Text>
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <ShoppingItem
              item={item}
              onToggle={() => handleToggleCompleted(item.id, item.completed)}
              onEdit={() => handleEditItem(item)}
              onDelete={() => handleDeleteItem(item.id)}
            />
          )}
          contentContainerStyle={styles.listContainer}
        />
      )}
    </View>
  );
};

// Os styles permanecem os mesmos...
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  totalText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2ecc71',
    textAlign: 'center',
  },
  itemsCount: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 4,
  },
  buttonRow: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 8,
  },
  addButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    flex: 1,
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  clearButton: {
    backgroundColor: '#FF3B30',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    flex: 1,
  },
  clearButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  listContainer: {
    paddingBottom: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 8,
  },
  emptySubText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
});

export default HomeScreen;