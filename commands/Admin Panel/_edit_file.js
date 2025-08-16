/*CMD
  command: /edit_file
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Admin Panel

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
User.setProperty("edit_file", id)
User.setProperty("msg_edit", ed)
User.setProperty("msg_bac", bac)
var tt = "➡️ *Send New File Of " + name + "*"
  Api.editMessageText({
    message_id: User.getProperty("private"),
    text: tt,
    parse_mode: "markdown",
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [
        [{ text: "⬅️ Back", callback_data: "/Selscript " + id + "#-#-#" + bac }]
      ]
    }
  })
  Bot.runCommand("/edit_file_2") 
