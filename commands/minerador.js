const Discord = require('discord.js');

const db = require('quick.db')

exports.run = async(client, message, args) => {

let sla = new Discord.MessageEmbed()

.setTitle("programador")
.setColor("#25c059")
.setDescription("você trabalhou duro na mineração e ganhou mais de 300 axelcoins!  🎊  🎊 ")
.setFooter("bruh")
.setImage("http://images2.wikia.nocookie.net/__cb20091217110526/runescape/images/d/df/Mining_animation.gif")
.setTimestamp()

message.channel.send(sla)

db.add(`money_${message.author.id}`, 300)

}