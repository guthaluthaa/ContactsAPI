const { Client } = require('pg');

const client = new Client({
    host: 'localhost',  
    port: 3030,
    user: 'user',
    password: '123',
    database: 'user',
});

client.connect();

exports.query = async (query,values) => {
    const { rows } = await client.query(query,values);
    return rows;
}
