/*CMD
  command: /userdetails 
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Ads
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

if (user.username != undefined) {
  var hh = "@" + user.username + ""
} else {
  var hh = user.first_name
}

User.setProperty("UserDone", true, "boolean")
var stat = Libs.ResourcesLib.anotherChatRes("status", "global")
var FullBotUser = Bot.getProperty("FullBotUser")
  ? Bot.getProperty("FullBotUser")
  : []

if (!FullBotUser.includes(hh)) {
  FullBotUser.push(hh)
  Bot.setProperty("FullBotUser", FullBotUser, "json")
}

//Add on /start bjs on top
 
