/*CMD
  command: /tr
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Group Help
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

HTTP.post({
url:"https://google-translate1.p.rapidapi.com/language/translate/v2",
headers: { "content-type": 'application/x-www-form-urlencoded', 'Accept-Encoding':'application/gzip','X-RapidAPI-Key':'350bf0a51cmsh348c955b900fd46p15d6e3jsn037f7906d5b5','X-RapidAPI-Host': 'google-translate1.p.rapidapi.com' },
body:'q='+request.message.text+'&target='+params,
success: '/onTranslationResult',

})
Api.deleteMessage({message_id:request.message.message_id})
