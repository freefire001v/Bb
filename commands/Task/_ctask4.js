/*CMD
  command: /ctask4
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Task
  answer: *📷 Send The Demo Of Your Task*
  keyboard: 
  aliases: 
  group: 
CMD*/

if (request.photo) {
  User.setProperty("usertask5", request.photo[0].file_id)
  Bot.runCommand("/ctask5")
  return
}
