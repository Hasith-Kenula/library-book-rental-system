import Order from "../models/orderModel";

//Get orders belonging to a specific user
const getMyOrdersService = async (userId: string) => {
  const order = await Order.find({ user: userId })
    .populate("items.book", "title autor category")
    .sort({ orderDate: -1 });

  return order;
};

export default getMyOrdersService;
