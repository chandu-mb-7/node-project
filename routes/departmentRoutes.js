const express = require("express");
const { createDepartments } = require("../controllers/departmentController");
const { getDepartments } = require("../controllers/departmentController");


const router = express.Router();

router.post("/departments", createDepartments);
router.get("/departments", getDepartments);


module.exports = router;
