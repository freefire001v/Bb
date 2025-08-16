/*CMD
  command: /onfinal
  help: 
  need_reply: 
  auto_retry_time: 
  folder: PassLogin
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

if (!options) {
  Bot.sendMessage("*Don't Run Manually*")
  return
}
Api.pinChatMessage({
  chat_id: chat.chatid,
  message_id: options.result.message_id
})

