import mongodb from "mongodb";
const ObjectId = mongodb.ObjectId

let menuCollection;
let searchCollection;

export default class MenuDao {
    static async injectDB(conn) {
        if (menuCollection && searchCollection) {
            return;
        }
        try {
            menuCollection = await conn.db(process.env.MENU_NS).collection('menu');
            searchCollection = await conn.db(process.env.MENU_NS).collection('search_item');
            // menuCollection.createIndex({name: "text"});
        }
        catch(e) {
            console.error(`Unable to connect in MenuDAO or SearchDAO: ${e}`);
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


    static async getSearchItem(item){
        let cursor;
        try{
            if (item["keyword"]) {
                // console.log("item['keyword']: ", item["keyword"]);
                let query = {name: {$regex: item["keyword"]}};
                
                cursor = await searchCollection.find(query);
            }
            const menu = await cursor.toArray();

            return menu;

        } catch(e){
            console.error(`Something went wrong in getSearchItem: ${e}`);
            throw e;
        }
    }

    static async getSearchID(item){
        let cursor;
        try{
            if (item["id"]) {
                // console.log("item['id']: ", item["id"]);
                
                cursor = await searchCollection.find(item);
            }
            const menu = await cursor.toArray();

            return menu;

        } catch(e){
            console.error(`Something went wrong in getSearchItem: ${e}`);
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