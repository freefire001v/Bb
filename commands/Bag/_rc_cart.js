/*CMD
  command: /rc_cart
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Bag

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (!params) {
  return
}

if (request.data) {
  var message_id = request.message.message_id
  var chat_id = request.message.chat.id

 Api.deleteMessage({
    message_id: message_id,
    chat_id: chat_id
  })
}
var fullCart = User.getProperty("ScriptsCart", [])

for (var index in fullCart) {
  var uniqueid = fullCart[index].name
  if (uniqueid == params) {
    fullCart.splice(parseInt(index), 1)

    var s = Libs.ResourcesLib.userRes("Cartitems")
    s.add(-1)
    if (s.value() == 0) {
      User.setProperty("ScriptsCart", undefined)
    }
    var ism = Libs.ResourcesLib.userRes("Cartcitems")
    ism.add(-1)
    Bot.sendMessage(
      "🛒 Item Removed from Cart!! \nTotal Items in Cart : " + s.value() + ""
    )
  } else {
    Bot.sendMessage("*❇️ Seems Like Item Already Removed! *")
  }
}

User.setProperty("ScriptsCart", fullCart, "json")

return

for (var index in fullCart) {
  var uniqueid = fullCart[index].params
  if (uniqueid != params) {
    fullCart.splice(parseInt(index), 1)

    var s = Libs.ResourcesLib.userRes("itemsinCart")
    s.add(-1)
    if (s.value() == 0) {
      User.setProperty("CartC", undefined)
    }

    Bot.sendMessage(
      "🛒 Item Removed from Cart!! \nTotal Items in Cart : " + s.value() + ""
    )
  }
}

User.setProperty("CartC", Cart, "json")

