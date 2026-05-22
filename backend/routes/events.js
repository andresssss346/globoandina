const express = require('express')
const router = express.Router()

router.get('/', (req, res) => res.json([]))
router.post('/', (req, res) => res.status(201).json({ ...req.body, _id: Date.now().toString(), createdAt: new Date() }))

module.exports = router
