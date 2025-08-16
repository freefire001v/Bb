/*CMD
  command: Textbdcast2
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Broadcast 
  answer: 😎* Sᴇɴᴅ ᴛʜᴇ ᴍᴇssᴀɢᴇ ᴛᴏ ʙʀᴏᴀᴅᴄᴀsᴛ*
  keyboard: 
  aliases: 
  group: 
CMD*/

var adm = Bot.getProperty("adminID")
if(user.telegramid =! adm) {
  Bot.sendMessage("Aʀᴇ Yᴏᴜ Sᴇʀɪᴏᴜs ? 😂\n")
  return
}else{

var fullBotUsers = Bot.getProperty("wholeUsers")
if (message.length > 10000) {
  Bot.sendMessage("Mᴇssᴀɢᴇ ɪs ᴛᴏ sʜᴏʀᴛ.")
 Bot.runCommand("Broadcastt") 
return
}
for (var index in fullBotUsers) {
  var info = fullBotUsers[index]
  var polll = [[{text:"🎤 Tᴀʟᴋ Tᴏ Aᴅᴍɪɴ", callback_data:"/replyadmin_sos"}]]  
  Api.sendMessage({
    chat_id: info,
    text: "*🔊 Aᴅᴍɪɴ ~ BʀᴏᴀᴅCᴀsᴛ\n\n"+message+"*",
    parse_mode: "markdown", 
    disable_web_page_preview: true, 
    reply_markup:{inline_keyboard: polll}
  })
}
Bot.sendMessage("*✔️ Bʀᴏᴀᴅ Cᴀsᴛ sᴇɴᴅ ᴛᴏ ᴀʟʟ ᴀᴄᴛɪᴠᴇ ᴜsᴇʀs *\n\n🔥Yᴏᴜʀ BʀᴏᴀᴅCᴀsᴛ ᴡᴀs: \n\n"+message+"")
}
