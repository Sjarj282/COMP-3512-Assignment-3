const fs = require("fs");
const path = require("path");
const express = require("express");

// Each variable will contain the data from its corresponding JSON file
const artistsPath = path.join(__dirname, 'artists.json');
const galleriesPath = path.join(__dirname, 'galleries.json');
const paintingsPath = path.join(__dirname, 'paintings-nested.json');

// loads the .json files into memory and converts its text contents into a JavaScript array
const artists = JSON.parse(fs.readFileSync(artistsPath, "utf8"));
const galleries = JSON.parse(fs.readFileSync(galleriesPath, "utf8"));
const paintings = JSON.parse(fs.readFileSync(paintingsPath, "utf8"));

// Create the express app
const app = express();


//////////////////////////////////////////
////////   PAINTINGS
////////////////////////////////////////// 
// Get all paintings
app.get("/api/paintings", (req, resp) => {
    resp.json(paintings);
});

// Find a painting by ID
app.get("/api/painting/:id", (req, resp) => {
    // Assigns request ID data. Because the JSON text are strings, we need to convert the id and other fields into Numbers.
    // This will be performed on the years as well.
    const id = Number(req.params.id);

    // Query to find the requested ID 
    const painting = paintings.find(p => p.paintingID === id);

    // if the painting exists, returns the JSON data.
    if (painting){
        resp.json(painting);
    } else {
        resp.json({ message: "Painting not found"});
    }
});

// Find paintings by artist ID
app.get("/api/painting/artist/:id", (req, resp) => {
    const id = Number(req.params.id);

    const matches = paintings.filter( p => p.artist.artistID === id);

    if (matches.length > 0){
        resp.json(matches);
    } else {
        resp.json( {message: "No paintings found"});
    }
});

// Search painting by title
app.get("/api/painting/title/:text", (req, resp) => {
    
    const searchText = req.params.text.toLowerCase();

    // matches the selected title from the Array
    const matches = paintings.filter(p => p.title.toLowerCase().includes(searchText));

    if (matches.length > 0 ){
        resp.json(matches);
    } else {
        resp.json( { message: "No matching paintings found" });
    }
});

// Find paintings within a year range
app.get("/api/painting/year/:min/:max", (req, resp) => {
    
    const firstYear = Number(req.params.min);
    const secondYear = Number(req.params.max);

    // Used specifically to work on reversed years (1900, 1850).
    const min = Math.min(firstYear, secondYear);
    const max = Math.max(firstYear, secondYear);

    const matches = paintings.filter(p => p.yearOfWork >= min && p.yearOfWork <= max);

    if (matches.length > 0){
        resp.json(matches);
    } else {
        resp.json({ message: "No paintings found" });
    }
});


// Find paintings by gallery ID
app.get("/api/painting/gallery/:id", (req, resp) => {

    const id = Number(req.params.id);

    const matches = paintings.filter( p => p.gallery.galleryID === id);

    if (matches.length > 0){
        resp.json(matches);
    } else {
        resp.json( { message: "No paintings found" });
    }
});

//////////////////////////////////////////
////////   ARTISTS
////////////////////////////////////////// 
// When someone requests /api/artists, they will receive all the artists
app.get("/api/artists", (req, resp) => {
    resp.json(artists);
});

// find artists by country
app.get("/api/artists/:country", (req, resp) => {

    const country = req.params.country.toLowerCase();

    const matches = artists.filter( a => a.Nationality.toLowerCase() === country);

    if (matches.length > 0){
        resp.json(matches);
    } else {
        resp.json( { message: "No artists found" });
    }
});

// Find artists by country AND birth-year range
app.get("/api/artists/year/:country/:min/:max", (req, resp) => {
    
    const country = req.params.country.toLowerCase();

    const firstYear = Number(req.params.min);
    const secondYear = Number(req.params.max);

    // Used for handling reversed year ranges
    const min = Math.min(firstYear, secondYear);
    const max = Math.max(secondYear, firstYear);

    const matches = artists.filter( a => a.Nationality.toLowerCase() === country && Number(a.YearOfBirth) >= min && Number(a.YearOfBirth) <= max);

    if (matches.lengtht > 0){
        resp.json(matches);
    } else {
        resp.json({ message: "No artists found"});
    }
});


//////////////////////////////////////////
////////   GALLERIES
////////////////////////////////////////// 
// Return all galleries
app.get("/api/galleries", (req, resp) => {
    resp.json(galleries);
});

// Find all galleries by country
app.get("/api/galleries/:country", (req, resp) => {

    const country = req.params.country.toLowerCase();

    const matches = galleries.filter(g => g.GalleryCountry.toLowerCase() === country);

    if (matches.length > 0) {
        resp.json(matches);
    } else {
        resp.json({ message: "No galleries found" });
    }
});


// uses the port supplied by an environment variable or hosting platform. If PORT is not set, use 8080 instead.
const port = process.env.PORT || 8080;

app.listen(port, () => {
    console.log("Server running on port " + port);
});



