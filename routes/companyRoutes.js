const express = require("express");
const verifyToken = require("../middleware/verifyToken");
const { addCompany, addEmployee, getEmployees,  highSalEmp, updbydpt,  dltEmp } = require("../controllers/companyController");

const router = express.Router();

router.post("/company",  verifyToken, addCompany);
router.post("/employee",  verifyToken, addEmployee);
router.get("/employees",  verifyToken, getEmployees);
router.get("/highsal",  verifyToken,  highSalEmp);
router.patch("/updsal",  verifyToken,updbydpt);
router.get("/updated",  verifyToken, updbydpt);
router.delete("/delete",  verifyToken, dltEmp);


module.exports = router;
