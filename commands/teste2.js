const Discord = require('discord.js');

const db = require('quick.db')

exports.run = async(client, message, args) => {

const aa = new Set()

if(aa.has(message.author.id))return message.channel.send(`Espere mais alguns segundos`)
let sla = new Discord.MessageEmbed()

.setTitle("programador")
.setColor("#25c059")
.setDescription("tu criou um novo aplicativo e ganho 200 axelcoins!  :confetti_ball:  :confetti_ball: ")
.setFooter("boaaaa")
.setTimestamp()

message.channel.send(sla)

db.add(`money_${message.author.id}`, 200)
aa.add(message.author.id)

setTimeout(() => {
aa.delete(message.author.id)
} //tempo em ms)

}