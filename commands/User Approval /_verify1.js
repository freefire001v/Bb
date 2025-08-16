/*CMD
  command: /verify1
  help: 
  need_reply: 
  auto_retry_time: 
  folder: User Approval 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

let receive = params.split(" ")
let amo = receive[0]
let clus = receive[1]
if ((amo = "can")) {
  Api.deleteMessage({ message_id: request.message.message_id })
  Bot.sendMessage("❌ Verification Rejected!")
  Bot.setProperty("" + clus + "", "false", "string")
  Api.sendMessage({
    chat_id: clus,
    text: "☹️ Your Verification Has Been Rejected By Admin"
  })
  return
}
if ((amo = "con")) {
  Api.deleteMessage({ message_id: request.message.message_id })
  Bot.sendMessage("✅️ Verification Accepted!")
  Bot.setProperty("" + clus + "", "true", "string")
  Api.sendMessage({
    chat_id: clus,
    text: "😍 Your Verification Has Been Accepted By Admin\n\nNow Hit /start"
  })
  return
}
