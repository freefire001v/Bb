/*CMD
  command: /ddemo
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Task
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

//Api.deleteMessage({ message_id: //request.message.message_id })
var bbi = Bot.getProperty("Task+" + params)
var nam = bbi.name
var des = bbi.des
var clm = bbi.claim
var rew = bbi.payment
var id = bbi.id
var demo = bbi.demo
var ttxt =
  "📷* Here Is The Payment Proof Of This Task*\n_ Maximum 48 Hours Can Be Taken To Send Payment Don't Worry \n Do the Task Genuine Don't Use Any Trick ...!_"
var butn = [[{ text: "ℹ️ Submit Details", callback_data: "/submit_ss " + nam }]]
Api.sendPhoto({
  photo: demo,
  caption: ttxt,
  parse_mode: "Markdown"
  //, reply_markup: { inline_keyboard: butn }
})

