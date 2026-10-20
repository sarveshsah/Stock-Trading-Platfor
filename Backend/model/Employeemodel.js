const {model} = require('mongoose');
const {EmployeeSchema} = require("../schema/EmployeeSchema");
const Employeemodel = new model("employees",EmployeeSchema);
module.exports = {Employeemodel};