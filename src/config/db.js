


const { Pool } = require("pg");
//importing a class of postgre name Pool. it is like writing const Pool = require("pg").Pool ;

// Create a connection pool
const pool = new Pool({ // creating an instance
    connectionString: process.env.DATABASE_URL
});

// Export the pool
module.exports = pool;


