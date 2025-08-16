/*CMD
  command: /addfakeall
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

var adm = Bot.getProperty("admin_chat")
var mm = User.getProperty("private")
var pi =
  '<a href="' +
  "tg://user?id=" +
  user.telegramid +
  '">' +
  user.first_name +
  "</a>" +
  " <b>Select an method from the list bellow that you want to add as fake statisticts</b>"
var inlkey = [
  [{ text: "➕ Add Fake Users", callback_data: "/fakeuser" }],
  [
    {
      text: "➕ Add Fake Script Order",
      callback_data: "/fakescriptorder"
    }
  ],
  [{ text: "⬅️ Back To Settings ", callback_data: "/main_setting" }]
]
if (adm == user.telegramid) {
  Api.editMessageText({
    message_id: mm,
    text: pi,
    parse_mode: "html",
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: inlkey }
  })
  return
}

