/*CMD
  command: PM
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Broadcast 
  answer: Enter your message for the user.
  keyboard: 
  aliases: 
  group: 
CMD*/

 var tgid = options.tgid
Api.sendMessage({
chat_id: tgid,
text: "*💬 Message From Admin\n➖➖➖➖➖➖➖➖➖➖➖➖\n➡️ Admin Messsage = "+message+"*",
parse_mode: "markdown" })
Bot.sendMessage("*📞 Message Sended To User = "+tgid+"*")
