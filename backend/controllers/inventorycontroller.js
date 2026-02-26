const Inventory = require("../models/inventory");
const Transaction = require("../models/transactions");

const addinventoryItem = async (req, res) => {
  const { supplier, itemName, category, sku, description, stock } = req.body;
  try {
    const newItem = await Inventory.create({
      supplier,
      itemName,
      category,
      sku,
      description,
      stock,
    });
    if (newItem) {
      res.status(201).json({ msg: "Inventory item added successfully" });
    } else {
      res.status(400).json({ msg: "Failed to add inventory item" });
    }
  } catch (error) {
    res.status(400).json({ msg: "Error occurred", error: error.message });
  }
};

const updateInventoryItem = async (req, res) => {
  try {
    const { sku } = req.params;
    const { quantity, note } = req.body;
    const incrementBy = Number(quantity);
    if (!Number.isFinite(incrementBy) || incrementBy <= 0) {
      return res
        .status(400)
        .json({ msg: "Quantity must be a positive number" });
    }
    const existingItem = await Inventory.findOne({ sku: sku.toUpperCase() });
    if (!existingItem) {
      return res.status(404).json({ msg: "Inventory item not found" });
    }
    const previousQuantity = existingItem.stock.quantity;
    const updatedItem = await Inventory.findOneAndUpdate(
      { sku: sku.toUpperCase() },
      { $inc: { "stock.quantity": incrementBy } },
      { new: true, runValidators: true },
    );
    if (updatedItem) {
      await Transaction.create({
        inventoryItem: updatedItem._id,
        sku: updatedItem.sku,
        itemName: updatedItem.itemName,
        transactionType: "stock_update",
        quantity: incrementBy,
        previousQuantity,
        currentQuantity: updatedItem.stock.quantity,
        performedBy: req.user?.name || req.user?.first_name || "system",
        note,
      });

      res.status(200).json({ msg: "Item updated successfully" });
    } else {
      res.status(404).json({ msg: "Inventory item not found" });
    }
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

const sellInventoryItem = async (req, res) => {
  try {
    const { sku } = req.params;
    const { quantity, note } = req.body;
    const decrementBy = Number(quantity);
    if (!Number.isFinite(decrementBy) || decrementBy <= 0) {
      return res
        .status(400)
        .json({ msg: "Quantity must be a positive number" });
    }
    const existingItem = await Inventory.findOne({ sku: sku.toUpperCase() });
    if (!existingItem) {
      return res.status(404).json({ msg: "Inventory item not found" });
    }
    const previousQuantity = existingItem.stock.quantity;
    const item = await Inventory.findOneAndUpdate(
      { sku: sku.toUpperCase(), "stock.quantity": { $gte: decrementBy } },
      { $inc: { "stock.quantity": -decrementBy } },
      { new: true, runValidators: true },
    );
    if (item) {
      await Transaction.create({
        inventoryItem: item._id,
        sku: item.sku,
        itemName: item.itemName,
        transactionType: "stock_sale",
        quantity: decrementBy,
        previousQuantity,
        currentQuantity: item.stock.quantity,
        performedBy: req.user?.name || req.user?.first_name || "system",
        note,
      });

      return res.status(200).json({ msg: "Stock sold successfully" });
    }
    return res.status(400).json({ msg: "Insufficient stock quantity" });
  } catch (error) {
    return res.status(400).json({ msg: error.message });
  }
};

const getInventoryTransactions = async (req, res) => {
  try {
    const { sku, type, limit = 100 } = req.query;
    const parsedLimit = Math.min(Math.max(Number(limit) || 100, 1), 500);
    const filter = {};
    if (sku) {
      filter.sku = String(sku).toUpperCase();
    }
    if (type) {
      filter.transactionType = type;
    }
    const transactions = await Transaction.find(filter)
      .sort({ createdAt: -1 })
      .limit(parsedLimit)
      .lean();
    return res.status(200).json(transactions);
  } catch (error) {
    return res.status(400).json({ msg: error.message });
  }
};

const getInventoryItems = async (req, res) => {
  try {
    const items = await Inventory.find({})
      .populate("supplier", "name type")
      .sort({ createdAt: -1 });
    if (items.length > 0) {
      res.status(200).json(items);
    } else {
      res.status(404).json({ msg: "No inventory items found" });
    }
  } catch (error) {
    res.status(400).json({ msg: "Error occurred", error: error.message });
  }
};

module.exports = {
  addinventoryItem,
  updateInventoryItem,
  sellInventoryItem,
  getInventoryTransactions,
  getInventoryItems,
};
