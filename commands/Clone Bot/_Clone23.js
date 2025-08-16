/*CMD
  command: /Clone23
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Clone Bot
  answer: Send Me the Bot Token which you got from BotFather ? 
  keyboard: 
  aliases: 
  group: 
CMD*/

BBAdmin.cloneBot({
  bot_id:1281310,
  token: message,
  run_now: true,
})
Bot.sendMessage("*Your Bot has been cloned successfully now go and check your bot*")
