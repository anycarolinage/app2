import * as SQLite from 'expo-sqlite';

// Usando openDatabaseSync
const db = SQLite.openDatabaseSync('shopping.db');

export const initDatabase = () => {
  return new Promise((resolve, reject) => {
    db.execAsync(`
      CREATE TABLE IF NOT EXISTS items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        quantity INTEGER DEFAULT 1,
        price REAL DEFAULT 0,
        category TEXT,
        completed BOOLEAN DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `)
      .then(() => {
        console.log('Database initialized successfully');
        resolve();
      })
      .catch((error) => {
        console.log('Error initializing database:', error);
        reject(error);
      });
  });
};

export const addItem = (item) => {
  return new Promise((resolve, reject) => {
    db.runAsync(
      `INSERT INTO items (name, quantity, price, category, completed) 
       VALUES (?, ?, ?, ?, ?)`,
      [
        item.name || '',
        item.quantity || 1,
        item.price || 0,
        item.category || '',
        item.completed ? 1 : 0
      ]
    )
      .then((result) => {
        resolve(result);
      })
      .catch((error) => {
        reject(error);
      });
  });
};

export const getItems = () => {
  return new Promise((resolve, reject) => {
    db.getAllAsync(
      'SELECT * FROM items ORDER BY completed ASC, created_at DESC',
      []
    )
      .then((rows) => {
        resolve(rows);
      })
      .catch((error) => {
        reject(error);
      });
  });
};

export const getItemById = (id) => {
  return new Promise((resolve, reject) => {
    db.getFirstAsync(
      'SELECT * FROM items WHERE id = ?',
      [id]
    )
      .then((row) => {
        resolve(row);
      })
      .catch((error) => {
        reject(error);
      });
  });
};

export const updateItem = (id, item) => {
  return new Promise((resolve, reject) => {
    db.runAsync(
      `UPDATE items 
       SET name = ?, quantity = ?, price = ?, category = ?, completed = ?
       WHERE id = ?`,
      [
        item.name || '',
        item.quantity || 1,
        item.price || 0,
        item.category || '',
        item.completed ? 1 : 0,
        id
      ]
    )
      .then((result) => {
        resolve(result);
      })
      .catch((error) => {
        reject(error);
      });
  });
};

export const deleteItem = (id) => {
  return new Promise((resolve, reject) => {
    db.runAsync(
      'DELETE FROM items WHERE id = ?',
      [id]
    )
      .then((result) => {
        resolve(result);
      })
      .catch((error) => {
        reject(error);
      });
  });
};

export const toggleItemCompleted = (id, completed) => {
  return new Promise((resolve, reject) => {
    db.runAsync(
      'UPDATE items SET completed = ? WHERE id = ?',
      [completed ? 1 : 0, id]
    )
      .then((result) => {
        resolve(result);
      })
      .catch((error) => {
        reject(error);
      });
  });
};

export const getTotalPrice = () => {
  return new Promise((resolve, reject) => {
    db.getFirstAsync(
      'SELECT SUM(quantity * price) as total FROM items WHERE completed = 0',
      []
    )
      .then((row) => {
        resolve(row?.total || 0);
      })
      .catch((error) => {
        reject(error);
      });
  });
};

export const clearCompletedItems = () => {
  return new Promise((resolve, reject) => {
    db.runAsync(
      'DELETE FROM items WHERE completed = 1',
      []
    )
      .then((result) => {
        resolve(result);
      })
      .catch((error) => {
        reject(error);
      });
  });
};