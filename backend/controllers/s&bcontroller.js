const SupplierBuyer = require("../models/supplier&buyer");
const add_supplier_buyer = async (req, res) => {
  const { name, type,email,company, contact, categories, location } = req.body;
  try {
    const newsupplierbuyer = await SupplierBuyer.create({
      name,
      type,
      contact,
      email,
      company,
      categories,
      location,
    });
    if (newsupplierbuyer) {
      res.status(201).json({ msg: "Supplier added successfully" });
    }
    else{
        res.status(400).json({msg:"Failed to add supplier/buyer"});
        console.log("Failed to add supplier/buyer");
    }
  } catch (error) {
    res.status(400).json({ msg: "Error occurred", error: error.message });
    console.log(error);
  }
};
const getsupplierbuyers= async (req,res)=>{
    try {
        const supplierbuyers= await SupplierBuyer.find({});
        if (supplierbuyers.length>0){
            res.status(200).json(supplierbuyers);
        }
        else{
            res.status(404).json({msg:"No supplier/buyer found"});
        }
    }
    catch(error){
        res.status(400).json({ msg: "Error occurred", error: error.message });
    }
}
module.exports = { add_supplier_buyer,getsupplierbuyers };
