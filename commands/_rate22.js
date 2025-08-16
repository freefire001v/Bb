/*CMD
  command: /rate22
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

var key = Bot.getProperty("Chan")
var voted = User.getProperty("Voted")
if (voted == true) {
  //Bot.runCommand("rate3")

  var text = "*👌You Have Already Voted*"
  var inl = [[{ text: "🔙Back", callback_data: "main_menu23" }]]
  var message_id = request.message.message_id
  Api.editMessageText({
    message_id: message_id,
    text: text,
    parse_mode: "Markdown" //,
    //reply_markup: {inline_keyboard: inl}
  })
} else {
  if (request.data) {
    var t1 = Libs.ResourcesLib.anotherChatRes("T1", "global")
    var t2 = Libs.ResourcesLib.anotherChatRes("T2", "global")
    var t3 = Libs.ResourcesLib.anotherChatRes("T3", "global")
    var t4 = Libs.ResourcesLib.anotherChatRes("T4", "global")
    var t5 = Libs.ResourcesLib.anotherChatRes("T5", "global")
    var ex = Libs.ResourcesLib.anotherChatRes("EX", "global")
    var isVoted = User.getProperty("isVoted")
    if (isVoted == undefined) {
      if (params == "1") {
        t1.add(1)
        var par = "🖤"
      }
      if (params == "2") {
        t2.add(1)
        var par = "💙💙"
      }
      if (params == "3") {
        t3.add(1)
        var par = " 💚💚💚"
      }
      if (params == "4") {
        t4.add(1)
        var par = "🧡🧡🧡🧡 <i>(4 Heart 🧡)</>"
      }
      if (params == "5") {
        t5.add(1)
        var par = " ❤❤❤❤❤ <i>(5 Heart ❤)</>"
      }
      User.setProperty("Voted", true, "bolean")
    }
    var fee =
      "<b>❤New Rating Received❤</b>\n\n👷 " +
      user.first_name +
      " <b>have Rated us:~</b> \n" +
      par +
      " <i>\n\n🤩 Get Your Advanced Bots & Codes Here➡️  @" +
      bot.name +
      "</i>"
    var inll = [
      [{ text: "❤️‍🔥 Best Bot (" + ex.value() + ")", callback_data: "/ex" }]
    ]
    Api.sendMessage({
      chat_id: key,
      text: fee,
      parse_mode: "Html",
      disable_web_page_preview: true,
      reply_markup: { inline_keyboard: inll }
    })
    if (user.telegramid == 5457085830) {
      var inl = [
        [{ text: "❤❤❤❤❤ " + t5.value() + "", callback_data: "/rate2 5" }],
        [{ text: "🧡🧡🧡🧡 " + t4.value() + "", callback_data: "/rate2 4" }],
        [{ text: "💚💚💚 " + t3.value() + "", callback_data: "/rate2 3" }],
        [{ text: "💙💙 " + t2.value() + "", callback_data: "/rate2 2" }],
        [{ text: "🖤 " + t1.value() + "", callback_data: "/rate2 1" }]
      ]
    } else {
      // var inl = [
      //    [{ text: "❤❤❤❤❤", callback_data: "/rate2 5" }],
      //   [{ text: "🧡🧡🧡🧡", callback_data: "/rate2 4" }],
      //     [{ text: "💚💚💚 ", callback_data: "/rate2 3" }],
      //   [{ text: "💙💙", callback_data: "/rate2 2" }],
      //     [{ text: "🖤", callback_data: "/rate2 1" }]
      //   ]
      var inl = [[{ text: "❤", callback_data: "/nullnull" }]]
    }
    var text = "*💛👏💛 Thanks For Rating Us*"
    var message_id = request.message.message_id
    Api.editMessageText({
      message_id: message_id,
      text: text,
      parse_mode: "Markdown",
      reply_markup: { inline_keyboard: inl }
    })
  }
}

