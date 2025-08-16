/*CMD
  command: /addcart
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

if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}
var fullCart = User.getProperty("ScriptsCart", [])
var dev = params
var result = {
  name: dev
}
for (var index in fullCart) {
  var item = fullCart[index].name
  if (item == result.name) {
    var filteredData = "Already"
  }
}
var ff = Bot.getProperty("Uploaded" + dev)
var name = ff.file_name
if (filteredData == "Already") {
  Bot.sendMessage("📦 Seems like Item Already Exists in Your Cart! ")
  return
}
var jsonData = {}
jsonData.name = result.name
fullCart.push(jsonData)
User.setProperty("ScriptsCart", fullCart, "json")

var ism = Libs.ResourcesLib.userRes("Cartcitems")
ism.add(1)

var s = Libs.ResourcesLib.userRes("Cartitems")
s.add(1)

Bot.sendInlineKeyboard(
  [{ title: "🛒View Cart", command: "🛒 Cart" }],
  "🛒*1 Item* ([" +
    name +
    "])* Added to Cart!!* \n\n*🗄 Total Items Available in Cart : " +
    s.value() +
    " item(s) *"
)

