const db = require('../../database');

class ContactRepository {
    async findAll(){
        const categories = await db.query('SELECT * FROM categories');
        return categories;
    }
    async create(name){
        console.log(name);
        const [category] = await db.query(`INSERT INTO categories(name) VALUES($1) RETURNING *`,[name]);
        console.log('a',category);
        return category;
    }
}

module.exports = new ContactRepository();
