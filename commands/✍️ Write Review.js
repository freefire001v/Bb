/*CMD
  command: ✍️ Write Review
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: *✍️ Wʀɪᴛᴇ ʏᴏᴜʀ ʀᴇᴠɪᴇᴡ ʜᴇʀᴇ....*

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var revi = Bot.getProperty("Review_le" + user.telegramid)
if (revi == false || !revi) {
  let free = new Date().toLocaleString("en-US", {
    timeZone: "Asia/kolkata"
  })
  var dt = Libs.DateTimeFormat.format(free, "dd/mm/yyyy")
  var tm = Libs.DateTimeFormat.format(free, "h:MM:ss T")
  var dxy = Libs.DateTimeFormat.format(free, " dddd")
  var date = dxy + " " + dt + " - " + tm + "M"
  let ranom = Libs.Random.randomInt(1, 9999999999)
  var random = "revi" + ranom
  var raushan =
    date +
    "#-#-#" +
    user.first_name +
    "#-#-#" +
    user.telegramid +
    "#-#-#" +
    message
  Bot.setProperty(random, raushan)
  Api.sendMessage({
    chat_id: Bot.getProperty("adminID"),
    text:
      "<b>✏️ New Review Received <a href='tg://user?id=" +
      user.telegramid +
      "'>" +
      user.first_name +
      "</>\n\n✅ Approve: </> <code>/review " +
      random +
      "</code>\n\n<b>📬 Review Message:</> " +
      message,
    parse_mode: "html"
  })
  Bot.sendMessage("*❤️ Thank you for your review!*")
} else {
  Bot.sendMessage("*👌 You Have Already Given Review*")
}
