/*CMD
  command: /gppost3
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Group Post
  answer: Type *send* To Send The Message in group
  keyboard: 
  aliases: 
  group: 
CMD*/

var bre = "Send"
if(message == bre){
Bot.inspect(request)
var hh = "*🥵 If You Face Any Problem In Our Bot Just Create A Support Ticket .....\n Cʜᴇᴄᴋ Uᴘᴇʀ Pʜᴏᴛᴏ...😷*"
var ph ="https://t.me/ddddddd7890/58"
Api.sendPhoto({
  chat_id: "@purchasealert", 
  photo: ph, 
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
}
