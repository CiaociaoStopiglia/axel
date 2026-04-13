const Discord = require("discord.js")
const moment = require('moment')
moment.locale('pt-BR')

module.exports.run = async (bot, message, args) =>{

  
 let user = message.mentions.users.first() || message.author
 let avatar = user.displayAvatarURL({format: 'png', size: 1024})

 let bote = {
"true": "Sim",
"false": "Não"
}

let status = {
"online": "Online",
"idle": "Ausente",
"dnd": "Não perturbe",
"offline": "Off-line"
}

    const embed = new Discord.MessageEmbed()
    .setColor('RANDOM')
    .setTitle(":hammer_pick:UserInfo:hammer_pick:")
    .setAuthor(user.tag, user.avatarURL({dynamic : true}))
    .setThumbnail(avatar)
    .addField(`🔖**Nome:**`, `${user.username}`, true)
    .addField(`🎲**Tag:**`, `${user.discriminator}`, true)
    .addField(`💻**ID:**`, `${user.id}`, true)
    .addField(`🤖**Bot?**`, `${bote[user.bot]}`, true)
    .addField(`👶 Dia De Criação`, moment(user.createdAt).format('LLL'))
    .setTimestamp()
    .setFooter(`⚒️UserInfo⚒️`, user.displayAvatarURL);
    await message.channel.send(embed)
}

module.exports.config = {
    name: "userinfo",
    aliases: ["uinfo", "useri"]}