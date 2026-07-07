const { SlashCommandBuilder, PermissionsBitField, EmbedBuilder } = require("discord.js");

module.exports = {
    name: "unblacklist-rank",
    description: "Retirer un membre de la blacklist-rank",
    aliases: ["unbl-rank"],
    arguments: '<member>',
    permissions: [PermissionsBitField.Flags.Administrator],
    guildOwnerOnly: false,
    botOwnerOnly: true,
    hide: false,
    
    async execute(client, message, args) {
        const member = message.mentions.members.first() || message.guild.members.cache.get(args[0]);
        
        if (!member)
            return message.channel.send(`Aucun membre de trouve pour \`${args[0] ?? 'rien'}\`.`).catch(() => {});

        if (!client.db[message.guild.id]) client.db[message.guild.id] = {};

        if (!client.db[message.guild.id][member.id]) 
            return message.channel.send(`${member} n'est pas blacklist-rank`).catch(() => {});

        delete client.db[message.guild.id][member.id];
        client.saveDB();

        message.channel.send(`${member} n'est plus **blacklist rank**`)
    },

    async executeSlash(client, interaction) {
        const member = interaction.options.getMember("membre");

        if (!member)
            return interaction.reply({ content: "Aucun membre de trouve", flags: 64 }).catch(() => {});

        if (!client.db[interaction.guild.id])
            client.db[interaction.guild.id] = {};

        if (!client.db[interaction.guild.id][member.id]) 
            return interaction.reply({ content: `${member} n'est pas blacklist-rank`, flags: 64 }).catch(() => {});

        delete client.db[interaction.guild.id][member.id];
        client.saveDB();

        interaction.reply(`${member} n'est plus **blacklist rank**`)
    },

    get data() {
        return new SlashCommandBuilder()
            .setName(this.name)
            .setDescription(this.description)
            .addUserOption(option =>
                option.setName("membre")
                    .setDescription("Le membre à retirer de la blacklist-rank")
                    .setRequired(true));
    }
};
