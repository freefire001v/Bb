/*CMD
  command: /photo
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
Bot.sendMessage(bac) 
var name = ff.file_name
User.setProperty("edit_photo", id)
User.setProperty("msg_edit", ed)
User.setProperty("msg_bac", bac) 
if (ed == "Edit") {
  Api.editMessageText({
    message_id: User.getProperty("private"),
    text: "➡️ *Send New Photo Of " + name + "*",
    parse_mode: "markdown",
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [
        [{ text: "⬅️ Back", callback_data: "/Selscript " + id + "#-#-#" + bac }]
      ]
    }
  })
} else {
Bot.sendMessage("➡️ *Send New Photo Of " + name + "*")
}
Bot.runCommand("/photo_2")

