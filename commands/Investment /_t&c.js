/*CMD
  command: /t&c
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Investment 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}
var tt = `👋 *Hello Dear* , *This Investment Amount is Only Available For Bot Use \n\n We Will Not Refund Any Amount strictly \n\n Premium Members Can Get Withdraw Of Investment Plan upto 150 \n\n If Premium Members Purchase the Premium & Pro Plan with Deposit Amount \n\n If Purchase Through Discount or Any Coupon About Conditions Will not Apply \n\n Bot Owner Has Right to Change Terms and conditions at any time*

*Deposit Option : Here Have More Deposit Option For Deposit And Get Fund Click On Get Fund Here You Can Deposit Through INR*

*Here Have More Feature Try Now*`

Bot.sendMessage(tt) 
