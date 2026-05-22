const express = require('express')
const router = express.Router()

router.get('/', (req, res) => res.json([]))
router.post('/', (req, res) => res.status(201).json({ ...req.body, _id: Date.now().toString(), createdAt: new Date() }))
router.post('/:id/like', (req, res) => res.json({ liked: true }))

module.exports = router
