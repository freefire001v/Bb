/*CMD
  command: /delete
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

var y = params
var yy = y.split("#-#-#")
var b = yy[0]
var bac = yy[1]
var bi = Bot.getProperty("Uploaded" + b)
var name = bi.file_name
var cald = "/Sellscript " + b + "#-#-#" + bac + ""
function defineRow(ind) {
  if (ind < 1) {
    return 0
  }
  if (ind < 2) {
    return 1
  }
  if (ind < 3) {
    return 2
  }
  if (ind < 4) {
    return 3
  }
}

function shuffleDelBtn(arra1) {
  var ctr = arra1.length,
    temp,
    index
  while (ctr > 0) {
    index = Math.floor(Math.random() * ctr)
    ctr--
    temp = arra1[ctr]
    arra1[ctr] = arra1[index]
    arra1[index] = temp
  }
  return arra1
}
var arrayOfBut = ["Yes, delete the script", "Nope, nevermind", "No"]
var arrayOfBtn = shuffleDelBtn(arrayOfBut)
var inlKeyboard = [[], [], [], []]
for (var index in arrayOfBtn) {
  if (arrayOfBtn[index] == "Yes, delete the script") {
    inlKeyboard[defineRow(index)].push({
      text: arrayOfBtn[index],
      callback_data: "/delete#C " + b + "#-#-#" + bac
    })
  } else {
    inlKeyboard[defineRow(index)].push({
      text: arrayOfBtn[index],
      callback_data: cald
    })
  }
  var ind = defineRow(index) + 1
}
inlKeyboard[ind].push({
  text: "« Back to Script",
  callback_data: cald
})

var cap = `You are about to remove your Script 
<b>${name}</b> from Store. Is that correct?`

Api.editMessageCaption({
  message_id: request.message.message_id,
  caption: cap,
  parse_mode: "html",
  disable_web_page_preview: true,
  reply_markup: { inline_keyboard: inlKeyboard }
})

