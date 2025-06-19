const express=require("express")
const app=express()
const path=require("path")
require("dotenv").config()
const PORT=process.env.PORT||3002
const server=app.listen(PORT,()=>console.log(`server is running on http://localhost:${PORT}`))
const io=require("socket.io")(server)
let totalConnect=new Set()

app.use(express.static(path.join(__dirname,"public")))

io.on('connection',onConnected)

function onConnected(socket){
    console.log(socket.id)
    totalConnect.add(socket.id)

    io.emit("total-connected",totalConnect.size)

    socket.on('disconnect',()=>{
        console.log("socket disconnected : ",socket.id)
        totalConnect.delete(socket.id)
        io.emit("total-connected",totalConnect.size)
    })

    socket.on("message",(data)=>{
        console.log(data)
        socket.broadcast.emit('chat-message',data)
    })

    socket.on("feedback",(data)=>{
        socket.broadcast.emit('feedback',data)
    })
    
    
}


