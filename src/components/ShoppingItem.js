import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';

const ShoppingItem = ({ item, onToggle, onEdit, onDelete }) => {
  const handleLongPress = () => {
    Alert.alert(
      'Ações do Item',
      'O que você deseja fazer?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Excluir', style: 'destructive', onPress: onDelete },
        { text: 'Editar', onPress: onEdit }
      ]
    );
  };

  const totalPrice = item.quantity * item.price;

  return (
    <TouchableOpacity
      style={[styles.card, item.completed && styles.cardCompleted]}
      onPress={onToggle}
      onLongPress={handleLongPress}
      delayLongPress={500}
    >
      <View style={styles.cardHeader}>
        <Text style={[styles.name, item.completed && styles.nameCompleted]} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.totalPrice}>
          R$ {totalPrice.toFixed(2)}
        </Text>
      </View>

      <View style={styles.cardBody}>
        <Text style={styles.details}>
          {item.quantity} x R$ {item.price.toFixed(2)}
        </Text>
        {item.category && (
          <Text style={styles.category}>{item.category}</Text>
        )}
      </View>

      <View style={styles.cardFooter}>
        <View style={[
          styles.statusBadge,
          item.completed ? styles.completedBadge : styles.pendingBadge
        ]}>
          <Text style={styles.statusText}>
            {item.completed ? 'COMPRADO' : 'A COMPRAR'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardCompleted: {
    backgroundColor: '#f8f9fa',
    opacity: 0.7,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    marginRight: 8,
  },
  nameCompleted: {
    textDecorationLine: 'line-through',
    color: '#666',
  },
  totalPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2ecc71',
  },
  cardBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  details: {
    fontSize: 14,
    color: '#666',
  },
  category: {
    fontSize: 12,
    color: '#007AFF',
    backgroundColor: '#007AFF20',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  pendingBadge: {
    backgroundColor: '#FF950020',
  },
  completedBadge: {
    backgroundColor: '#34C75920',
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#666',
  },
});

export default ShoppingItem;