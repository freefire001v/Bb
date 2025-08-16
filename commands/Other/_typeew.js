/*CMD
  command: /typeew
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Other
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var text = ""
for(var i in params.split("")){

Api.editMessageText({
message_id: options.result.message_id,
text: text + params.split("")[i] + "|"
})

Api.editMessageText({
message_id: options.result.message_id,
text: text + params.split("")[i] 
})
text += params.split("")[i]
}
