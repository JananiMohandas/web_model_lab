const Employee = require("../models/employee");

const addEmployee = async (req, res) => {
  try {
    const { name, salary, department } = req.body;

    if (!name || salary === "" || !department) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const employee = new Employee({
      name,
      salary,
      department,
    });

    await employee.save();
    res.json({ message: "Employee added successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find();
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, salary, department } = req.body;

    if (!name || salary === "" || !department) {
      return res.status(400).json({ message: "All fields are required" });
    }

    await Employee.findByIdAndUpdate(id, {
      name,
      salary,
      department,
    });

    res.json({ message: "Employee updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    await Employee.findByIdAndDelete(id);
    res.json({ message: "Employee deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  addEmployee,
  getEmployees,
  updateEmployee,
  deleteEmployee,
};
