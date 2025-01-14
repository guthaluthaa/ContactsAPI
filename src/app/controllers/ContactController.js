const ContactRepository = require('../repositories/ContactRepository');

class ContactController {
    async index(request,response){
        //todos registros
        const { orderBy } = request.query;
        const contacts = await ContactRepository.findAll(orderBy);

        response.json(contacts);
    }

    async show(request,response){
        //obter um registro
        const { id } = request.params;
        const contact = await ContactRepository.findById(id);

        if(!contact){
            return response.status(404).json({ error: "User Not Found" });
        }

        response.status(200).json(contact);
    }

    async store(request,response){
        //Criar novo registro
        const { name, phone, mail, category_id } = request.body;

        if(!name ){
            return response.json({error: "Name is required"});
        }
        
        if(!mail ){
            return response.json({error: "Mail is required"});
        }
        const contactExists = await ContactRepository.findByMail(mail);

        if(contactExists){
            return response.status(400).json({ error: "This mail is already taken"});
        }

        const contact = await ContactRepository.create({
            name,phone,mail,category_id
        });

        response.status(201).json(contact);
    }

    async update(request,response){
        //Update registro
        const { id } = request.params;
        const { name, phone, mail, category_id } = request.body;

        const contactExists = await ContactRepository.findById(id);

        if( !mail ){
            return response.json({error: "Mail is required"});
        }

        if( !name ){
            return response.json({error: "Name is required"});
        }

        if( !contactExists){
            return response.status(404).json({ error: "User Not Found" });
        }

        const mailExists = await ContactRepository.findByMail(mail);

        if( mailExists ){
            return response.status(400).json({ error: "This mail is already taken"});
        }

        const contact = await ContactRepository.update(id,{
            name,phone,mail,category_id
        });

        response.status(201).json(contact);
    }

    async delete(request,response){
        //Deletar registro
        const { id } = request.params;

        await ContactRepository.delete(id);

        response.sendStatus(204);
    }

}

module.exports = new ContactController();