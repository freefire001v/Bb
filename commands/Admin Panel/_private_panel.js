/*CMD
  command: /private_panel
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Admin Panel

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: p
  group: 
CMD*/

var mm = User.getProperty("private")
var key = Bot.getProperty("marchant_key", "⛔️ Not Set")
var api = Bot.getProperty("token", "⛔️ Not Set")
var adm = Bot.getProperty("admin_chat")
let url = Libs.Webhooks.getUrlFor({
  command: "onBBPointIncome"
})
var am = "<a href='tg://user?id=" + adm + "'>" + adm + "</a>"
var total = Libs.ResourcesLib.anotherChatRes("status", "global").value()
var mail = Bot.getProperty("service_mail", "⛔️ Not Set")
if (adm == user.telegramid) {
  var pi =
    "<b>🎉 Welcome, Here You Can Manage Your Bot With a Single Options. </>\n\n<i>Here are Some Options You Need To Set For This bot Else Bot Won't Work Properly:</>\n\n🪙 <b>Marchant Key:</> <code>" +
    key +
    "</>\n\n🔑 <b>BB Api:</> <code>" +
    api +
    "</>\n\n<b>👨‍💻 Admin:</> " +
    am +
    "\n\n<b>👥 Total User:</> " +
    total +
    "\n\n<b>⏳ Iteration Used:</> " +
    iteration_quota.progress +
    "\n\n⛓ <b>Webhook Url: <code>" +
    url +
    "</>\n\n</>🤖 <b>Bot Name:</> @" +
    bot.name +
    "\n\n⚠ <b>Warning:</>\n<i> When Using This Panel Please Don't Send Any Other Command  or it May Spoil Your Work.</>"
  var inlkey = [
    [
      { text: "⚙ Main Setting", callback_data: "/main_setting" },
      { text: "👤 User Setting", callback_data: "/user_setting" }
    ],
    [
      { text: "🔉 Mass Setting", callback_data: "/mass_setting" },
      { text: "🤖 Bot Manage", callback_data: "/manage_bot" }
    ],
    [
{ text: "💥 Ads Manager", callback_data: "/adsmanager" },
    { text: "🛒 Store Setting", callback_data: "/setting_store 1" }],
[{ text: "🌹 Group Post", callback_data: "/group_post" }],
    [{ text: "Send Bot 😀", callback_data: "/sendbot1" }],
[
      { text: "📀 Task Manager ", callback_data: "/ctask" },
      { text: "🗄️ Iteration", callback_data: "/iteration" }
    ],[{ text: "✔️ Bot Verify Manage", callback_data: "/taskpannel_bot" }
    ]
]
  if (request.message_id) {
    Api.deleteMessage({ message_id: mm })
    Api.deleteMessage({ message_id: request.message_id })
    Api.sendMessage({
      text: pi,
      parse_mode: "html",
      on_result: "/private",
      reply_markup: {
        inline_keyboard: inlkey
      }
    })
  } else {
    Api.editMessageText({
      message_id: mm,
      text: pi,
      parse_mode: "html",
      disable_web_page_preview: true,
      reply_markup: { inline_keyboard: inlkey }
    })
  }
  return
}

