const {DataTypes} = require("sequelize")
const sequelize = require("../util/db.js")
const employeesdata = sequelize.define("employeesdata",{
    employeeId : {
        type : DataTypes.INTEGER,
        unique : true,
        allowNull : false,
        primaryKey : true
    },
    department : {
        type : DataTypes.STRING,
        allowNull : false
    },
    role : {
        type : DataTypes.STRING,
        allowNull : false
    }
})
module.exports = employeesdata