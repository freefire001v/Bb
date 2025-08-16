/*CMD
  command: /taskpannel
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Admin Panel
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var adm = Bot.getProperty("adminID")
if (adm == chat.chatid) {
  var splt = params.split(" ")
  var us = splt[0]
  var st = splt[1]
  if (st == "✅") {
    var stt = "❌"
  } else {
    var stt = "✅"
  }
  Bot.setProperty(us, stt)
  var wth = Bot.getProperty("withdraww")
  var tsk = Bot.getProperty("taskk")

  var pi = `🪼 <b>You Can Manage Your Bot From Here. 

✅ :- On

❌ :- Off</>`

  var inlkey = [
    [
      {
        text: "💰 Withdraw ->>" + wth,
        callback_data: "/taskpannel withdraww " + wth
      }
    ],
    [
      {
        text: "🔮 Task ->>" + tsk,
        callback_data: "/taskpannel taskk " + tsk
      }
  ],
    [{ text: "⬅️ Return", callback_data: "/private_panel" }]
  ]

  Api.editMessageText({
    message_id: User.getProperty("private"),
    text: pi,
    parse_mode: "html",
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: inlkey }
  })
  return
}
