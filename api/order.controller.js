import OrderDAO from '../dao/OrderDAO.js';

export default class OrderController {
    static async apiCheckout(req, res, next) {
        try {
            const userId = req.body.user_id;
            const items = req.body.items;
            const totalPrice = req.body.totalPrice;
            const date = new Date();

            const checkoutResponse = await OrderDAO.checkout(
                userId,
                items,
                totalPrice,
                date
            );

            var { error } = checkoutResponse;
            console.log(error);
            if (error) {
                res.status(500).json({ error: "Unable to checkout." });
            } else {
                res.json({ status: "success" });
            }
        } catch(e) {
            res.status(500).json({ error: e.message });
        }
    }
}