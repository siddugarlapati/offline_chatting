import express from 'express';
import Message from '../models/Message.js';
import { authenticate } from '../middleware/auth.js';
import multer from 'multer';
import { cloudinary, isCloudinaryConfigured } from '../config/cloudinary.js';

const router = express.Router();
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 50 * 1024 * 1024 } // 50MB
});

// Send message
router.post('/', authenticate, async (req, res) => {
    try {
        const { recipientId, content, type = 'text' } = req.body;

        const message = new Message({
            sender: req.user._id,
            recipient: recipientId,
            content,
            type,
            isDelivered: true,
            deliveredAt: new Date()
        });

        await message.save();
        await message.populate('sender', 'name avatar friendCode');

        res.status(201).json(message);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Upload media
router.post('/upload', authenticate, upload.single('file'), async (req, res) => {
    try {
        if (!isCloudinaryConfigured()) {
            return res.status(503).json({
                error: 'Media upload service not configured. Please contact administrator.'
            });
        }

        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const b64 = Buffer.from(req.file.buffer).toString('base64');
        const dataURI = `data:${req.file.mimetype};base64,${b64}`;

        const result = await cloudinary.uploader.upload(dataURI, {
            resource_type: 'auto',
            folder: 'secure-chat'
        });

        res.json({
            url: result.secure_url,
            fileName: req.file.originalname,
            fileSize: req.file.size
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get conversation
router.get('/conversation/:userId', authenticate, async (req, res) => {
    try {
        const { userId } = req.params;
        const { limit = 50, before } = req.query;

        const query = {
            $or: [
                { sender: req.user._id, recipient: userId },
                { sender: userId, recipient: req.user._id }
            ]
        };

        if (before) {
            query.createdAt = { $lt: new Date(before) };
        }

        const messages = await Message.find(query)
            .sort({ createdAt: -1 })
            .limit(parseInt(limit))
            .populate('sender', 'name avatar friendCode');

        res.json(messages.reverse());
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Mark as read
router.put('/:messageId/read', authenticate, async (req, res) => {
    try {
        const message = await Message.findByIdAndUpdate(
            req.params.messageId,
            { isRead: true, readAt: new Date() },
            { new: true }
        );

        res.json(message);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
