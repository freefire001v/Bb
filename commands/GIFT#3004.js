/*CMD
  command: GIFT#3004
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

let cur = Bot.getProperty("cur")
let gift = User.getProperty("gift")
var tt = options.myData
Bot.setProperty("Code=" + tt, gift, "integer")
var fg =
  "*❤️‍🔥 New Redeem Code Created! ❤️‍🔥\n\n👷 Admin have Created New Code:~*  `" +
  tt +
  "` *( " +
  gift +
  "  💎 " +
  cur +
  " )\n\n**🖤 Redeem Fast*\n\n*🤩 Reedem The Code Only  Here\n➡️ @" +
  bot.name +
  "*"
Api.sendMessage({
  chat_id: key,
  text: fg,
  parse_mode: "Markdown",
  disable_web_page_preview: true,
  reply_markup: {
    inline_keyboard: [
      [
        {
          text: "🍒 Redeem Now",
          url: "https://t.me/" + bot.name + "?start=redeem=" + tt
        }
      ]
    ]
  }
})

