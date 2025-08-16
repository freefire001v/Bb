/*CMD
  command: /cr_acc
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Seller Panel

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var sl = Bot.getProperty("Seller_Panel")
if (sl == "✅") {
  var bal = Libs.ResourcesLib.userRes("sc")
    .value()
    .toFixed(5)
  var sold = Libs.ResourcesLib.userRes("sold").value()
  var cur = Bot.getProperty("cur")
  var mes_id = request.message.message_id
  User.setProperty("Seller_Hai", true)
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
  var ph = "https://t.me/ghgfhkkj/80"
  Api.editMessageMedia({
    message_id: request.message.message_id,
    media: {
      type: "photo",
      media: ph,
      caption: tt,
      parse_mode: "html"
    },
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: inlkey }
  })
} else {
  Bot.sendMessage("*🚯 Seller Panel Has Been Currently Disabled..*")
}

