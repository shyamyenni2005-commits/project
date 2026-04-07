const chatWin = document.getElementById("chatWin");
const chatBox = document.getElementById("chatBox");
const input = document.getElementById("input");
const micBtn = document.getElementById("micBtn");

function toggleChat(){
chatWin.classList.toggle("open");
}

function sendMessage(){
let msg = input.value.trim();
if(!msg) return;

addMessage(msg,"user");
input.value="";

let typing = addTyping();

fetch("http://localhost:5005/webhooks/rest/webhook",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({sender:"user",message:msg})
})
.then(res=>res.json())
.then(data=>{
typing.remove();

```
if(!data.length){
  addMessage("No response","bot");
  return;
}

data.forEach((d,i)=>{
  setTimeout(()=>{
    addMessage(d.text,"bot");
  },i*500);
});
```

})
.catch(()=>{
typing.remove();
addMessage("Server error","bot");
});
}

function addMessage(text,type){
let div=document.createElement("div");
div.className="msg "+type;
div.innerText=text;
chatBox.appendChild(div);
chatBox.scrollTop=chatBox.scrollHeight;
}

function addTyping(){
let div=document.createElement("div");
div.className="msg bot";
div.innerText="Typing...";
chatBox.appendChild(div);
return div;
}

/* ENTER KEY */
input.addEventListener("keydown",e=>{
if(e.key==="Enter"){
sendMessage();
}
});

/* VOICE */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

if(SR){
const rec = new SR();
let active=false;

micBtn.onclick=()=>{
if(active){ rec.stop(); return; }
rec.start();
active=true;
micBtn.classList.add("mic-active");
};

rec.onresult = e=>{
input.value = e.results[0][0].transcript;
sendMessage();
};

rec.onend = ()=>{
active=false;
micBtn.classList.remove("mic-active");
};
}
