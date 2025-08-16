/*CMD
  command: /checksub2
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Channel Sub Checker
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var result = options.result
Api.answerCallbackQuery({
  callback_query_id: request.id,
  text: "🧶 Refresh Successfully!.",
  show_alert: true
})

Api.sendMessageText({ 
  chat_id: "@purchasealert",// chat Id Here
  message_id:"545", //message id here
  text: " *🚀 Current Members In Channel Are "+result+".*",
  parse_mode:"markdown", disable_web_page_preview: true, 
  reply_markup: {
    inline_keyboard: [
      [{ text: "🔄 ʀᴇғʀᴇsʜ", callback_data: "/checksub2"}]
    ] }
})
