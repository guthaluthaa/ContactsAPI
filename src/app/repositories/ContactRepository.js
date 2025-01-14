const db = require('../../database');

class ContactRepository {
    async findAll(orderBy = 'ASC'){
        const direction = orderBy.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';
        const contacts = await db.query(`SELECT c.*, ca.name as category_name FROM contacts c INNER JOIN categories ca on c.category_id = ca.id ORDER BY c.name ${direction}`);
        return contacts;
    }
    async findById(id){
        const [contact] = await db.query("SELECT * FROM contacts c WHERE c.id = $1",[id]);
        return contact;
    }
    async delete(id){
        const [deletedContact] = await db.query("DELETE FROM contacts c WHERE c.id = $1",[id]);
        return deletedContact;
    }
    async findByMail(mail){
        const [contact] = await db.query("SELECT * FROM contacts c WHERE c.mail = $1",[mail]);
        console.log(contact);
        return contact;
    }
    async create({
        name,mail,phone,category_id,
    }) {
        const [row] = await db.query(`INSERT INTO contacts(name,mail,phone,category_id) 
            VALUES($1,$2,$3,$4)
            RETURNING *`,
            [name,mail,phone,category_id,]);

        return row;
    }
    async update(id,{ name ,phone ,mail ,category_id }){
        const [row] = await db.query(`
            UPDATE contacts c  
            SET name = $1,
            phone = $2,
            mail = $3,
            category_id = $4    
            WHERE c.id = $5
        `,[name ,phone ,mail ,category_id, id]);
        return row;
    }

}


module.exports = new ContactRepository();