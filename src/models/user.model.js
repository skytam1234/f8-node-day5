const pool = require("../config/database");

class User {
  async findAll(limit, offset) {
    const [rows] = await pool.query(`select * from users limit ? offset ?;`, [
      limit,
      offset,
    ]);
    return rows;
  }

  async count() {
    const [rows] = await pool.query("select count(*) as count from users;");
    return rows[0].count;
  }

  async findOne(id) {
    const [rows] = await pool.query(`select * from users where id = ? `, [id]);
    return rows[0];
  }

  async findByEmail(email) {
    const query = `select id, email,password from users where email = ?;`;
    const [rows] = await pool.query(query, [email]);
    return rows[0];
  }
  async findByEmailByPassWord(email, password) {
    const query = `select id, email,password from users where email = ? and password= ?;`;
    const [rows] = await pool.query(query, [email, password]);
    if (rows.length < 1) return null;
    return rows[0];
  }
  async checkEmailExist(email) {
    const query = `select * from users where email = ?;`;
    const [rows] = await pool.query(query, [email]);
    return rows.length > 0;
  }

  async create(email, password) {
    const [{ insertId }] = await pool.query(
      `insert into users (email, password) values (?, ?)`,
      [email, password]
    );
    return insertId;
  }
  async search(query) {
    const [rows] = await pool.query(
      `select * from users where  email like %?% `,
      [query]
    );
    return rows;
  }
}

module.exports = new User();
