
# Art Data API — COMP-3512-Assignment-3

## Overview

This project is an Application Programming Interface (API) that displays art museum data. Written in JSON format, the paintings, artists, and galleries are included. Route handlers and data providers filter records by ID, country, year ranges, and title text. When no matches are made, a JSON error message will be returned. 

## Built With

- **Node.js** — JavaScript runtime
- **Express** — API routing
- **Render.com** — Cloud hosting (https://comp-3512-assignment-3-jo.onrender.com)

## Project Structure

| File  | Description |
| ------------- | ------------- |
| `server.js`  | Main application entry point, initializes Express, registers API route modules, starts the HTTP server.  |
| `scripts/artist-router.js`  | API endpoints for querying artists by all records, country, and birth year range.  |
| `scripts/galleries-router.js`  | API endpoints for querying galleries by all records and country.  |
| `scripts/paintings-router.js`  | API endpoints for querying paintings by ID, gallery ID, artist ID, year range, and title substring.  |
| `scripts/artistData-provider.js`  | Reads and parses `artists.json` from the `data/` directory and exports it for the artist router.  |
| `scripts/galleriesData-provider.js`  | Reads and parses `galleries.json` from the `data/` directory and exports it for the gallery router.  |
| `scripts/paintingData-provider.js`  | Reads and parses `paintings.json` from the `data/` directory and exports it for the painting router.  |

## API Endpoints

| Endpoint  | Description |
| ------------- | ------------- |
| `/api/paintings`  | Returns JSON for all paintings.  |
| `/api/painting/id `  | Returns JSON for the single painting whose id matches the provided id.  |
| `/api/painting/gallery/id`  | Returns JSON for the paintings whose gallery id matches the provided gallery id.  |
| `/api/painting/artist/id`  | Returns JSON for the paintings whose artist id matches the provided artist id.  |
| `/api/painting/year/min/max`  | Returns all paintings whose yearOfWork field is between the two supplied values.  |
| `/api/painting/title/text`  | Returns JSON for the paintings whose title contains (somewhere) the provided text.  |
| `/api/artists`  | Returns JSON for all artists.  |
| `/api/artists/country`  | Returns JSON for all artists from the specified country.  |
| `/api/artists/year/min/max/country`  | Returns JSON for all artists from the specified country whose years are between the two provided years.  |
| `/api/galleries`  |  Returns JSON for all galleries.  |
| `/api/galleries/country`  | Returns JSON for all galleries from the specified country.  |

## Testing 

* https://comp-3512-assignment-3-jo.onrender.com/api/paintings
* https://comp-3512-assignment-3-jo.onrender.com/api/painting/433
* https://comp-3512-assignment-3-jo.onrender.com/api/painting/sdfds
* https://comp-3512-assignment-3-jo.onrender.com/api/painting/43374534856
* https://comp-3512-assignment-3-jo.onrender.com/api/painting/gallery/7
* https://comp-3512-assignment-3-jo.onrender.com/api/painting/gallery/43374534856
* https://comp-3512-assignment-3-jo.onrender.com/api/painting/artist/106
* https://comp-3512-assignment-3-jo.onrender.com/api/painting/artist/43374534856
* https://comp-3512-assignment-3-jo.onrender.com/api/painting/year/1850/1900
* https://comp-3512-assignment-3-jo.onrender.com/api/painting/year/1900/1850
* https://comp-3512-assignment-3-jo.onrender.com/api/painting/year/2200/2400
* https://comp-3512-assignment-3-jo.onrender.com/api/painting/title/self
* https://comp-3512-assignment-3-jo.onrender.com/api/painting/title/dfjkghdfkgh
* https://comp-3512-assignment-3-jo.onrender.com/api/artists
* https://comp-3512-assignment-3-jo.onrender.com/api/artists/Netherlands
* https://comp-3512-assignment-3-jo.onrender.com/api/artists/sdfjjsdf
* https://comp-3512-assignment-3-jo.onrender.com/api/artists/year/France/1800/1900
* https://comp-3512-assignment-3-jo.onrender.com/api/artists/year/dsfdskj/1800/1900
* https://comp-3512-assignment-3-jo.onrender.com/api/artists/year/France/1900/1700
* https://comp-3512-assignment-3-jo.onrender.com/api/galleries
* https://comp-3512-assignment-3-jo.onrender.com/api/galleries/france
* https://comp-3512-assignment-3-jo.onrender.com/api/galleries/kcvhvxchbkcj