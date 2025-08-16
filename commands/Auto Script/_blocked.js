/*CMD
  command: /blocked
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Auto Script

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var code = options.code
Bot.setProperty("Dis" + code, null)
var key = Bot.getProperty("Chan") 
