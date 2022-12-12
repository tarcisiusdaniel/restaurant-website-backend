import CartDAO from '../dao/CartDAO.js';

export default class CartController {
    static async apiGetCart(req, res, next) {
        try {
            let id = req.params.userId;
            // console.log(id);
            const cart = await CartDAO.getCart(id);
            // console.log('got here');

            if (!cart) {
                res.status(404).json({ error: "not found" });
                return;
            }
            res.json(cart);
        } catch (e) {
            console.log(`API, ${e}`);
            res.status(500).json({ error: e });
        }
    }


    static async apiGetFoodInCart(req, res, next) {
        try {
            let id = req.query.userId;
            let cart = await CartDAO.getFoodInCart(id);
            if (!cart) {
                res.status(400).json({ error: "not found"});
                return;
            }
            res.json(cart);
        } catch(e) {
            console.log(`API, ${e}`);
            res.status(500).json({ error: e });
        }

        }

    static async apiUpdateCart(req, res, next) {
        try {
            let cartResponse;
            cartResponse = await CartDAO.updateCart(
                req.body.user_id,
                req.body.items,
                req.body.totalPrice
            )
            console.log(cartResponse);
            console.log('got here');
            // var { error } = cartResponse;
            // if (error) {
            //     res.status(500).json({ error });
            // }

            // console.log(FavoritesResponse);
            // if (cartResponse.modifiedCount === 0 && cartResponse.upsertedCount === 0 && cartResponse.matchedCount === 0) {
            //     // console.log("got here");
            //     throw new Error ("Unable to update or insert favorites.");
            // }
            res.json({ status: 'success' });
        } catch (e) {
            res.status(500).json({ error: e.message });
        }
    }

    static async apiDeleteCart(req, res, next) {
        try {
            const userId = req.body.user_id;

            const cartDeleteResponse = await ReviewsDAO.deleteReview(
                userId
            );

            var { error } = cartDeleteResponse;
            console.log(error);
            if (error) {
                res.status(500).json({ error: "Unable to delete cart." });
            } else {
                if (reviewDeleteResponse.deletedCount < 1) {
                    res.status(500).json({ status: "no cart is deleted." });
                }
                else {
                    res.json({ status: "success" });
                }
            }
        } catch(e) {
            res.status(500).json({ error: e.message });
        }
    }


    static async apiDeleteItem(req, res, next) {
        try {
            const userId = req.params.userId;
            const itemId = req.query.itemId;
            let items = await MenuDao.deleteFavorites(userId, itemId);
            if (!items) {
                res.status(400).json({ error: "not found"});
                return;
            }
            res.json(items);
        } catch(e) {
            console.log(`API, ${e}`);
            res.status(500).json({ error: e });
        }

        }


}