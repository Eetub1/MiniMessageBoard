const express = require("express")
const router = express.Router()
const messages = require("../messages")

let count = 3

router.get("/", (req, res) => {
  res.render("form", { title: "New Message" });
});

router.post("/", (req, res) => {
    const messageText = req.body.messageText
    const messageUser = req.body.messageUser
    messages.push({id: count, text: messageText, user: messageUser, added: new Date() });
    count += 1
    res.redirect("/")
})

module.exports = router