/*CMD
  command: /settheme
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Details

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

User.setProperty("menu",params)
Bot.sendMessage("*✅ Theme Set Successful*") 

Bot.runCommand("M")

