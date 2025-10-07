const {DataTypes} = require("sequelize")
const sequelize = require("../util/db.js")
const student = sequelize.define("student",{
    id : {
        type : DataTypes.INTEGER,
        autoIncrement : true,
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
module.exports = student