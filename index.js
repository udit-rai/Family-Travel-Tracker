import express from "express";
import bodyParser from "body-parser";
import pg from "pg";
let users=[];
const app = express();
const port = 3000;

const db = new pg.Client({
  user: "your_username",
  host: "localhost",
  database: "your_dbname",
  password: "your_password",
  port: 5432,
});
db.connect();

let currentUserId;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

//Pulling Users from DB and assigning to users array of objects
function getUsers() {
db.query("SELECT * FROM users", (err, res) => {
  if (err || res.rows.length === 0){
    console.error("Error fetching users:", err);
  }
  else {
    users = res.rows;
    // console.log(users);
  }});
}

getUsers();

async function checkVisisted() {
  const result = await db.query("SELECT color, country_code FROM visited_countries JOIN users ON visited_countries.id = users.id");
  // const userDetails = await db.query("SELECT color FROM users WHERE id = ($1)", []);
  let countries = [];
  result.rows.forEach((row) => {
    countries.push(row.color, row.country_code);
    // console.log(countries);
  });
  return countries;
}
app.get("/", async (req, res) => {
  const countries = await checkVisisted();
  let usersToSend = await db.query("SELECT DISTINCT users.id, users.name, color FROM users JOIN visited_countries ON visited_countries.id = users.id");
    // console.log(users[0].name);
  res.render("index.ejs", {
    countries: countries,
    total: (countries.length)/2, //Since it's an array of both country_code and color 
    users: users,
    color: "teal"
  });
});
app.post("/add", async (req, res) => {
  if (req.body.home) {
    res.redirect("/");
  }
  else {
  // console.log(req.body)
  const input = req.body["country"];

  try {
    const result = await db.query(
      "SELECT country_code FROM countries WHERE LOWER(country_name) LIKE '%' || $1 || '%';",
      [input.toLowerCase()]
    );

    const data = result.rows[0];
    const countryCode = data.country_code;
    try {
      await db.query(
        "INSERT INTO visited_countries (country_code, id) VALUES ($1, $2)",
        [countryCode, currentUserId]
      );
      res.redirect("/");
    } catch (err) {
      console.log(err);
    }
  } catch (err) {
    console.log(err);
  }
  }
});

app.post("/user", async (req, res) => {
  if (req.body.add != "new") {
  let userId = req.body.user;
  let countriesObject = await db.query("SELECT country_code FROM visited_countries WHERE id = ($1)", [userId]);
  let countriesArray = countriesObject.rows.map(row => row.country_code);
  let userObject = await db.query("SELECT * FROM users WHERE id = ($1)", [userId]);
  currentUserId = userId;
  // console.log(userObject);
  res.render("index.ejs",
    {
      countries: countriesArray,
      total: countriesArray.length,
      users: userObject.rows,
      color: userObject.rows[0].color
    });
  } else {
    res.render("new.ejs");
  }
});

app.post("/new", async (req, res) => {
  const newName = req.body.name;
  const newColor = req.body.color;
  //Insert the new user into the users table
  try {
    const result = await db.query("INSERT INTO users (name, color) VALUES ($1, $2) RETURNING id", [newName, newColor]);
    const newUserId = result.rows[0].id;
    // console.log(newUserId);
    res.redirect("/");
  }
  catch (err) {
    res.render("new.ejs", err);
  }
});


app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
