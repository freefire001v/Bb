/*CMD
  command: /upipay2
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: *💸 How Much Amount You Send?*

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Bot.setProperty("amount", data.message, "string")
Bot.setProperty("user_name", user.first_name, " string")
Bot.runCommand("/upipay3")

