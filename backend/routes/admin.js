const express = require('express')
const router = express.Router()

router.get('/stats', (req, res) => {
  res.json({
    totalUsers: 127,
    activeToday: 43,
    totalPins: 243,
    quizzesCompleted: 891,
    pendingPins: 3,
  })
})

module.exports = router
