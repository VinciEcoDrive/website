# VED-Website
VED Website 

Made by [Sunil](https://github.com/SnyDrive25)
Finished by [Nathan](https://github.com/ntacv)

## Server setup

hosting on github VinciEcoDrive
domain on Ionos vinciecodrive.fr
backoffice & database on Airtable "SiteSunil", google account contact
builds and deploys on cloudflare contact@vinciecodrive.fr
and vercel vinciecodrive

## Dev run

```
git clone https://github.com/VinciEcoDrive/VED-Website.git
cd VED-Website
npm install
npm start
```
Create ```.env``` file in the root folder
add ```REACT_APP_API=``` and an personal access token from Airtable developer settings with these options: 
-name: VED-Website
-scopes: read/write
-bases: SiteSunil
-tables: all

todo create `.env.local`... files with: 
require('dotenv').config({ path: `.env.${process.env.NODE_ENV}` })

## TODO

page Projets
page teams

DONE equipe texte _en non pris en compte

json langue trier avec objets

partenaire vivatech

DONE pas de nos partenaire et changer texte 
DONE separe partenaire level
DONE photo equipe bureau
DONE mention margin


article Dassalt
Arcticle Refonte

Check all phone 
logo home link 

DONE 404 equipe to default route
check 404 autre

auto resize image smaller by http request

membre page : url + contact_fullname

navbar diseappear not on new link if not here

DONE equipe part a la fin de partenaire
DONE equipe comm a la fin de fs et pe

Verifier et traduire tous les textes
(dans chaque equipe dans chaque article)

## For later

page Projets
page teams

page projet Nantes avec photos des membres

## Use languages
i18n
en fr json files
json.text
changeLanguage()
var dictionnaire
Homejs settext
init localstorage txt 

