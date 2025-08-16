/*CMD
  command: /tdes
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Task
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var p = params

User.setProperty("editDes", p)
Bot.runCommand("/editDes#423")
