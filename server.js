const path = require("path");
const express = require("express");

const app = express();
app.use('/static', express.static(path.join(__dirname, 'data')));

//  Import all separate router modules
const artistRouter = require('./scripts/artist-router.js');
const galleriesRouter = require('./scripts/galleries-router.js');
const paintingsRouter = require('./scripts/paintings-router.js');

// Register all routes onto the SAME 'app' instance
artistRouter.handleAllArtists(app);
artistRouter.handleArtistCountry(app);
artistRouter.handleYearCountry(app);

galleriesRouter.handleAllGalleries(app);
galleriesRouter.handleGalleryCountry(app);

paintingsRouter.handleAllPaintings(app);
paintingsRouter.handleSinglePainting(app);
paintingsRouter.handleSingleGallery(app);
paintingsRouter.handleSingleArtist(app);
paintingsRouter.handleYearOfWork(app);
paintingsRouter.handleMatchingText(app);

// (Call Partner A's painting route handlers on 'app' here too)

//Start the server ONCE at the bottom
const port = process.env.PORT || 8080;
app.listen(port, () => {
    console.log("Server running at port = " + port);
});