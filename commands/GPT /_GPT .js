/*CMD
  command: /GPT 
  help: 
  need_reply: true
  auto_retry_time: 
  folder: GPT 
  answer: Send 
  keyboard: 
  aliases: gpt 😁
  group: 
CMD*/

HTTP.get({ url:"https://sensui-useless-apis.codersensui.repl.co/api/tools/ai?question="+encodeURI(message)+"",
  success:"/ai1"
})
