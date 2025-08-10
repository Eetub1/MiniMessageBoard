const express = require("express")
const app = express()
const newRouter = require("./routes/newRouter")
const indexRouter = require("./routes/indexRouter")
const messageRouter = require("./routes/messageRouter")

app.use(express.static("public"))
app.set("view engine", "ejs")
app.use(express.urlencoded({ extended: true }))

app.use("/", indexRouter)
app.use("/new", newRouter)
app.use("/messages", messageRouter)

app.listen(3000)
