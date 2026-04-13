const Discord = require('discord.js');

module.exports = {
    name: 'ratewaifu',
  aliases: ['rw'],
    run: async (client, message, args) => {
        let member = message.mentions.members.first();
    if (!member) {
   return message.reply('Mencione um usuario');
   }

        const nota = Math.floor(Math.random() * 10);

        
    
        let desc;
        if (nota > 10) {
            desc = '**Simplesmente perfeita! Não trocaria de Waifu se fosse você!**';
        } else if (nota >= 9) {
            desc = '**Uma Waifu excelente, ótima escolha**';
        }  else if (nota >= 8) {
            desc = '**Uma Waifu que acerta em todos os pontos bons da vida.**';
        } else if (nota >= 7) {
            desc = `**Nem todas as Waifus são perfeitas, mas qual seria a graça de viver com alguém perfeito?**`;
        } else if (nota >= 6) {
            desc = `**Se fosse nota de escola sua Waifu ela seria "acima da média"**`;
        } else if (nota >= 5) {
            desc = `**Nem tão ruim, nem tão boa, bem "normal"**`;
        } else if (nota >= 4) {
            desc = `**Não que a sua Waifu seja ruim, pelo contrário! Ela tem potencial para ser algo mais interessante!**`;
        } else if (nota >= 3) {
            desc = `:person_facepalming:`;
        } else if (nota >= 2) {
            desc = `Não é por nada não mas, se eu fosse você, eu trocaria de Waifu...`;
        } else if (nota >= 1) {
            desc = `Sem chance, essa waifu ta muito, mais muitoooooo ruiimm, troca hoje mesmo.`;
        } else  {
            desc = `**Não quero ser grosso...mas troca isso aí, gostei não.**`;
        } 

    return message.channel.send(`:thinking: **|** ${message.author} Eu dou nota **${nota}** para \`${member.user.username}\`! ${desc}`);
    }
};