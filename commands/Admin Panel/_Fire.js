/*CMD
  command: /Fire
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Admin Panel
  answer: 
  keyboard: 
  aliases: fire
  group: 
CMD*/

var int =[[{text:"🧡 Join Our Channel 💚", url:"https://t.me/purchasealert"}],[{text:"✅ Proceed", callback_data:"/joined"}]]
Api.sendPhoto({
  photo: "https://t.me/ddddddd7890/49",
  caption: "👋 <b>Hey </b> "+user.first_name+"! \n\n<i>💧 Must Join Our Channel Before Using The Bot Absolutely free.</i>\n\n<b>🩷 Join Our</b> <a href='https://t.me/purchasealert'>Alert Channel</a>", 
  parse_mode:"html",
  disable_web_page_preview: true, 
  reply_markup: {inline_keyboard: int}
})
