/*CMD
  command: /checksub
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Channel Sub Checker
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

Api.getChatMembersCount({
  chat_id: "@purchasealert",
  on_result: "/checksub2"
})
