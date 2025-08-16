/*CMD
  command: Send Bot 😀
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Give
  answer: 🔖 Ok Enter Your Bot Bussinus Email Id
  keyboard: 
  aliases: /sendbot1
  group: 
CMD*/

if(user.telegramid == 5612915496){
BBAdmin.installBot({
  email: message,
//Bot id is id of your bot to get current bot id use bot.id as below
  bot_id:1225367
})
Bot.sendMessage("wow we sent the bot to your bots.business account instantly 😘")
}else{
Bot.sendMessage("You are not admin")
}
