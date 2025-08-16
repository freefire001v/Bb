/*CMD
  command: /genlinkc
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Channel link
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

Api.createChatInviteLink({
  chat_id:-1002014105397,
  member_limit: 1,
  on_result: "/genlink"
})
