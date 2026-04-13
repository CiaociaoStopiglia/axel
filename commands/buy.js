const discord = require('discord.js');
const db = require('quick.db');
const config = require('../config.json');

module.exports = {
    name: 'buy',
    aliases: ['buy-item', 'comprar', 'comprar-item'],
    run: async (client, message, args) => {

      let user = message.author;
      let money = db.fetch(`${user.id}.money`);
      let produto = args.join(" ");

      //MAÇÃ
      if (produto == "maçã") {
        if (money < 2) return message.reply('você não tem dinheiro suficiente.');

        db.subtract(`${user.id}.money`, 2);
        db.push(`${user.id}.itens`, "Maçã");
        message.channel.send(`O item "maçã" foi comprado com sucesso. Utilize "${config.prefix}inventario" para vê-lo`)
      
      //ESPADA
      }else if (produto == "espada") {
        if (money < 30) return message.reply('você não tem dinheiro suficiente.');

        db.subtract(`${user.id}.money`, 30);
        db.push(`${user.id}.itens`, "Espada");

        message.channel.send(`O item "espada" foi comprado com sucesso. Utilize "${config.prefix}inventario" para vê-lo`)


      //ESCUDO
      }else if (produto == "escudo") {
        if (money < 50) return message.reply('você não tem dinheiro suficiente.');

        db.subtract(`${user.id}.money`, 50);
        db.push(`${user.id}.itens`, "Escudo");

        message.channel.send(`O item "escudo" foi comprado com sucesso. Utilize "${config.prefix}inventario" para vê-lo`)
        
      }else{ return message.reply('esse produto não existe!') }
  },
};