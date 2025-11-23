const db = require('./db');

/**
 * Helper to map DB rows to Frontend Group objects
 * Fetches members and messages for each group
 */
const enrichGroups = async (groupRows) => {
    if (groupRows.length === 0) return [];

    const groupIds = groupRows.map(g => g.id);

    // Fetch Members
    const membersRes = await db.query(
        `SELECT * FROM group_members WHERE group_id = ANY($1::text[])`,
        [groupIds]
    );

    // Fetch Messages (Limit last 50 for preview)
    const messagesRes = await db.query(
        `SELECT * FROM messages WHERE group_id = ANY($1::text[]) ORDER BY timestamp ASC`,
        [groupIds]
    );

    // Map data
    return groupRows.map(g => ({
        id: g.id,
        productId: g.product_id,
        productName: g.product_name,
        price: g.price,
        currency: g.currency,
        maxMembers: g.max_members,
        costPerMember: g.cost_per_member,
        expiresAt: g.expires_at,
        status: g.status,
        color: g.color,
        credentials: {
            username: g.credentials_username,
            password: g.credentials_password
        },
        proofUrl: g.proof_url,
        members: membersRes.rows
            .filter(m => m.group_id === g.id)
            .map(m => ({
                id: m.user_id,
                name: m.name,
                avatarUrl: m.avatar_url,
                status: m.status,
                isOwner: m.is_owner,
                joinedAt: m.joined_at
            })),
        messages: messagesRes.rows
            .filter(msg => msg.group_id === g.id)
            .map(msg => ({
                id: msg.id,
                groupId: msg.group_id,
                senderId: msg.sender_id,
                senderName: msg.sender_name,
                text: msg.text,
                timestamp: msg.timestamp,
                isSystem: msg.is_system,
                type: msg.type
            }))
    }));
};

module.exports = {
    // Get all products
    getProducts: async () => {
        const res = await db.query('SELECT * FROM products');
        return res.rows.map(p => ({
            id: p.id,
            name: p.name,
            description: p.description,
            price: p.price,
            originalPrice: p.original_price,
            currency: p.currency,
            category: p.category,
            color: p.color,
            features: p.features
        }));
    },

    // Get Public Groups (Open/Full)
    getPublicGroups: async () => {
        const res = await db.query(
            `SELECT * FROM groups WHERE status IN ('OPEN', 'FULL') ORDER BY created_at DESC`
        );
        return await enrichGroups(res.rows);
    },

    // Get User's Subscriptions
    getGroupsByUserId: async (userId) => {
        // Find groups where this user is a member
        const res = await db.query(
            `SELECT g.* FROM groups g
             JOIN group_members gm ON g.id = gm.group_id
             WHERE gm.user_id = $1
             ORDER BY g.created_at DESC`,
            [userId]
        );
        return await enrichGroups(res.rows);
    },

    // Create Group
    createGroup: async (groupData) => {
        // Insert Group
        await db.query(
            `INSERT INTO groups (id, product_id, product_name, price, max_members, cost_per_member, expires_at, color, status)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
            [
                groupData.id, groupData.productId, groupData.productName, groupData.price, 
                groupData.maxMembers, groupData.costPerMember, groupData.expiresAt, 
                groupData.color, 'OPEN'
            ]
        );

        // Insert Owner Member
        const owner = groupData.members[0];
        await db.query(
            `INSERT INTO group_members (group_id, user_id, name, status, is_owner, joined_at)
             VALUES ($1, $2, $3, $4, $5, $6)`,
            [groupData.id, owner.id, owner.name, 'PAID', true, new Date()]
        );

        return groupData;
    },

    // Add Message
    addMessageToGroup: async (message) => {
        await db.query(
            `INSERT INTO messages (id, group_id, sender_id, sender_name, text, timestamp, is_system, type)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
            [
                message.id, message.groupId, message.senderId, message.senderName,
                message.text, message.timestamp, message.isSystem, message.type
            ]
        );
        return true;
    },

    // Join Group (Helper)
    addMemberToGroup: async (groupId, user) => {
        await db.query(
            `INSERT INTO group_members (group_id, user_id, name, status, is_owner, joined_at)
             VALUES ($1, $2, $3, $4, $5, $6)`,
            [groupId, user.phoneNumber, user.name, 'PAID', false, new Date()]
        );
    }
};