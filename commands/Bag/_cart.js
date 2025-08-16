/*CMD
  command: /cart
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Bag
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var mode = Bot.getProperty("mode");
if (mode == "On") {
  Bot.sendMessage("*⚠️Bot Is Currently On Maintenance Mode. Please Come Back Later.*");
  return;
}
var s = Libs.ResourcesLib.userRes("Cartitems")

var iss = Libs.ResourcesLib.userRes("Cartcitems")
    .value()
  var ism = Libs.ResourcesLib.userRes("Cartbitems")
    .value() 

Bot.sendInlineKeyboard([[{title:"👁‍🗨 Open Bag", command:"/b_cart"}/*,{title:"📚 Codes Bag -> "+iss+"", command:"/c_bag"}*/]], "*🎒 You have Added :* "+s.value()+" Item(s) *In Your Bag!* \n\n❇️ Click *Open Bag* Button to View all Item(s)") 
