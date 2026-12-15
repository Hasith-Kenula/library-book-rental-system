import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware";
import {
  addToCart,
  getCart,
  mergeGuestCart,
  removeCartItem,
  updateCartItem,
} from "../controllers/cartController";
import {
  validateAddToCart,
  validateMergeGuestCart,
  validateRemoveCartItem,
  validateUpdateCartItem,
} from "../validators/cartValidtor";
import validateObjectId from "../middleware/validateObjectId";

const router = Router();

//All cart routes required authentication
router.use(authMiddleware);
//Get user's cart
router.get("/", getCart);

//Add item to cart
router.post("/items", validateAddToCart, addToCart);

//Merge guest cart with MongoDB cart
router.post("/merge", validateMergeGuestCart, mergeGuestCart);

//Update cart item quantity
router.patch(
  "/items/:bookId",
  validateObjectId,
  validateUpdateCartItem,
  updateCartItem,
);

//Remove item from cart
router.delete(
  "/items/:bookId",
  validateObjectId,
  validateRemoveCartItem,
  removeCartItem,
);

export default router;
