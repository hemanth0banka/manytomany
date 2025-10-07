const {DataTypes} = require("sequelize")
const sequelize = require("../util/db.js")
const employee = sequelize.define("employee",{
    employeeId : {
        type : DataTypes.INTEGER,
        unique : true,
        allowNull : false,
        primaryKey : true
    },
    name : {
        type : DataTypes.STRING,
        allowNull : false
    },
    email : {
        type : DataTypes.STRING,
        allowNull : false
    }
})
module.exports = employee