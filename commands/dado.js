const Discord = require('discord.js');

exports.run = async(client, message, args) => {
let result = Math.ceil(Math.random() * 20)
const embed = new Discord.MessageEmbed()
.setTitle('dado')
.setColor('RANDOM')
.setDescription(`${message.author} rolou um dado de 20 e deu ${result}!`)
message.channel.send(embed)

}