const {DataTypes} = require("sequelize")
const sequelize = require("../util/db.js")
const course = sequelize.define("course",{
    id : {
        type : DataTypes.INTEGER,
        autoIncrement : true,
        primaryKey : true
    },
    name : {
        type : DataTypes.STRING,
        allowNull : true
    }
})
module.exports = course