const fs = require('fs');
const path = require('path');

const DB_DIR = path.join(__dirname, 'db_mock');

if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR);
}

const getFilePath = (collection) => path.join(DB_DIR, `${collection}.json`);

const readData = (collection) => {
    const filePath = getFilePath(collection);
    if (!fs.existsSync(filePath)) return [];
    const content = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(content || '[]');
};

const writeData = (collection, data) => {
    const filePath = getFilePath(collection);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

module.exports = {
    find: (collection) => readData(collection),
    findOne: (collection, query) => {
        const data = readData(collection);
        return data.find(item => Object.keys(query).every(key => item[key] === query[key]));
    },
    insert: (collection, item) => {
        const data = readData(collection);
        const newItem = { ...item, _id: Date.now().toString() + Math.random().toString(36).substr(2, 9), createdAt: new Date() };
        data.push(newItem);
        writeData(collection, data);
        return newItem;
    },
    update: (collection, id, updates) => {
        const data = readData(collection);
        const index = data.findIndex(item => item._id === id);
        if (index === -1) return null;
        data[index] = { ...data[index], ...updates };
        writeData(collection, data);
        return data[index];
    },
    remove: (collection, id) => {
        const data = readData(collection);
        const filtered = data.filter(item => item._id !== id);
        writeData(collection, filtered);
        return true;
    }
};
