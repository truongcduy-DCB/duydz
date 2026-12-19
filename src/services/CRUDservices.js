import bcrypt from "bcryptjs";
import db from "../models/index";

const salt = bcrypt.genSaltSync(10);

let createNewUser = (dataUser) => {
  return new Promise(async (resolve, reject) => {
    try {
      let hashPasswordFromBcrypt = await hashUserPassword(dataUser.password);
      await db.User.create({
        firstName: dataUser.firstName,
        lastName: dataUser.lastName,
        email: dataUser.email,
        password: hashPasswordFromBcrypt,
        address: dataUser.address,
        phoneNumber: dataUser.phoneNumber,
        gender: dataUser.gender === "1" ? true : false,
        roleId: dataUser.roleId,
        positionId: dataUser.positionId,
      });
      resolve("Create new user successfully!");
    } catch (e) {
      reject(e);
    }
  });
};

let hashUserPassword = (password) => {
  return new Promise(async (resolve, reject) => {
    try {
      let hashPassword = await bcrypt.hashSync(password, salt);
      resolve(hashPassword);
    } catch (e) {
      reject(e);
    }
  });
};

module.exports = {
  createNewUser: createNewUser,
  hashUserPassword: hashUserPassword,
};
