/*CMD
  command: ℹ️ Info & Faqs
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Other

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}
var tt = `👋 *Hello Dear* , I'm A Script Seller Bot. Have Many More Script Seller Bots On Telegram But They Not Provide Best Service And Support Please Try One Time Me And Invite Your Friends Here. 

*Deposit Option :* Here Have More Deposit Option For Deposit And Get Fund Click On Get Fund Here You Can Deposit Through INR

*Here Have More Feature Try Now*`

Bot.sendMessage(tt) 
