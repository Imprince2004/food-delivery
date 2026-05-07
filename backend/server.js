const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const storage = require('./storage');

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = 'your_super_secret_key';

// --- Authentication Middleware ---
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.sendStatus(401);

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

const isAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') return res.status(403).json({ message: 'Access Denied: Admins Only' });
    next();
};

// --- Auth Routes ---
app.post('/auth/register', async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        const existing = storage.findOne('users', { email });
        if (existing) return res.status(400).json({ message: 'User already exists' });

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = storage.insert('users', { name, email, password: hashedPassword, role: role || 'user' });
        res.status(201).json({ message: 'User registered successfully' });
    } catch (err) {
        res.status(400).json({ message: 'Registration failed', error: err.message });
    }
});

app.post('/auth/login', async (req, res) => {
    const { email, password } = req.body;
    const user = storage.findOne('users', { email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user._id, role: user.role, name: user.name }, JWT_SECRET);
    res.json({ token, user: { name: user.name, email: user.email, role: user.role } });
});

// --- Food Routes (Public & Admin) ---
app.get('/foods', async (req, res) => {
    const foods = storage.find('foods').filter(f => f.available !== false);
    res.json(foods);
});

app.post('/foods', authenticateToken, isAdmin, async (req, res) => {
    const food = storage.insert('foods', req.body);
    res.status(201).json(food);
});

app.put('/foods/:id', authenticateToken, isAdmin, async (req, res) => {
    const food = storage.update('foods', req.params.id, req.body);
    res.json(food);
});

app.delete('/foods/:id', authenticateToken, isAdmin, async (req, res) => {
    storage.remove('foods', req.params.id);
    res.json({ message: 'Food deleted' });
});

// --- Order & Invoice Routes ---
app.post('/orders', authenticateToken, async (req, res) => {
    const { items, total, address, customerName } = req.body;
    const invoiceId = 'INV-' + Date.now();
    const order = storage.insert('orders', {
        userId: req.user.id,
        customerName,
        address,
        items,
        total,
        invoiceId,
        paymentStatus: 'Pending'
    });
    res.status(201).json(order);
});

app.get('/orders/:id', authenticateToken, async (req, res) => {
    const order = storage.findOne('orders', { _id: req.params.id });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    
    // Safety check: users can only see their own orders
    if (order.userId !== req.user.id && req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Unauthorized' });
    }
    res.json(order);
});

app.put('/orders/:id/pay', authenticateToken, async (req, res) => {
    const order = storage.update('orders', req.params.id, { paymentStatus: 'Completed' });
    res.json({ message: 'Payment successful', order });
});

// --- Admin Summary Routes ---
app.get('/admin/users', authenticateToken, isAdmin, async (req, res) => {
    const users = storage.find('users').map(({ password, ...rest }) => rest);
    res.json(users);
});

app.get('/admin/orders', authenticateToken, isAdmin, async (req, res) => {
    const orders = storage.find('orders').reverse();
    res.json(orders);
});

app.listen(5000, () => console.log('Server running on port 5000 (LOCAL MODE)'));
