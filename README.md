# VED-Website
VED Website 

Made by Sunil
Finished by Nathan

## Server setup

hosting on github VinciEcoDrive
domain on Ionos vinciecodrive.fr
builds and deploys on cloudflare contact@vinciecodrive.fr
back office & database on Airtable "Site Sunil"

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

equipe texte _en non pris en compte
partenaire vivatech

pas de nos partenaire et changer texte 
separe partenaire level
photo equipe bureau
mention margin


article Dassalt
Arcticle Refonte

Check all phone 
legal phone margin
logo home link 

equipe bureau 

DONE 404 equipe to default route
check 404 autre

auto resize image smaller by http request

url + contact_fullname

navbar diseappear not on new link if not here

DONE equipe part a la fin de partenaire
DONE equipe comm a la fin de fs et pe

Verifier et traduire tous les textes
(dans chaque equipe dans chaque article)


Use languages
i18n
en fr json files
json.text
changeLanguage()
var dictionnaire
Homejs settext
init localstorage txt 

