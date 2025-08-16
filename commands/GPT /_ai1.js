/*CMD
  command: /ai1
  help: 
  need_reply: 
  auto_retry_time: 
  folder: GPT 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var data = JSON.parse(content)
var ai = data.answer
Bot.sendMessage("*Here Is My Answer*\n\n"+ai+"")
