let cartCollection;

export default class MenuDao {
    static async injectDB(conn) {
        if (cartCollection) {
            return;
        }
        try {
            cartCollection = await conn.db(process.env.MENU_NS).collection('cart');
        }
        catch(e) {
            console.error(`Unable to connect in CartDAO: ${e}`);
        }
    }

    static async getCart(userId) {
        let cursor;
        try {
            cursor = await cartCollection.find({
                user_id: userId
            });
            // console.log(cursor);
            const cart = await cursor.toArray();
            // console.log(favorites);
            // console.log("from getFav DAO");
            // console.log(cart);
            return cart;
        } catch(e) {
            console.error(`Something went wrong in getFavorites: ${e}`);
            throw e;
        }
    }

    static async updateCart(userId, items, totalPrice) {
        try {
            const updateResponse = await cartCollection.updateOne(
                { user_id: userId },
                { $set: { 
                    items: items,
                    totalPrice: totalPrice 
                }},
                { upsert: true }
            )
            return updateResponse
        }
        catch (e) {
            console.error(`Unable to update favorites: ${e}`);
            return { error: e };
        }
    }

    static async deleteCart(userId) {
        try {
            const deleteCart = await cartCollection.deleteOne({
                user_id: userId
            });
            return deleteCart;
        } catch(e) {
            console.error(`Unable to delete review: ${e}`);
            return { error: e };
        }
    }
}