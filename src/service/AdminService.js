// services/adminService.js
const AdminRepo = require("../repository/admin.js");

const AdminService = {
  createAdmin: async (data) => {
    const existing = await AdminRepo.findByEmail(data.email);
    if (existing) throw new Error("Admin with this email already exists");
    return await AdminRepo.create(data);
  },

  getAdminsByCounty: async (county) => {
    return await AdminRepo.findByCounty(county);
  },

  getAllAdmins: async () => {
    return await AdminRepo.findAll();
  },

  updateAdmin: async (id, data) => {
    const admin = await AdminRepo.findById(id);
    if (!admin) throw new Error("Admin not found");
    return await AdminRepo.update(id, data);
  },

  deleteAdmin: async (id) => {
    const admin = await AdminRepo.findById(id);
    if (!admin) throw new Error("Admin not found");
    return await AdminRepo.delete(id);
  },
};

module.exports = AdminService;
