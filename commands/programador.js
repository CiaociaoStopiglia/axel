const Discord = require('discord.js');

const db = require('quick.db')

exports.run = async(client, message, args) => {

let sla = new Discord.MessageEmbed()

.setTitle("programador")
.setColor("#25c059")
.setDescription("vc criou um novo aplicativo e ganho 200 axelcoins!  🎊  🎊 ")
.setFooter("boaaaa")
.setImage("https://1.bp.blogspot.com/-pLdh2JCZxXg/WJzeqmNcngI/AAAAAAAAEx8/kt-9DvPvRkYEgw--qm7KUgS6e4cvLDujwCLcB/s1600/hacker.gif")
.setTimestamp()

message.channel.send(sla)

db.add(`money_${message.author.id}`, 200)

}