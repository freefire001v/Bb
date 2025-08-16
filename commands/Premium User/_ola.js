/*CMD
  command: /ola
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Premium User
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

Api.sendMessage({
  text: "Hey Please Send Your Name",
  parse_mode: "Markdown",
  reply_markup: { force_reply: true, input_field_placeholder: "Input Your Name Here!" }
})
