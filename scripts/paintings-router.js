/*module will handle all the paintings route handling for our API. It will export an object 
containing the different route handlers.*/

// error messages returned in JSON format 
const jsonMessage = (msg) => {
    return { message: msg };
};

/* Module for handling specific requests/routes for paintings data  */
const provider = require('./paintingsData-provider.js'); 
const paintings = provider.data;

// Returns JSON for all paintings 
const handleAllPaintings = (app) => {
    app.get('/api/paintings', (req, resp) => { resp.json(paintings) });
};

// Returns JSON for the single painting whose id matches the provided id
const handleSinglePainting = (app) => {
    app.get('/api/painting/:id', (req, resp) => {
        const id = req.params.id;
        //search array for id
        const match = paintings.filter(obj =>
            String(obj.paintingID) === id);
            //return matching id
            if(match.length > 0) {
                resp.json(match);
            } else {
                resp.json(jsonMessage(`Painting Id ${id} not found`));
            }
    });
};

// Returns JSON for the paintings whose gallery id matches the provided gallery id
const handleSingleGallery = (app) => {
    app.get('/api/painting/gallery/:id', (req, resp) => {
        const id = req.params.id;
        //search array for id
        const match = paintings.filter(obj =>
            String(obj.gallery.galleryID) === id);
            //return matching id
            if(match.length > 0) {
                resp.json(match);
            } else {
                resp.json(jsonMessage(`Gallery Id ${id} not found`));
            }
    });
};

// Returns JSON for the paintings whose artist id matches the provided artist id
const handleSingleArtist = (app) => {
    app.get('/api/painting/artist/:id', (req, resp) => {
        const id = req.params.id;
        //search array for id
        const match = paintings.filter(obj =>
            String(obj.artist.artistID) === id);
            //return matching id
            if(match.length > 0) {
                resp.json(match);
            } else {
                resp.json(jsonMessage(`Artist Id ${id} not found`));
            }
    });
};

// Returns all paintings whose yearOfWork field is between the two supplied values
const handleYearOfWork = (app) => {
 app.get('/api/painting/year/:min/:max', (req, resp) => {
        const min = Number(req.params.min);
        const max = Number(req.params.max);
        const matches = paintings.filter((obj) => 
           Number(obj.yearOfWork) >= min && Number(obj.yearOfWork) <= max);        
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(
                `No painting matches found from years ${min} to ${max}`));
        } 
    });
};

// Returns JSON for the paintings whose title contains 
// (somewhere) the provided text. This search should
// be case insensitive.
const handleMatchingText = (app) => {
 app.get('/api/painting/title/:text', (req, resp) => {
        const text = req.params.text.toLowerCase();
        const match = paintings.filter((obj) => 
            obj.title.toLowerCase().includes(text));
        if (match.length > 0) {
            resp.json(match);
        } else {
            resp.json(jsonMessage(
                `No title matches found for ${text}`));
        } 
    });
};

module.exports = {
    handleAllPaintings,
    handleSinglePainting,
    handleSingleGallery,
    handleSingleArtist,
    handleYearOfWork,
    handleMatchingText
};

