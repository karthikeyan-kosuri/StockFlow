const {Router}=require('express');
const {add_supplier_buyer, getsupplierbuyers}=require('../controllers/s&bcontroller');
const { checkauth } = require('../middleware/checkauth');
const router=Router();

router.post('/add-supplier-buyer',checkauth,add_supplier_buyer);
router.get('/get-suppliers-buyers',checkauth, getsupplierbuyers);
module.exports=router;