const mysql = require('mysql2');
// export const mysqlPool = mysql.createPool({
//     host: "localhost",
//     user:"root",
//     password:"",
//     database: "CSC350 FullStackWeb",
// })

export const mysqlPool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '',
    database: process.env.DB_NAME || 'u6610371_csc350',
    port: Number(process.env.DB_PORT || 3306),
    waitForConnections: true,
    connectionLimit: 10,
    ssl: process.env.DB_SSL === 'true' ? { minVersion: 'TLSv1.2', rejectUnauthorized: true } : undefined,
  });
  