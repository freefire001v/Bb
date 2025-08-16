/*CMD
  command: 🛍 Sellers Account 🛍
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Seller Panel

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: /selleraccount, /sp
  group: 
CMD*/

if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}
var sl = User.getProperty("Seller_Hai")
var sl = Bot.getProperty("Seller_Panel")
if (sl == "✅") {
  var ph = "https://t.me/ddddddd7890/17"
  var bal = Libs.ResourcesLib.userRes("sc")
    .value()
    .toFixed(5)
  var sold = Libs.ResourcesLib.userRes("sold").value()
  var cur = Bot.getProperty("cur")
  if (!sl || sl == null || sl == undefined) {
    var tt =
      "<b>❌ Sorry your Seller Account not Found! </b>\n\n<i>Click 📣 Create to Create an Account Now.</i>"
    var inlkey = [[{ text: "📣 Create Account", callback_data: "/cr_acc" }]]
  } else {
    var tt = `<b>🖤 Welcome to Seller Panel! 

👤 Account ID:</> <code>${chat.chatid}</>

<b>💎 Panel Balance:</> <code>${bal}</> <b>${cur}</>

<b>🛒 You have Sold:</> ${sold} <b>Stuff(s) in Total!</>`
    var inlkey = [
      [
        { text: "➕ Add Script", callback_data: "/add_script" },
        { text: "🪫 My Script's", callback_data: "/my_sell 1" }
      ],
      [{ text: "💎 Withdraw", callback_data: "/withdraw" }]
    ]
  }
  Api.sendPhoto({
    photo: ph,
    caption: tt,
    parse_mode: "html",
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: inlkey }
  })
} else {
  Bot.sendMessage("*🚯 Seller Panel Has Been Currently Disabled..*")
}

