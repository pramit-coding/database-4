var mysql = require("mysql")
var connection = mysql.createConnection({
    host: " sql12.freesqldatabase.com",
    name: "sql12814302",
    user: "sql12814302",
    password: "deZzTkS6YR"

});

var sql = "DELETE FROM Students WHERE ID = '1'";

connection.query(sql, function(err, result){
    if (err) throw err;
    console.log("Update query succesful!");
});