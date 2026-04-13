const Discord = require('discord.js');

exports.run = async(client, message, args) => {

let sla = new Discord.MessageEmbed()

.setTitle("coxinha jamaicana")
.setDescription("⚠️ sinto muito, este comando está em manutenção ⚠️")
.setFooter("manutenção")
.setImage("https://images.emojiterra.com/twitter/v13.0/512px/26a0.png")

message.channel.send(sla)

}