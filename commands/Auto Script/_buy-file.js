/*CMD
  command: /buy-file
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Auto Script

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Api.deleteMessage({ message_id: request.message_id })
var mm = User.getProperty("buying")
var cl = Bot.getProperty("Dis" + message)
var cur = Bot.getProperty("cur")
var id = User.getProperty("file&id")
if (!cl) {
  var tt = "⚠️ <b>Invalid Discount Code. </>"
  Api.editMessageText({
    message_id: mm,
    text: tt,
    parse_mode: "html",
    disable_web_page_preview: true
  })
  Bot.runCommand("/buy-file")
  return
}
if (cl == "already") {
  var tt = "<b>🍯 This Discount Code Already Used.</>"
  Api.editMessageText({
    message_id: mm,
    text: tt,
    parse_mode: "html",
    disable_web_page_preview: true
  })
  Bot.runCommand("/buy-file")
  return
}
var ff = Bot.getProperty("Uploaded" + id)
var name = ff.file_name
var prcc = cl
var fix = ff.file_prc
var prc = fix - parseInt(prcc)
var ddd = (prcc / fix) * 100
var dd = 100 - ddd
if (fix > prcc) {
  Api.editMessageText({
    message_id: mm,
    text: `🤧 <b>Sorry You Can Use Discount Code On This Script

➡️ Reason:</> This Script Price Has Been Less Than Of Discount Code. Must Need Script Price Greater Than Discount Value.`,
    parse_mode: "html"
  })
  return
}
var tt =
  "<b>✅ Discount Code Successfully Applied.\n\n📚 Script Name:</> " +
  name +
  "\n\n<b>💰 Price:</> <s>" +
  fix +
  "</> " +
  prc.toFixed(2) +
  " <b>" +
  cur +
  "\n\n➡️ If Are You Sure Then Click On '✅ Proceed'</>"

var inl = [[{ text: "✅ Proceed", callback_data: "/file_get " + id }]]
User.setProperty("code_hai", true)
User.setProperty("code_amo", cl)
User.setProperty("code_dis", message)
Api.editMessageText({
  message_id: mm,
  text: tt,
  parse_mode: "html",
  disable_web_page_preview: true,
  reply_markup: {
    inline_keyboard: inl
  }
})

