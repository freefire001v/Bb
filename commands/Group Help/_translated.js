/*CMD
  command: /translated
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Group Help

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Api.sendChatAction({
  action: "typing"
})
Api.sendChatAction({
  action: "typing"
})
Api.sendChatAction({
  action: "typing"
})
Api.sendChatAction({
  action: "typing"
})
Api.sendChatAction({
  action: "typing"
})
var json = JSON.parse(content)
var trans = json.text
Bot.sendMessage("(*Translted ➜" + params.split("-")[1] + "*) \n\n" + trans, {
  is_reply: true
})

