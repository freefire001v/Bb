/*CMD
  command: /removetrailuser
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Channel link
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/


  var members = Api.getChatMembers({
    chat_id:-1002023618186
  })

  members.forEach(function(member) {
    if (!member.is_member) {
      Api.sendMessage({
        chat_id:-1002014105397,
        text: "Removing non-member: " + member.user_id
      })
      Api.kickChatMember({
        chat_id:-1002014105397,
        user_id: member.user_id
      })
    }
})

