const Discord = require('discord.js');

const db = require('quick.db')

exports.run = async(client, message, args) => {

let sla = new Discord.MessageEmbed()

.setTitle("piloto de avião")
.setColor("#25c059")
.setDescription("você sobrevoou à islândia e ganho 400 axelcoins!  🎊  🎊 ")
.setImage('https://thumbs.gfycat.com/FondRipeGreyhounddog-size_restricted.gif')
.setFooter("boaaaa")
.setTimestamp()

message.channel.send(sla)

db.add(`money_${message.author.id}`, 400)

}