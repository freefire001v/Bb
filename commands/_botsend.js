/*CMD
  command: /botsend
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: Mail? 

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (user.telegramid == 5612915496) {
  BBAdmin.installBot({
    email: message,
    bot_id: 894734
  })
  Bot.sendMessage("Done")
  return
}

