/*CMD
  command: 🛒 Cart
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Bag

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 🛒cart
  group: 
CMD*/

var s = Libs.ResourcesLib.userRes("Cartitems")

var iss = Libs.ResourcesLib.userRes("Cartcitems").value()
var ism = Libs.ResourcesLib.userRes("Cartbitems").value()

Bot.sendInlineKeyboard(
  [
    [
      {
        title: "👁‍🗨 Open Cart",
        command: "/b_cart"
      } /*,{title:"📚 Codes Cart -> "+iss+"", command:"/c_bag"}*/
    ]
  ],
  "*🛒 You have Added :* " +
    s.value() +
    " Item(s) *In Your Cart!* \n\n❇️ Click *Open Cart* Button to View all Item(s)"
)

