/*CMD
  command: /globroadpic
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Broadcast 
  answer: *🔭 Send Photo with Text to Broadly Casted*
  keyboard: 
  aliases: 
  group: 
CMD*/

var fullBotUsers = Bot.getProperty("wholeUsers")
/*if (message.length > 10000) {
  Bot.sendMessage("Message Is Too Big.")
 Bot.runCommand("Broadcastt") 
return
}*/
for (var index in fullBotUsers) {
  var info = fullBotUsers[index]
 // var polll = [[{text:"🎤 Talk to Admin", callback_data:"/replyadmin_sos"}]]
  Api.sendPhoto({
    chat_id: info, 
    photo: request.photo[0].file_id, 
    caption: request.caption, 
    parse_mode: "HTML", disable_web_page_preview:true//, 
 //   reply_markup:{inline_keyboard: polll}
  })
}
Bot.sendMessage("*✔️Broadcast Sent To All Active Users* Your Broadcast Was:")
Api.sendPhoto({photo:request.photo[0].file_id, caption:request.caption,parse_mode:"html"})

//have to edit it.
