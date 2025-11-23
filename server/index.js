const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const store = require('./store');

const app = express();
const server = http.createServer(app);

// Middleware
app.use(cors());
app.use(express.json());

// --- SOCKET.IO REAL-TIME CHAT ---

const io = new Server(server, {
    cors: {
        origin: "*", 
        methods: ["GET", "POST"]
    }
});

io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // Join room
    socket.on('join_group', (groupId) => {
        socket.join(groupId);
        console.log(`Socket ${socket.id} joined room ${groupId}`);
    });

    // Handle messages
    socket.on('send_message', async (data) => {
        const message = {
            id: `msg-${Date.now()}`,
            groupId: data.groupId,
            senderId: data.senderId,
            senderName: data.senderName,
            text: data.text,
            timestamp: new Date(),
            type: 'TEXT',
            isSystem: false
        };

        try {
            await store.addMessageToGroup(message);
            // Broadcast to room
            io.to(data.groupId).emit('receive_message', message);
        } catch (err) {
            console.error("Error saving message", err);
        }
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

// --- REST API ROUTES ---

app.get('/api/products', async (req, res) => {
    try {
        const products = await store.getProducts();
        res.json(products);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.get('/api/groups/public', async (req, res) => {
    try {
        const publicGroups = await store.getPublicGroups();
        res.json(publicGroups);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.get('/api/subscriptions/:userId', async (req, res) => {
    try {
        const userId = req.params.userId;
        const myGroups = await store.getGroupsByUserId(userId);
        res.json(myGroups);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.post('/api/groups', async (req, res) => {
    const { productId, creatorId, creatorName, slots } = req.body;
    
    try {
        const products = await store.getProducts();
        const product = products.find(p => p.id === productId);
        if (!product) return res.status(404).json({ error: 'Product not found' });

        const newGroup = {
            id: `g-${Date.now()}`,
            productId,
            productName: product.name,
            price: product.price,
            currency: product.currency,
            maxMembers: slots,
            costPerMember: Math.ceil(product.price / slots),
            expiresAt: new Date(Date.now() + 86400000),
            members: [{ id: creatorId, name: creatorName || 'User', status: 'PAID', isOwner: true }],
            status: 'OPEN',
            color: product.color,
            messages: []
        };

        await store.createGroup(newGroup);
        res.status(201).json(newGroup);
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: 'Failed to create group' });
    }
});

// Health
app.get('/', (req, res) => {
    res.send('SubTrack PostgreSQL Server Running');
});

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});