/*CMD
  command: /PM
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: *send massage to user*

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var tgid = options.tgid
Api.sendMessage({
chat_id: tgid,
text: "* "+message+"*",
parse_mode: "markdown" })
Bot.sendMessage("*📞 Message Sended To User = "+tgid+"*")
