/*CMD
  command: /approved
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Auto Script

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (request.data) {
  var message_id = request.message.message_id
  var chat_id = request.message.chat.id

  Api.deleteMessage({
    chat_id: chat_id,
    message_id: message_id
  })
  Api.deleteMessage({
    chat_id: chat_id,
    message_id: message_id - 1
  })
}
var adm = Bot.getProperty("adminID")
if (adm != chat.chatid) {
  Bot.sendMessage("Not Admin")
  return
}
var to = Bot.getProperty(params)
if (!to) {
  Bot.sendMessage("Invalid Approval Id")
  return
}
var file = to.split("#$#")
var file_id = file[0]
var file_size = file[1]
var file_ext = file[2]
var file_name = file[3]
var file_prc = file[4]
var file_des = file[5]
var file_photo = file[6]
var file_cat = file[7]
var file_admin = file[8]
var og = file_size / 1024
var og2 = og.toFixed(2)
var og1 = og2 / 1024
var oo = og1.toFixed(2)
var cur = Bot.getProperty("cur")
var key = Bot.getProperty("Chan")
var ary = Bot.getProperty("File" + file_cat)
var arr = ary ? ary : []
var okjs = {
  added: params + "" + file_admin
}
arr.push(okjs)
Bot.setProperty("File" + file_cat, arr, "json")
var ary = Bot.getProperty("FileAll")
var arr = ary ? ary : []
var okjs = {
  added: params + "" + file_admin
}
arr.push(okjs)
Bot.setProperty("FileAll", arr, "json")
var ary = Bot.getProperty("File" + file_admin)
var arr = ary ? ary : []
var okjs = {
  added: params + "" + file_admin
}
arr.push(okjs)
Bot.setProperty("File" + file_admin, arr, "json")
var sett = {
  file_id: file_id,
  file_size: file_size,
  file_ext: file_ext,
  file_name: file_name,
  file_prc: file_prc,
  file_fixed: file_prc,
  file_des: file_des,
  file_photo: file_photo,
  file_cat: file_cat,
  file_admin: file_admin
}
Bot.setProperty("Uploaded" + params + "" + file_admin, sett, "json")
Bot.setProperty("Status" + params + "" + file_admin, "On")
if (!file[6] || file[6] == null) {
  var ph = "https://i.ibb.co/KFm35K4/file-324.jpg"
} else {
  var ph = file_photo
}
if (file_prc == 0 || file_prc < 0.0001) {
  var prc = "Free"
} else {
  var prc = file_prc + " <b>" + cur + "</>"
}

Api.sendPhoto({
  chat_id: key,
  photo: ph,
  caption:
    "<b>🎉 New File Added In Our Store\n\n📚 Script Name :</> " +
    file_name +
    "\n\n🎐 <b>Script Size:</> " +
    oo +
    " <b>MB</>\n\n🪭 <b>File Extension:</> " +
    file_ext +
    "\n\n💵<b> Price :</> " +
    prc +
    "\n\n<b>📜 Script Info :</> <i>" +
    file_des +
    "</>\n\n<b>🔭 Category :</> " +
    file_cat +
    "\n\n<i> 🤩 Get The Phps & Files Now From Here. </>\n<b>➡️ @" +
    bot.name +
    "</>",
  parse_mode: "html",
  disable_web_page_preview: true,
  reply_markup: {
    inline_keyboard: [
      [
        {
          text: "🛍 Click Here For More Info",
          callback_data: "/details_script " + params + "" + file_admin
        }
      ]
    ]
  }
})
Bot.sendMessage("File Approved")

Bot.sendMessageToChatWithId(
  file_admin,
  "*🧡 Your Script *[" +
    file_name +
    "] *is Successfully Added to Store! \n\nYou will Get " +
    file_prc +
    " " +
    cur +
    " when any User Buy it.*"
)

