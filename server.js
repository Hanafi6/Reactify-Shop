const jsonServer = require("json-server");
const auth = require("json-server-auth");

const app = jsonServer.create();
const router = jsonServer.router("db.json");

// middlewares
app.use(jsonServer.defaults());
app.db = router.db;

// auth routes
app.use(auth);
app.use(router);

app.listen(5000, () => {
  console.log("🚀 JSON Server Auth running on http://localhost:5000");
});
