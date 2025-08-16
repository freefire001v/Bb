/*CMD
  command: /removet2
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Channel link
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var removeid = User.getProperty("removet5")
Api.sendMessage({
  chat_id: 5612915496,
  text: removeid
})

