import mongodb from "mongodb";
const ObjectId = mongodb.ObjectId

let menuCollection;

export default class MenuDao {
    static async injectDB(conn) {
        if (menuCollection) {
            return;
        }
        try {
            menuCollection = await conn.db(process.env.MENU_NS).collection('menu');
            menuCollection.createIndex({name: "text"});
        }
        catch(e) {
            console.error(`Unable to connect in MenuDAO: ${e}`);
        }
    }

    static async getMenu(filters){
        let cursor;
        try{
            if (filters["keyword"]) {
                // let query = {$text : {$search: filters['name']}};
                let keyword = filters["keyword"];
                console.log("keyword: ", filters["keyword"]);
                let query = { items: { $elemMatch: {name: {$regex: keyword}}}};
                console.log("query: ", query);
                cursor = await menuCollection.find(query);
            }
            else{
                cursor = await menuCollection.find();
            }
            const menu = await cursor.toArray();

            return menu;

        } catch(e){
            console.error(`Something went wrong in getMenu: ${e}`);
            throw e;
        }
    }

    static async getMenuByCategory(category) {
        let cursor;
        try {
            cursor = await menuCollection.find({
                foodCategory: category
            });
            const menuByCategory = await cursor.toArray();
            return menuByCategory[0];
        } catch(e) {
            console.error(`Something went wrong in getMenuByCategory: ${e}`);
            throw e;
        }
    }
}