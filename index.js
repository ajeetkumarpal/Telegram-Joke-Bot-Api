const TelegramBot = require('node-telegram-bot-api');
const axios = require('axios');
const dotEnv = require("dotenv");

dotEnv.config();
TelegramToken = process.env.TOKEN;   
console.log(TelegramToken);          //for debugging

const bot = new TelegramBot(TelegramToken, { polling: true });    
bot.onText(/\/joke(.*)/, async (msg,match) => {     
    console.log("message", msg);

     let chatID = msg.chat.id;   
        console.log("chatid:",chatID);

    const extraText = match[1].trim();            

    try {
        let response = await axios.get("https://official-joke-api.appspot.com/random_joke");   //axios get use hua hai
        console.log(response.data);
        let joke = response.data.setup;
        let punchLine = response.data.punchline;
        let jokeType = response.data.type;
       
        bot.sendMessage(chatID,`${extraText}\n 😂type:${jokeType}\n 💡setup:${joke}\n 🤣punchline:${punchLine}`);      
    }
    catch (error) {
        console.log("error occur")
    }
})




