const express = require("express")
const router = express.Router()
const messages = require("../messages")

router.get("/:id", (req, res) => {
    let message = messages.find(message => message.id == req.params.id)
    res.render("message", {message: message})
})

module.exports = router