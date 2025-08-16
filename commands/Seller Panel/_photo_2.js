/*CMD
  command: /photo_2
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Seller Panel

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var id = User.getProperty("edit_name")
var ff = Bot.getProperty("Uploaded" + id)
var fil = ff.file_id
var size = ff.file_size
var ext = ff.file_ext
var name = ff.file_name
var prc = ff.file_prc
var fix = ff.file_fixed
var des = ff.file_des
var photo = ff.file_photo
var cat = ff.file_cat
var admin = ff.file_admin
var adm = Bot.getProperty("adminID")
if (request.photo) {
  var ph = request.photo[0].file_id
}
if (adm == chat.chatid || admin == chat.chatid) {
  var sett = {
    file_id: fil,
    file_size: size,
    file_ext: ext,
    file_name: name,
    file_prc: prc,
    file_fixed: fix,
    file_des: des,
    file_photo: ph,
    file_cat: cat,
    file_admin: admin
  }
  Bot.setProperty("Uploaded" + id, sett, "json")
  var ed = User.getProperty("msg_edit")
  var bac = User.getProperty("msg_bac")
  if (ed == "Edit") {
    Api.deleteMessage({ message_id: request.message_id })
    Api.editMessageText({
      message_id: User.getProperty("private"),
      text: "*✅ Photo Has Been Changed Of Script*",
      parse_mode: "markdown",
      disable_web_page_preview: true,
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: "⬅️ Back",
              callback_data: "/Selscript " + id + "#-#-#" + bac
            }
          ]
        ]
      }
    })
  } else {
    Bot.sendMessage("*✅ Photo Has Been Changed Of Script*")
  }
  return
}

