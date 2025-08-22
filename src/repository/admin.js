// repositories/adminRepo.js
// import Admin from "../models/Admin.js";
const Admin = require("../models/adminModel.js");

const AdminRepo = {
  create: async (data) => await Admin.create(data),

  findById: async (id) => await Admin.findById(id),

  findByEmail: async (email) => await Admin.findOne({ email }),

  findByCounty: async (county) => await Admin.find({ county }),

  findAll: async () => await Admin.find(),

  update: async (id, data) =>
    await Admin.findByIdAndUpdate(id, data, { new: true }),

  delete: async (id) => await Admin.findByIdAndDelete(id),
};

module.exports = AdminRepo;
