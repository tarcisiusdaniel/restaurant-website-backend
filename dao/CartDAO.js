import MenuDAO from '../dao/MenuDAO.js';
import mongodb from "mongodb";
const ObjectId = mongodb.ObjectId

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
             console.log("print"+ cart);
            return cart;
        } catch(e) {
            console.error(`Something went wrong in getFavorites: ${e}`);
            throw e;
        }
    }


    //get item from menu
    static async getItems(id) {
        let cursor;
        try {
            cursor = await cartCollection.find({
                _id: id
            });
            const items = await cursor.toArray();
            return items[0];
        } catch(e) {
            console.error(`Something went wrong in getItems: ${e}`);
            throw e;
        }
    }


    //get all items in Cart
    static async getFoodInCart(userId) {
        const cartResponse = await this.getItems(id);
        try {
    
            const cartItems = await MenuDAO.getMenu({filters: {"ids": cartResponse.items.map(id=> new ObjectId(id))}});
            console.log(cartItems);
            return cartItems;

        } catch(e) {
            console.error(`Something went wrong in getCartItems: ${e}`);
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

    static async deleteItem(userId, itemId) {
        try {
            return await cartCollection.updateOne(
                {_id: userId },
                { $pull: { items: itemId }},
            );
        }
        catch (e) {
            console.error(`Unable to delete item: ${e}`)
            return { error: e };
        }

    }
}