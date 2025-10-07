const employee = require("./employee.js")
const employeesdata = require("./employeesdata.js")
const student = require("./students.js")
const course = require("./courses.js")
const studentCourse = require("./studentCourse.js")

employeesdata.hasOne(employee,{
    foreignKey : "employeeId"
})
employee.belongsTo(employeesdata,{
    foreignKey : "employeeId"
})

student.belongsToMany(course,{through : studentCourse})
course.belongsToMany(student,{through : studentCourse})

module.exports = {employee,employeesdata}