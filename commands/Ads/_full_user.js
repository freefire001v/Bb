/*CMD
  command: /full_user
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Ads
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var FullBotUser = Bot.getProperty("FullBotUser", "😞 No User")
Api.sendMessage({
  text: `<b>📊 List Of All User(s) In @${bot.name} Are Given Below. 
 
${FullBotUser}</b>`,
  parse_mode: "html"
})
// made by @Privates_Bots
