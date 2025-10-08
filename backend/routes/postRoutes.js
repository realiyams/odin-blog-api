const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

router.get('/', postController.getPosts);
router.get('/my-posts', authMiddleware, roleMiddleware('AUTHOR'), postController.getMyPosts);

router.patch("/:id/toggle-publish", authMiddleware, roleMiddleware(["AUTHOR"]), postController.togglePublish);

router.get('/:id', postController.getPostById);

router.post('/', authMiddleware, roleMiddleware(['AUTHOR']), postController.createPost);
router.put('/:id', authMiddleware, roleMiddleware(['AUTHOR']), postController.updatePost);
router.delete('/:id', authMiddleware, roleMiddleware(['AUTHOR']), postController.deletePost);

module.exports = router;
