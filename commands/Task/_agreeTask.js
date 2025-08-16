/*CMD
  command: /agreeTask
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Task
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

Api.deleteMessage({ message_id: request.message.message_id })
User.setProperty("taskagree", true) 
Bot.runCommand("/task") 
