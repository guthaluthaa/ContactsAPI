const CategoryRepository = require('../repositories/CategoryRepository');

class CategoryController{
    async index(request,response){
        const categories = await CategoryRepository.findAll();
 
        response.json(categories);
    }
    async store(request,response){
        const { name } = request.body;
        console.log(name);
        const newCategory = await CategoryRepository.create(name);
        console.log('volta',newCategory);
        response.status(201).json(newCategory);
    }

};

module.exports = new CategoryController();