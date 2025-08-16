/*CMD
  command: /gppost
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Group Post
  answer: Send Photo To Post
  keyboard: 
  aliases: 
  group: 
CMD*/

Bot.inspect(request)
var hh = "*🥵 Nᴇᴡ Oᴘᴛɪᴏɴ Aᴅᴅᴇᴅ Iɴ Oᴜʀ Bᴏᴛ....\n Cʜᴇᴄᴋ Uᴘᴇʀ Pʜᴏᴛᴏ...😷*"
Api.sendPhoto({
  chat_id: "@purchasealert", 
  photo: request.photo[0].file_id, 
  caption: hh, //request.captain, 
  parse_mode:"markdown", 
  disable_web_page_preview:true, 
  reply_markup:{inline_keyboard: 
    [[
    {
      text:"🤖 @"+bot.name+"",
      url:"https://telegram.me/"+bot.name+""
    }
    ]]
 }
})

Bot.sendMessage("Sent")
