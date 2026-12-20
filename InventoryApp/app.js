//Import Databse Control Function From Packages
import { DatabaseSync } from 'node:sqlite';

console.log('Starting app.js');

//Connect to db
const db = new DatabaseSync('test.db');

//logs for testing
console.log('Connected to database');

//create a basic table for testing purposes
db.exec('CREATE TABLE IF NOT EXISTS test (id NUMBER, name TEXT)');

//Create new data in the database
function newData(id, name) {
    return db.prepare('INSERT INTO test (id, name) VALUES (?, ?)').run(id, name);
}

//Grab data based on id
function getData(id) {
    return db.prepare('SELECT * FROM test WHERE id = ?').get(id);
}

// Basic Function Remidner.
// var test = function() {
//     console.log('test');
// }

// function sayTest(test) {
//     test();
// }

// sayTest(test);


newData(0, 'test1');
console.log(getData(0));

//Close the connection to the database
db.close();