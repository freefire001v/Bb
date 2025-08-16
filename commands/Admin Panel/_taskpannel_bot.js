/*CMD
  command: /taskpannel_bot
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Admin Panel
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}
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
