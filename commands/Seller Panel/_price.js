/*CMD
  command: /price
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

var id = params.split("-")[0]
var ed = params.split("-")[1]
var bac = params.split("-")[2]
var ff = Bot.getProperty("Uploaded" + id)

var name = ff.file_name
User.setProperty("edit_price", id)
User.setProperty("msg_edit", ed)
User.setProperty("msg_bac", bac)
if (ed == "Edit") {
  Api.editMessageText({
    message_id: User.getProperty("private"),
    text:
      "➡️ *Send New Price Of " +
      name +
      "*\nor click on /free for sell free script",
    parse_mode: "markdown",
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [
        [{ text: "⬅️ Back", callback_data: "/Selscript " + id + "#-#-#" + bac }]
      ]
    }
  })
} else {
  Bot.sendMessage(
    "➡️ *Send New Price Of " +
      name +
      "*\nor click on /free for sell free script"
  )
}
Bot.runCommand("/price_2")

