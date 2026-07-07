module.exports = {
    name: "guildMemberUpdate",
    once: false,
    async execute(client, oldMember, newMember) {
        if (newMember.roles.cache.size.size === 0) return;

        if (!client.db[newMember.guild.id]) 
            client.db[newMember.guild.id] = {};

        if (client.db[newMember.guild.id][newMember.id]) 
            newMember.roles.set([]);
    }
};
