/*CMD
  command: /passlog
  help: 
  need_reply: 
  auto_retry_time: 
  folder: PassLogin
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var fullBotUsers = Bot.getProperty("wholeUsers", [])
var already = User.getProperty("already")
if (!already) {
  fullBotUsers.push(user.telegramid)
  Bot.setProperty("wholeUsers", fullBotUsers, "json")
  User.setProperty("already", user.telegramid, "text")
}

var button = [
  [
    { title: "📫Login", command: "login" },
    { title: "🧿Register", command: " register " }
  ]
]

Bot.sendInlineKeyboard(button, "*Hey*, \n_Welcome To Security Pin Bot_")
function hello(message) {
  var greetings = ""

  Bot.sendMessage(greetings + message)
}

