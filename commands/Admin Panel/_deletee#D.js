/*CMD
  command: /deletee#D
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

var y = params
var yy = y.split("#-#-#")
var b = yy[0]
var bac = yy[1]
var bi = Bot.getProperty("Uploaded" + b)
var name = bi.file_name
var cat = bi.file_cat
var admin = bi.file_admin

Bot.setProperty("Status" + b, null)

var ad = Bot.getProperty("File" + admin, [])
var to = Bot.getProperty("FileAll", [])
var ca = Bot.getProperty("File" + cat, [])

for (var index in ad) {
  var uniqueid = ad[index].added
  if (uniqueid == b) {
    ad.splice(parseInt(index), 1)
  }
}
for (var index in to) {
  var uniqueid = to[index].added
  if (uniqueid == b) {
    to.splice(parseInt(index), 1)
  }
}
for (var index in ca) {
  var uniqueid = ca[index].added
  if (uniqueid == b) {
    ca.splice(parseInt(index), 1)
  }
}
Bot.setProperty("File" + cat, ca, "json")
Bot.setProperty("FileAll", to, "json")
Bot.setProperty("File" + admin, ad, "json")
Bot.setProperty("Uploaded" + b, null)

var inlKeyboard = [[{ text: "« Back", callback_data: "/setting_store " + bac }]]
var cap = `<b>${name}</b> <i>has been Deleted from Store.</i>`
Api.editMessageText({
  message_id: User.getProperty("private"),
  text: cap,
  parse_mode: "html",
  disable_web_page_preview: true,
  reply_markup: { inline_keyboard: inlKeyboard }
})

