import Order from "../models/Order.js";

export const createOrder = async (req, res) => {
  const { products, total } = req.body;
  const order = await Order.create({ user: req.user, products, total });
  res.json(order);
};
