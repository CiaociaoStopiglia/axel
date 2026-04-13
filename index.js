const express = require('express');
const app = express();
app.get("/", (request, response) => {
  const ping = new Date();
  ping.setHours(ping.getHours() - 3);
  console.log(`Ping recebido às ${ping.getUTCHours()}:${ping.getUTCMinutes()}:${ping.getUTCSeconds()}`);
  response.sendStatus(200);
});
app.listen(process.env.PORT); // Recebe solicitações que o deixa online

const Discord = require("discord.js"); //Conexão com a livraria Discord.js
const client = new Discord.Client(); //Criação de um novo Client
const config = require("./config.json"); //Pegando o prefixo do bot para respostas de comandos


client.on('message', message => {
     if (message.author.bot) return;
     if (message.channel.type == 'dm') return;
     if (!message.content.toLowerCase().startsWith(config.prefix)) return;
     if (message.content.startsWith(`<@!${client.user.id}>`) || message.content.startsWith(`<@${client.user.id}>`)) return;

    const args = message.content
        .trim().slice(config.prefix.length)
        .split(/ +/g);
    const command = args.shift().toLowerCase();

    try {
        const commandFile = require(`./commands/${command}.js`)
        commandFile.run(client, message, args);
    } catch (err) {
    console.error('Erro:' + err);
  }
});
client.login(process.env.TOKEN); //Ligando o Bot caso ele consiga acessar o token

client.on("guildMemberAdd", async (member) => { 

  let guild = await client.guilds.cache.get("759065523098484763");
  let channel = await client.channels.cache.get("759065523098484766");
  let emoji = await member.guild.emojis.cache.find(emoji => 
  
  emoji.name === "nomedoemoji");
  if (guild != member.guild) {
    return console.log("boas vindaas!");
   } else {
      let embed = await new Discord.MessageEmbed()
      .setColor("#7c2ae8")
      .setAuthor(member.user.tag, member.user.displayAvatarURL())
      .setTitle(`${emoji} Boas-vindas ${emoji}`)
      .setImage("")
      .setDescription(`**${member.user}**, bem-vindo(a) ao servidor **${guild.name}**! Atualmente estamos com **${member.guild.memberCount} membros**, divirta-se conosco! :heart:`)
      .setThumbnail(member.user.displayAvatarURL({ dynamic: true, format: "png", size: 1024 }))
      .setFooter("Código de Hyouka Discord")
      .setTimestamp();

    channel.send(embed);
  }
})

    client.on('message', message => {
  if (message.author.bot) return;
  if (message.channel.type === 'dm') return;
  let mention = [`<@${client.user.id}>`, `<@!${client.user.id}>`];

-  mention.find(mention => {
    if (message.content === mention) {
message.channel.send(`oiii, sou o axel, se me marcou, é por que você quer saber meu prefixo né? aaah, eu sabia! bom, ja que você quer saber, então tá, é aa! Denada `);
    }
  });
});

client.on("guildMemberAdd", async (member) => { 

  let guild = await client.guilds.cache.get("759065523098484763");
  let channel = await client.channels.cache.get("759065523098484766");
  let emoji = await member.guild.emojis.cache.find(emoji => emoji.name === "nomedoemoji");
  if (guild != member.guild) {
    return console.log("Sem boas-vindas pra você! Sai daqui saco pela.");
   } else {
      let embed = await new Discord.MessageEmbed()
      .setColor("#7c2ae8")
      .setAuthor(member.user.tag, member.user.displayAvatarURL())
      .setTitle(`${emoji} Boas-vindas ${emoji}`)
      .setImage("https://i.makeagif.com/media/2-16-2019/UVLdyd.gif")
      .setDescription(`**${member.user}**, bem-vindo(a) ao servidor **${guild.name}**! Atualmente estamos com **${member.guild.memberCount} membros**, divirta-se conosco! :heart:`)
      .setThumbnail(member.user.displayAvatarURL({ dynamic: true, format: "png", size: 1024 }))
      .setTimestamp();

    channel.send(embed);
  }
});

client.on('message', async(message) => {
if (message.content.includes('vlw')) {
message.react('🙏')
}
})

client.on('message', async(message) => {
if (message.content.includes('js')) {
message.react('784748766556585985')
}
})

client.on('message', async(message) => {
if (message.content.includes('axel')) {
message.react('785215995123466250')
}
})

client.on('message', async(message) => {
if (message.content.includes('axelzinho')) {
message.react('785216791139319809')
}
})

client.on("ready", () => {
  let activities = [
      `Utilize ${config.prefix}help para obter ajuda`,
      `${client.guilds.cache.size} servidores!`,
      `${client.channels.cache.size} canais!`,
      `${client.users.cache.size} usuários!`
    ],
    i = 0;
  setInterval( () => client.user.setActivity(`${activities[i++ % activities.length]}`, {
        type: "WATCHING"
      }), 1000 * 60); 
  client.user
      .setStatus("disponivel")
      .catch(console.error);
console.log("Estou Online!")
});

