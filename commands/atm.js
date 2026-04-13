const Discord = require('discord.js')
const db = require('quick.db')

module.exports.run = async (client, message, args) => {

let user = message.author || message.mentions.users.first()

let saldo = db.fetch(`money_${user.id}`)

aliases: ['bal, atm, balance']

const embed = new Discord
.MessageEmbed()
.setTitle('Axelzinho | Saldo!')
.setColor('')
.setDescription(`${user} tem ${saldo} axelcoins`)
.setColor("#000000")
.setFooter(message.author.tag, message.author.displayAvatarURL({format:"png", size: 2048, dynamic: true}))
.setTimestamp()

message.reply(embed)

}