import mongodb from "mongodb";
// const ObjectId = mongodb.ObjectId

let orderCollection;

export default class MenuDao {
    static async injectDB(conn) {
        if (orderCollection) {
            return;
        }
        try {
            orderCollection = await conn.db(process.env.MENU_NS).collection('order');
        }
        catch(e) {
            console.error(`Unable to connect in OrderDAO: ${e}`);
        }
    }

    static async checkout(userId, items, totalPrice, date) {
        try {
            const checkoutDoc = {
                user_id: userId,
                date: date,
                items: items,
                totalPrice: totalPrice,
            }
            return await orderCollection.insertOne(checkoutDoc);
        }
        catch(e) {
            console.error(`Unable to checkout: ${e}`)
            return { error: e };
        }
    }
}