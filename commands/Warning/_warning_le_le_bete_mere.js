/*CMD
  command: /warning_le_le_bete_mere
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Warning

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: /makecode101, gift25, gift35, /make_codekm111, giftcard, /giftcard, gift50, gift60, gift#2004, gift#3004, /get, /sendb, /sendbot, clone, /real#123, sendbot, 📤send bot, sendbot, send bot, /clone, /send
  group: 
CMD*/

if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}
var wn = Libs.ResourcesLib.userRes("warn")
var key = Bot.getProperty("Chan")
var ran = Libs.Random.randomFloat(0, 9999999999)
var rr = generateCaptchaText(2) + "" + ran
var cur = Bot.getProperty("cur")
var vote = Libs.ResourcesLib.anotherChatRes("Vote", rr).value()
var bal = Libs.ResourcesLib.userRes("balance")
if (!user.username) {
  var usernamei =
    "<a href='tg://user?id=" +
    user.telegramid +
    " '>" +
    user.first_name +
    "</a>"
} else {
  var usernamei = "@" + user.username
}
wn.add(+1)
if (wn.value() > 2) {
  var tt = `<b>✋ Stop Stop</> Don't Send Spam Message. Now You Got 3 Warning  And Got Banned Here. 

<b>💰 Balance Cut:</> ${bal.value()} <b>${cur}</>

<b>🤲 Total Warning:</> ${wn.value()}

<b>➡️ More Info: ${key}</>`

  Bot.setProperty("Ban" + user.telegramid, true)
  Bot.setProperty("ban_ho" + rr, user.telegramid)
} else {
  var tt = `<b>✋ Stop Stop</> Don't Send Spam Message. After 3 Warning You'll Got Banned Here.
  
<b>🤲 Total Warning:</> ${wn.value()}
 `
}
Api.sendMessage({ text: tt, parse_mode: "html" })

if (wn.value() > 2) {
  var ttt = `⚠️ <b>New Spammer Found ⚠️</>

✉️ ${usernamei} <b>Has Been Got First Successfully 3 Warning After Got Banned In Bot.

💰 Balance Cut:</> ${bal.value()} <b>${cur}

➡️ Unban Conditions & Process:</> You'll Unban Automatically After 20 Days. If You  Want Unban Instantly So Complete Vote In Below Button And Don't Contact To Our Admin For Unban Or Refund.. 

🤖 <b>Regards: @${bot.name}</>`

  Api.sendMessage({
    chat_id: key,
    text: ttt,
    parse_mode: "html",
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: "🗳️ Complete Vote (" + vote + "/25)",
            callback_data: "/vote " + rr
          }
        ]
      ]
    }
  })
  bal.add(-bal.value())
  Bot.run({
    command: "/warn_can",
    run_after: 1 * 60 * 24 * 60 * 20,
    options: { id: rr }
  })
  return
}

