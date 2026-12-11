COMP 3512 - Assignment 3
-----------------------------------------------------------------------

Overview
-----------------------------------------------------------------------
This project is a REST API build using Node.js and Express. It uses JSON data files containing information about paintings, artists, and galleries.

The API provides endpoints to retrieve and filter paintings, galleries, and artists based on different criteria.

Technologies Used
- Node.js
- Express.js
- JavaScript
- JSON

API Testing
The following links can be used to test the API endpoints.
https://comp-3512-assignment-3-jj3p.onrender.com/

Paintings
Description                              API Endpoint
-----------------------------------------------------------------------
Returns JSON for all paintings                 /api/paintings        

Returns JSON for the single painting           /api/painting/id 
whose id matches the provided id.  

Returns JSON for the paintings whose           /api/painting/gallery/id
gallery id matches the provided gallery 
id. 

Returns JSON for the paintings whose           /api/painting/artist/id
artist id matches the provided artist 
id.

Returns all paintings whose yearOfWork          /api/painting/year/min/max 
field is between the two supplied values.

Returns JSON for the paintings whose title      /api/painting/title/text
contains (somewhere) the provided text. This 
search should be case insensitive.


Artists
Description                              API Endpoint
-----------------------------------------------------------------------
Returns JSON for all artists                   /api/artists

Returns JSON for all artists from the          /api/artists/country
specified country. This should be case 
insensitive. 

Returns JSON for all artists from the          /api/artists/year/min/max/country
specifiedcountry whose years are between 
the two provided years. This should be case 
insensitive.


Gallery
Description                              API Endpoint
-----------------------------------------------------------------------
Returns JSON for all galleries              /api/galleries

Returns JSON for all galleries from the     /api/galleries/country
specified country. This should be case 
insensitive.



Links     
-----------------------------------------------------------------------
/api/paintings
https://comp-3512-assignment-3-jj3p.onrender.com/api/paintings

/api/painting/433
https://comp-3512-assignment-3-jj3p.onrender.com/api/painting/443

/api/painting/sdfds
https://comp-3512-assignment-3-jj3p.onrender.com/api/painting/sdfds

/api/painting/43374534856
https://comp-3512-assignment-3-jj3p.onrender.com/api/painting/43374534856

/api/painting/gallery/7
https://comp-3512-assignment-3-jj3p.onrender.com/api/painting/gallery/7

/api/painting/gallery/43374534856
https://comp-3512-assignment-3-jj3p.onrender.com/api/painting/gallery/43374534856

/api/painting/artist/106
https://comp-3512-assignment-3-jj3p.onrender.com/api/painting/artist/106

/api/painting/artist/43374534856
https://comp-3512-assignment-3-jj3p.onrender.com/api/painting/artist/43374534856

/api/painting/year/1850/1900
https://comp-3512-assignment-3-jj3p.onrender.com/api/painting/year/1850/1900

/api/painting/year/1900/1850
https://comp-3512-assignment-3-jj3p.onrender.com/api/painting/year/1900/1850

/api/painting/year/2200/2400
https://comp-3512-assignment-3-jj3p.onrender.com/api/painting/year/2200/2400

/api/painting/title/self
https://comp-3512-assignment-3-jj3p.onrender.com/api/painting/title/self

/api/painting/title/dfjkghdfkgh
https://comp-3512-assignment-3-jj3p.onrender.com/api/painting/title/dfjkghdfkgh

/api/artists
https://comp-3512-assignment-3-jj3p.onrender.com/api/artists

/api/artists/Netherlands
https://comp-3512-assignment-3-jj3p.onrender.com/api/artists/Netherlands

/api/artists/sdfjjsdf
https://comp-3512-assignment-3-jj3p.onrender.com/api/artists/sdfjjsdf

/api/artists/year/France/1800/1900
https://comp-3512-assignment-3-jj3p.onrender.com/api/artists/year/France/1800/1900

/api/artists/year/dsfdskj/1800/1900
https://comp-3512-assignment-3-jj3p.onrender.com/api/artists/year/dsfdskj/1800/1900

/api/artists/year/France/1900/1700
https://comp-3512-assignment-3-jj3p.onrender.com/api/artists/year/France/1900/1700

/api/galleries
https://comp-3512-assignment-3-jj3p.onrender.com/api/galleries

/api/galleries/france
https://comp-3512-assignment-3-jj3p.onrender.com/api/galleries/france

/api/galleries/kcvhvxchbkcj
https://comp-3512-assignment-3-jj3p.onrender.com/api/galleries/kcvhvxchbkcj


Hassan Jarju
