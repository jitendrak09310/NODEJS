const express = require("express");
const bodyParser = require("body-parser");
var app = express();
app.set("view engine", "ejs");

var daytext = "";

app.get("/", function (req, res) {
  var d = new Date();
  var day = d.getDay();
  if (day == 0 || day == 7) daytext = "Today is Weekend...";
  else daytext = "Week day";
  console.log(daytext);
  res.render("list", { dayej: daytext });
});
app.listen(5500, function () {
  console.log("Server Started");
});
