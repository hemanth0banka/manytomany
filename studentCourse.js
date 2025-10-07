const {DataTypes} = require("sequelize")
const sequelize = require("../util/db.js")
const studentCourse = sequelize.define("studentCourse",{
    id : {
        type : DataTypes.INTEGER,
        autoIncrement : true,
        primaryKey : true
    }
})
module.exports = studentCourse