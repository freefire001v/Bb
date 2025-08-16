/*CMD
  command: /fakescriptorder
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var mm = User.getProperty("private")
Api.editMessageText({
  message_id: mm,
  text: "<b>⛑️ How Much You Want To Add Fake User? </>",
  parse_mode: "html",
  disable_web_page_preview: true,
  reply_markup: {
    inline_keyboard: [[{ text: "⬅️ Return", callback_data: "/addfakeall" }]]
  }
})
Bot.runCommand("/fakescriptorder#2")

