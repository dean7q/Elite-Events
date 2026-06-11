const express = require("express");
const router = express.Router();
const inquiryController = require("../controllers/inquiryController");

router.post("/", inquiryController.createInquiry);
router.get("/all", inquiryController.getInquiries); // This is our new bridge
router.put("/status/:id", inquiryController.updateInquiryStatus); // This route takes an 'id' from the URL and runs the update function
router.delete("/:id", inquiryController.deleteInquiry); // This tells the server to listen for DELETE requests
router.put("/edit/:id", inquiryController.updateInquiryDetails);

module.exports = router;