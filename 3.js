var mysql = require("mysql")
var connection = mysql.createConnection({
    host: " sql12.freesqldatabase.com",
    name: "sql12814302",
    user: "sql12814302",
    password: "deZzTkS6YR"

});

var sql = "SELECT Students.Name,Studentsx.Last Name FROM Students JOIN Studentsx ON Students.ID = Studentsx.ID";

connection.query(sql, function(err, result){
    if (err) throw err;
    console.log("Update query succesful!");
});