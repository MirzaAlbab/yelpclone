const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const app = express();
const { timingSafeEqual } = require("node:crypto");
var methodOverride = require("method-override");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
// middleware
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
// connect mongo
if (require.main === module) mongoose
  .connect("mongodb://127.0.0.1:27017/yelp_clone")
  .then((result) => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.log(err);
  });

// models
const Place = require("./models/place");

// This example has no user accounts: a deployment-wide write token gates every mutation.
function requireWriteToken(req, res, next) {
  const token = process.env.WRITE_TOKEN;
  if (!token || token.length < 32) return res.sendStatus(503);
  const supplied = req.get('authorization');
  const expected = `Bearer ${token}`;
  if (!supplied || Buffer.byteLength(supplied) !== Buffer.byteLength(expected) ||
      !timingSafeEqual(Buffer.from(supplied), Buffer.from(expected))) return res.sendStatus(403);
  next();
}
app.use((req, res, next) => {
  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) return requireWriteToken(req, res, next);
  next();
});

// routes
app.get("/", (req, res) => {
  res.render("home");
});
app.get("/places", async (req, res) => {
  const places = await Place.find();
  res.render("places/index", { places });
});
app.get("/places/create", async (req, res) => {
  res.render("places/create");
});
app.post("/places", async (req, res) => {
  const place = new Place(req.body.place);
  await place.save();
  res.redirect("/places");
});
app.get("/places/:id", async (req, res) => {
  const place = await Place.findById(req.params.id);
  res.render("places/show", { place });
});
app.get("/places/:id/edit", async (req, res) => {
  const place = await Place.findById(req.params.id);
  res.render("places/edit", { place });
});
app.put("/places/:id", async (req, res) => {
  const place = await Place.findByIdAndUpdate(req.params.id, {
    ...req.body.place,
  });
  res.redirect(`/places/${place._id}`);
});
app.delete("/place/:id", async (req, res) => {
  await Place.findByIdAndDelete(req.params.id);
  res.redirect("/places");
});

// Seeding belongs in a local, explicitly invoked script, never a public HTTP route.
if (require.main === module) {
  app.listen(process.env.PORT || 3000, () => console.log('Server is running'));
}
module.exports = { app };
