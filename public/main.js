const socket=io()
const messageContainer=document.getElementById("message-container")
const nameInput=document.getElementById("name-input")
const messageForm=document.getElementById("message-form")
const messageInput=document.getElementById("message-input")

messageForm.addEventListener("submit",(e)=>{
    e.preventDefault()
    if(!messageInput.value.trim())return
    sendMessage()
})
socket.on("total-connected",(data)=>{
    document.getElementById("clients-total").textContent=`Total connected ${data}`
})

function sendMessage(){
    const data={
        name:nameInput.value,
        message:messageInput.value,
        dateTime:new Date()
    }
    socket.emit("message",data)
    addMessage(true,data)
    messageInput.value=""
}

socket.on('chat-message',(data)=>{
    addMessage(false,data)
    scrollToBottom()
})

function addMessage(isOwnMsg,data){
    clearTyping()
    const element=`
             <li class="${isOwnMsg?"message-right":"message-left"}">
                <p class="message">
                    ${data.message}
                    <span>${data.name} | ${moment(data.dateTime).fromNow()}</span>
                </p>
            </li>`

            messageContainer.innerHTML +=element
            scrollToBottom()
}

function scrollToBottom(){
    messageContainer.scrollTo(0,messageContainer.scrollHeight)
}

messageInput.addEventListener("focus",(e)=>{
    socket.emit("feedback",{
        feedback:`${nameInput.value} typing..`
    })
})
messageInput.addEventListener("keypress",(e)=>{
    socket.emit("feedback",{
        feedback:`${nameInput.value} typing..`
    })
})
messageInput.addEventListener("blur",(e)=>{
    socket.emit("feedback",{
        feedback:``
    })
})
socket.on("feedback",(data)=>{
    clearTyping()
    const element=`
            <li class="message-feedback">
                <p class="feedback" id="feedback">
                    ${data.feedback}
                </p>
            </li>`
            messageContainer.innerHTML+=element
            scrollToBottom()
})

function clearTyping(){
    document.querySelectorAll('li.message-feedback').forEach(element=>{
        element.parentNode.removeChild(element)
    })
}