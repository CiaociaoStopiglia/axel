const Discord = require('discord.js');

exports.run = async (client, message, args) => {

var list = [
  'https://pa1.narvii.com/6537/273b085752c2cd1492cd142fc1a1b79323ef57e1_hq.gif',
  'https://pa1.narvii.com/6591/e6c7439f45d42ce064309c95256da876e362fc1a_00.gif', 
  'https://thumbs.gfycat.com/ConsiderateFrighteningAzurevasesponge-small.gif'
];

var rand = list[Math.floor(Math.random() * list.length)];
let user = message.mentions.users.first() || client.users.cache.get(args[0]);
if (!user) {
return message.reply('lembre-se de mencionar um usuário válido para morder!');
}
/*
message.channel.send(`${message.author.username} **acaba de morder** ${user.username}! :heart:`, {files: [rand]});
*/
let avatar = message.author.displayAvatarURL({format: 'png'});
  const embed = new Discord.MessageEmbed()
        .setTitle('morder')
        .setColor('#000000')
        .setDescription(`${message.author} acaba de morder ${user}`)
        .setImage(rand)
        .setTimestamp()
        .setFooter('eu moido')
        .setAuthor(message.author.tag, avatar);
  await message.channel.send(embed);
}