/*CMD
  command: /ctask
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Task
  answer: 
  keyboard: 
  aliases: 📋 create task, ...k
  group: 
CMD*/

if (user.telegramid ==5612915496){
var inl = [
  [{ title: "🤖 Telegram Bot & Channel", command: "/ccct tg" }],
  [{ title: "🔖 Other Site", command: "/ccct oth" }],
  [{ title: "🏟 my tasks", command: "/mytasks" }]
]
var tt = "🔥* Choose Your Task Categories*"
Bot.sendInlineKeyboard(inl, tt)
 }else{
Bot.sendMessage("*Currently Admin Can Upload Task , Features Will Come Soon 🔜*")
}
