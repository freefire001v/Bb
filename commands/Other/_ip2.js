/*CMD
  command: /ip2
  help: 
  need_reply: 
  auto_retry_time: 
  folder: Other
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var result = JSON.parse(content)
var adres = result.ip
var city = result.city
var region = result.region
var country = result.country
var capital = result.country_capital
var country_code = result.country_code
var phone_code = result.country_phone
var timezone = result.timezone
var current_date = result.current_date
var current_time = result.current_time
var currency = result.currency
var currency_code = result.currency_code
var currency_symbol = result.currency_symbol 
Api.sendPhoto({chat_id: ""+user.telegramid+"",photo: "https://images.app.goo.gl/Uvg6P5ShjXXWWCq36",caption: "*🚀 Here Is Details Of Ip Adress "+adres+"\n\n🌆 City:- "+city+"\n❄️ Region:- "+region+" \n👉 Country:- "+country+"\n⭕️ Country Capital:- "+capital+"\n\n🔭 Country Code:- "+country_code+"\n📞 Dialing Code:- "+phone_code+"\n\n🕕 Time Zone:- "+timezone+"\n⏰ Current Time:- "+current_time+"\n⏳ Current Date:- "+current_date+"\n\n💶 Currency:- "+currency+"\n🏦 Currency Code:- "+currency_code+"\n💲 Currency Symbol:- "+currency_symbol+"\n\n🙂 Created By :- @Privates_Bots*",parse_mode:"Markdown"})
