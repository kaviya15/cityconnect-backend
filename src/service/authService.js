const { Auth } = require("../models/AuthModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

class userServiceLayer {
  constructor() {
    console.log("service layer invoked....");
    this.authModel = new Auth();
  }
  createToken(id) {
    console.log(process.env.SECRET, " process.env.SECRET");
    return jwt.sign({ id }, process.env.SECRET, { expiresIn: "1hr" });
  }

  async login(body) {
    try {
      const { email, password } = body;
      const existing_user = await this.authModel.findOne(email);
      console.log(existing_user, "existing users");
      if (existing_user[0]) {
        /**check for password match  */
        const passmatch = await bcrypt.compare(
          password,
          existing_user[0].password
        );
        if (passmatch) {
          let token = this.createToken(existing_user[0].email);
          return { id: existing_user[0].id, token, success: true };
        } else {
          return {
            id: existing_user[0].id,
            success: false,
            error: `Invalid password`,
          };
        }
      } else {
        return {
          id: null,
          success: false,
          error: `No Such User Found`,
        };
      }
    } catch (err) {
      throw new Error(err);
    }
  }

  async signup(body) {
    try {
      const { email, password } = body;
      const user = await this.authModel.findOne(email);
      console.log("user", user, email);
      if (user.length > 0) {
        return {
          id: user.id,
          success: false,
          error: `Existing user`,
        };
      } else {
        console.log("creating new user for id");
        const salt = await bcrypt.genSalt();
        console.log(salt, "salt");
        const hashedPassword = await bcrypt.hash(password, salt);
        console.log(hashedPassword, "hashedPassword");
        /**create token */
        console.log(email, "email");
        const new_user = await this.authModel.save(email, hashedPassword);
        console.log("new_user", new_user, email);
        let token = this.createToken(email);
        console.log(token, " token");
        return { id: new_user[0].id, token, success: true, error: {} };
      }
    } catch (err) {
      console.log(err, "err");
      throw new Error(err);
    }
  }
}
module.exports = { userServiceLayer };
