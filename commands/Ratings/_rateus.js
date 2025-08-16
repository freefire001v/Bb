/*CMD
  command: /rateus
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Ratings

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: /feedback, ❤ rate, /rate
  group: 
CMD*/



var t1 = Libs.ResourcesLib.anotherChatRes("T1", "global")
var t2 = Libs.ResourcesLib.anotherChatRes("T2", "global")
var t3 = Libs.ResourcesLib.anotherChatRes("T3", "global")
var t4 = Libs.ResourcesLib.anotherChatRes("T4", "global")
var t5 = Libs.ResourcesLib.anotherChatRes("T5", "global")
if (user.telegramid == 1789993737) {
  var but = [
    [{ text: "❤❤❤❤❤ - " + t5.value() + "", callback_data: "/rate22 5" }],
    [{ text: "🧡🧡🧡🧡 - " + t4.value() + "", callback_data: "/rate22 4" }],
    [{ text: "💚💚💚 - " + t3.value() + "", callback_data: "/rate22 3" }],
    [{ text: "💙💙 - " + t2.value() + "", callback_data: "/rate22 2" }],
    [{ text: "🖤 - " + t1.value() + "", callback_data: "/rate22 1" }]
  ]
} else {
  var but = [
    [{ text: "❤❤❤❤❤", callback_data: "/rate22 5" }],
    [{ text: "🧡🧡🧡🧡", callback_data: "/rate22 4" }],
    [{ text: "💚💚💚", callback_data: "/rate22 3" }],
    [{ text: "💙💙", callback_data: "/rate22 2" }],
    [{ text: "🖤", callback_data: "/rate22 1" }]
  ]
}

//var xxyz = "*Please  Rate Us📍\n\n🌟🌟🌟🌟🌟 - Amazing\n🌟🌟🌟🌟 - Good\n🌟🌟🌟 - Average\n🌟🌟 - Ok\n🌟 - Waste*"
var xxyz = "💖 *Please Rate Us :*"
Api.sendMessage({
  text: xxyz,
  parse_mode: "markdown",
  disable_web_page_preview: true,
  reply_markup: { inline_keyboard: but }
})

