/*CMD
  command: mmid
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Task Admin
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

let msg_id = options.result.message_id
User.setProperty("adminid", msg_id, "integer")

