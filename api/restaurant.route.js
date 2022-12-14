import express from 'express';
import MenuController from './menu.controller.js';
import CartController from './cart.controller.js';
import OrderController from './order.controller.js';

const router = express.Router();

// router.route("/").get();
router.route("/menu").get(MenuController.apiGetMenuItems);
router.route("/menu/:keyword").get(MenuController.apiGetMenuItems);
router.route("/searchitem/:keyword").get(MenuController.apiGetSearchItems);
router.route("/search/:id").get(MenuController.apiGetSearchById);
router.route("/menu/category/:category").get(MenuController.apiGetMenuItemsByCategory);

router.route("/checkout").post(OrderController.apiCheckout);

router.route("/cart/:userId").get(CartController.apiGetCart);
router.route("/cart").put(CartController.apiUpdateCart);
router.route("/cart/delete").delete(CartController.apiDeleteCart);

export default router;