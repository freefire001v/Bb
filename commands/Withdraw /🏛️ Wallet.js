/*CMD
  command: 🏛️ Wallet
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Withdraw 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var profile = User.getProperty("profile")
if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}

var cur = Bot.getProperty("cur")
var balance = Libs.ResourcesLib.userRes("balance")
var userwith = Libs.ResourcesLib.userRes("userwith")

var withamount = User.getProperty("withamount")


var tt =`<b>👤 Name :</> <code>${user.first_name}</>

<b>💵 Balance :</> <code>${balance.value()}</> <b>${cur}</>

<b>💰 Total Withdraw :</> <code>${userwith.value()}</><b>${cur}</>`

  Bot.sendMessage(tt)
