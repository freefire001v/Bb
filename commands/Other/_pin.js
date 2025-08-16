/*CMD
  command: /pin
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Other
  answer: Send 
  keyboard: 
  aliases: 
  group: 
CMD*/

let text = "+message +"
Api.sendMessage({  
text: message,  
on_result: "/pin2"  
})
