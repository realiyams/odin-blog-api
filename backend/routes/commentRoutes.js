const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');
const authMiddleware = require('../middlewares/authMiddleware');

router.post('/posts/:postId', commentController.addComment);

router.get('/posts/:postId', commentController.getCommentsByPost);
router.get('/:id', commentController.getCommentById);

router.put('/:id', authMiddleware, commentController.updateComment);
router.delete('/:id', authMiddleware, commentController.deleteComment);

module.exports = router;
