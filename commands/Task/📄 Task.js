/*CMD
  command: 📄 Task
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Task
  answer: 
  keyboard: 
  aliases: /task
  group: 
CMD*/

if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}
var tsk = Bot.getProperty("taskk")
if (tsk == "✅") {var ag = User.getProperty("taskagree")
if (!ag) {
  var tto = `*👍 Read Our Agreement Then Click On Agree.*
  
_1️⃣ Please Do The Tasks Honestly And To The Best Of Your Ability.

2️⃣ All Task Buyers Are Resposible To Check Completed Work.

3️⃣ Tasks Are Auto Approved After 24 Hours.

4️⃣ Any Illegal Activities Will Find Balance Will Be Detected

5️⃣ Admin Has Right To Alter T&C At Any Time`
  Bot.sendInlineKeyboard([[{ title: "👍 Agree", command: "/agreeTask" }]], tto)
  return
}
var codeList = Bot.getProperty("TaskJsonList")
if (!codeList) {
  Bot.sendMessage("*😔 No Task Available For Do*")
  return
}

for (var index in codeList) {
  var name = codeList[index].name

  var bbi = Bot.getProperty("Task+" + name)
  var nam = bbi.name
  var des = bbi.des
  var clm = bbi.claim
  var rew = bbi.payment
  var id = bbi.id
  var demo = bbi.demo
  var cat = bbi.cat
  var link = bbi.link
  if (cat == "tg") {
    var line = "https://t.me/" + link
  } else {
    var line = link
  }
  var use = Libs.ResourcesLib.anotherChatRes("total_claimed", id).value()
  var tol = clm - use
  var to = tol

  var ll =
    "\n\n• ━━━━━━━━━━━━━━━━━ •\n🕰<b> Hurry Up Only</><code> " +
    to +
    "</><b> Can Complete This Task</>"

  var ttxt =
    "<b>🆔 Task ID:</> #" +
    id +
    
"\n\n• ━━━━━━━━━━━━━━━━━ •\n\n👁️<b> Task Title:</> " +
   name +
    "\n\n<b>📃 Description:</> <i>" +
   des +

    "</>\n\n<b>💲 Reward:</> " +
   rew +
    " <b>INR\n\n👤 User:</> " +
  use +
    "<b>/</>" +
 
   clm +
    "" +
    ll +
    "•"
  var inl = [
    [
      { text: "↗️ Visit Now", url: line },
      { text: "ℹ️ Submit Details", callback_data: "/submit_ss " + nam }
    ],
    [
      {
        text: "🌺 Demo 🧾",
        callback_data: "/ddemo " + nam
      }
    ]
  ]
  var cm = Bot.getProperty(name + "" + user.telegramid + "" + rew + "" + id)
  var stt = Bot.getProperty("Status?" + name)
  if (stt == "On") {
    //   if (cm == true) {
    // Bot.sendMessage("*✅ You Have Already Completed This Task* - " + name)
    //   } else {
    Api.sendMessage({
      text: ttxt,
      parse_mode: "html",
      reply_markup: { inline_keyboard: inl }
    })
    //  }
  }
}
}else {
  Bot.sendMessage("*🚯 Task Has Been Currently Disabled..*")
}

