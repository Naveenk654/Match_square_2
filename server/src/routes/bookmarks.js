const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { listBookmarks, addBookmark, removeBookmark } = require('../controllers/bookmarks.controller');

router.get('/', auth, listBookmarks);
router.post('/', auth, addBookmark);
router.delete('/:fsqId', auth, removeBookmark);

module.exports = router;


