const {
  addinventoryItem,
  updateInventoryItem,
  sellInventoryItem,
  getInventoryTransactions,
  getInventoryItems,
} = require("../controllers/inventorycontroller");
const { checkauth } = require("../middleware/checkauth");
const router = require("express").Router();

//routes
router.post("/add-inventory-item", checkauth, addinventoryItem);
router.put("/update-inventory-item/:sku", checkauth, updateInventoryItem);
router.put("/sell-inventory-item/:sku", checkauth, sellInventoryItem);
router.get("/transactions", checkauth, getInventoryTransactions);
router.get("/get-inventory-items", checkauth, getInventoryItems);

module.exports = router;
