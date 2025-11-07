let chatbotMsglist = ["hi", "helo", "how are you", "how can i assist you", "thank you", "visit again", "have a nice day"]

let chatContainerEl = document.getElementById("chatContainer");

let userInputEl = document.getElementById("userInput");
 
function sendMsgToChatbot() {

   let userMsg = userInputEl.value;


   let msgContainerEl = document.createElement("div");
   msgContainerEl.classList.add("msg-to-chatbot-container");
   chatContainerEl.appendChild(msgContainerEl);

   let userMsgEl = document.createElement("span");
   userMsgEl.textContent = userMsg;
   userMsgEl.classList.add("msg-to-chatbot");
   msgContainerEl.appendChild(userMsgEl);

   userInputEl.value = "";
   getReplyFromChatbot();
}

function getReplyFromChatbot() {

   let noOfChatbotMsgs = chatbotMsglist.length;
   let chatbotMsg = chatbotMsglist[Math.ceil(Math.random() * noOfChatbotMsgs) - 1];

   let msgContainerEl = document.createElement("div");
   msgContainerEl.classList.add("msg-from-chatbot-container");
   chatContainerEl.appendChild(msgContainerEl);

   let chatbotMsgEl = document.createElement("span");
   chatbotMsgEl.textContent = chatbotMsg;
   chatbotMsgEl.classList.add("msg-from-chatbot");
   msgContainerEl.appendChild(chatbotMsgEl);

}