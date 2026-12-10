// Bordeaux-Châteaux: Appellation und Klassifizierung (Jakobs Wunsch, 10.12.2026).
// Beim Anlegen reicht der Château-Name; die Weinkarte ordnet den Wein unter Frankreich → Bordeaux → Appellation ein
// und schreibt die Klassifizierung dazu, z. B. „Château Pontet-Canet 5ème Cru Classé“.
// Die Klassifizierung gilt nur für den Grand Vin (Wein ohne eigenen Namen). Zweitweine (Alter Ego, Annonce …) bekommen nur die Appellation.
//
// Neue Châteaux einfach unten ergänzen: 'Name | Appellation | Klasse | weitere Schreibweisen, durch Komma getrennt'
// Klassen:
//   1 … 5      Médoc/Graves 1855 (1er Grand Cru Classé, 2ème … 5ème Cru Classé), nur Rotwein
//   M          Mouton Rothschild: 2ème bis Jahrgang 1972, ab 1973 1er Grand Cru Classé
//   S0 S1 S2   Sauternes/Barsac 1855 (1er Cru Supérieur, 1er Cru Classé, 2ème Cru Classé)
//   G Gr Gw    Cru Classé de Graves (rot und weiß / nur rot / nur weiß)
//   E:x/y/z    Saint-Émilion je Klassement: Jahrgänge bis 2011 / 2012–2021 / ab 2022
//              A = 1er Grand Cru Classé A, B = 1er Grand Cru Classé B, G = Grand Cru Classé, - = keine
//   (leer)     keine Klassifizierung (z. B. Pomerol)
(function () {
  const LISTE = `
Lafite Rothschild | Pauillac | 1 | Lafite, Lafite-Rothschild
Latour | Pauillac | 1
Margaux | Margaux | 1
Haut-Brion | Pessac-Léognan | 1
Mouton Rothschild | Pauillac | M | Mouton, Mouton-Rothschild
Rauzan-Ségla | Margaux | 2 | Rausan-Ségla, Rauzan Segla
Rauzan-Gassies | Margaux | 2
Léoville Las Cases | Saint-Julien | 2 | Léoville-Las Cases, Las Cases
Léoville Poyferré | Saint-Julien | 2 | Léoville-Poyferré
Léoville Barton | Saint-Julien | 2 | Léoville-Barton
Durfort-Vivens | Margaux | 2
Gruaud Larose | Saint-Julien | 2 | Gruaud-Larose
Lascombes | Margaux | 2
Brane-Cantenac | Margaux | 2
Pichon Baron | Pauillac | 2 | Pichon-Longueville Baron, Pichon Longueville Baron, Pichon-Longueville
Pichon Longueville Comtesse de Lalande | Pauillac | 2 | Pichon-Longueville Comtesse de Lalande, Pichon Comtesse, Pichon Lalande, Pichon-Lalande, Pichon Comtesse de Lalande
Ducru-Beaucaillou | Saint-Julien | 2
Cos d'Estournel | Saint-Estèphe | 2 | Cos
Montrose | Saint-Estèphe | 2
Kirwan | Margaux | 3
d'Issan | Margaux | 3 | Issan
Lagrange | Saint-Julien | 3
Langoa Barton | Saint-Julien | 3 | Langoa-Barton
Giscours | Margaux | 3
Malescot St. Exupéry | Margaux | 3 | Malescot Saint-Exupéry, Malescot
Cantenac Brown | Margaux | 3 | Cantenac-Brown
Boyd-Cantenac | Margaux | 3
Palmer | Margaux | 3
La Lagune | Haut-Médoc | 3
Desmirail | Margaux | 3
Calon Ségur | Saint-Estèphe | 3 | Calon-Ségur
Ferrière | Margaux | 3
Marquis d'Alesme | Margaux | 3 | Marquis d'Alesme Becker
Saint-Pierre | Saint-Julien | 4
Talbot | Saint-Julien | 4
Branaire-Ducru | Saint-Julien | 4
Duhart-Milon | Pauillac | 4 | Duhart-Milon Rothschild
Pouget | Margaux | 4
La Tour Carnet | Haut-Médoc | 4
Lafon-Rochet | Saint-Estèphe | 4
Beychevelle | Saint-Julien | 4
Prieuré-Lichine | Margaux | 4
Marquis de Terme | Margaux | 4
Pontet-Canet | Pauillac | 5
Batailley | Pauillac | 5
Haut-Batailley | Pauillac | 5
Grand-Puy-Lacoste | Pauillac | 5
Grand-Puy-Ducasse | Pauillac | 5
Lynch-Bages | Pauillac | 5
Lynch-Moussas | Pauillac | 5
Dauzac | Margaux | 5
d'Armailhac | Pauillac | 5 | Armailhac, Mouton Baronne Philippe
du Tertre | Margaux | 5 | Tertre
Haut-Bages Libéral | Pauillac | 5 | Haut-Bages-Libéral
Pédesclaux | Pauillac | 5
Belgrave | Haut-Médoc | 5
Camensac | Haut-Médoc | 5 | de Camensac
Cos Labory | Saint-Estèphe | 5
Clerc Milon | Pauillac | 5 | Clerc-Milon
Croizet-Bages | Pauillac | 5
Cantemerle | Haut-Médoc | 5

d'Yquem | Sauternes | S0 | Yquem
La Tour Blanche | Sauternes | S1
Lafaurie-Peyraguey | Sauternes | S1
Clos Haut-Peyraguey | Sauternes | S1
Rayne Vigneau | Sauternes | S1 | de Rayne Vigneau, de Rayne-Vigneau, Rayne-Vigneau
Suduiraut | Sauternes | S1
Coutet | Barsac | S1
Climens | Barsac | S1
Guiraud | Sauternes | S1
Rieussec | Sauternes | S1
Rabaud-Promis | Sauternes | S1
Sigalas Rabaud | Sauternes | S1 | Sigalas-Rabaud
de Myrat | Barsac | S2 | Myrat
Doisy Daëne | Barsac | S2 | Doisy-Daëne
Doisy-Dubroca | Barsac | S2
Doisy-Védrines | Barsac | S2
d'Arche | Sauternes | S2 | Arche
Filhot | Sauternes | S2
Broustet | Barsac | S2
Nairac | Barsac | S2
Caillou | Barsac | S2
Suau | Barsac | S2
de Malle | Sauternes | S2 | Malle
Romer | Sauternes | S2
Romer du Hayot | Sauternes | S2
Lamothe | Sauternes | S2
Lamothe Guignard | Sauternes | S2 | Lamothe-Guignard
de Fargues | Sauternes |  | Fargues
Gilette | Sauternes |
Raymond-Lafon | Sauternes |

La Mission Haut-Brion | Pessac-Léognan | G | La Mission-Haut-Brion
Bouscaut | Pessac-Léognan | G
Carbonnieux | Pessac-Léognan | G
Domaine de Chevalier | Pessac-Léognan | G | Chevalier
Couhins | Pessac-Léognan | Gw
Couhins-Lurton | Pessac-Léognan | Gw
de Fieuzal | Pessac-Léognan | Gr | Fieuzal
Haut-Bailly | Pessac-Léognan | Gr
Latour-Martillac | Pessac-Léognan | G
Laville Haut-Brion | Pessac-Léognan | Gw
La Tour Haut-Brion | Pessac-Léognan | Gr
Malartic-Lagravière | Pessac-Léognan | G
Olivier | Pessac-Léognan | G
Pape Clément | Pessac-Léognan | Gr | Pape-Clément
Smith Haut Lafitte | Pessac-Léognan | Gr | Smith-Haut-Lafitte
Les Carmes Haut-Brion | Pessac-Léognan |
Larrivet Haut-Brion | Pessac-Léognan |
Haut-Bergey | Pessac-Léognan |
La Louvière | Pessac-Léognan |
Seguin | Pessac-Léognan |
Chantegrive | Graves |

Ausone | Saint-Émilion | E:A/A/-
Cheval Blanc | Saint-Émilion | E:A/A/-
Angélus | Saint-Émilion | E:B/A/- | Angelus
Pavie | Saint-Émilion | E:B/A/A
Figeac | Saint-Émilion | E:B/B/A
Beau-Séjour Bécot | Saint-Émilion | E:B/B/B | Beauséjour Bécot, Beau-Séjour-Bécot
Beauséjour | Saint-Émilion | E:B/B/B | Beauséjour Duffau-Lagarrosse, Beauséjour Héritiers Duffau-Lagarrosse, Beausejour Duffau
Bélair-Monange | Saint-Émilion | E:B/B/B | Belair-Monange, Bélair, Belair, Belair Monange
Magdelaine | Saint-Émilion | E:B/-/-
Canon | Saint-Émilion | E:B/B/B
Canon-la-Gaffelière | Saint-Émilion | E:G/B/B | Canon la Gaffelière
Clos Fourtet | Saint-Émilion | E:B/B/B
La Gaffelière | Saint-Émilion | E:B/B/G
Larcis Ducasse | Saint-Émilion | E:G/B/B | Larcis-Ducasse
La Mondotte | Saint-Émilion | E:-/B/B
Pavie Macquin | Saint-Émilion | E:B/B/B | Pavie-Macquin
Troplong Mondot | Saint-Émilion | E:B/B/B | Troplong-Mondot
Trottevieille | Saint-Émilion | E:B/B/B | Trotte Vieille
Valandraud | Saint-Émilion | E:-/B/B
Badette | Saint-Émilion | E:-/-/G
Balestard la Tonnelle | Saint-Émilion | E:G/G/G
Barde-Haut | Saint-Émilion | E:G/G/G
Bellefont-Belcier | Saint-Émilion | E:G/G/G
Bellevue | Saint-Émilion | E:G/G/G
Berliquet | Saint-Émilion | E:G/G/G
Boutisse | Saint-Émilion | E:-/-/G
Cadet-Bon | Saint-Émilion | E:G/G/G
Cap de Mourlin | Saint-Émilion | E:G/G/G
Chauvin | Saint-Émilion | E:G/G/G
Clos de l'Oratoire | Saint-Émilion | E:G/G/G
Clos de Sarpe | Saint-Émilion | E:G/G/G
Clos des Jacobins | Saint-Émilion | E:G/G/G
Clos Dubreuil | Saint-Émilion | E:-/G/G
Clos La Madeleine | Saint-Émilion | E:G/G/-
Clos Saint-Julien | Saint-Émilion | E:-/-/G
Clos Saint-Martin | Saint-Émilion | E:G/G/G
Corbin | Saint-Émilion | E:G/G/G
Corbin Michotte | Saint-Émilion | E:G/-/G
Côte de Baleau | Saint-Émilion | E:-/G/G
Couvent des Jacobins | Saint-Émilion | E:G/G/G
Croix de Labrie | Saint-Émilion | E:-/-/G
Dassault | Saint-Émilion | E:G/G/G
Destieux | Saint-Émilion | E:G/G/G
Faugères | Saint-Émilion | E:G/G/G
Fleur Cardinale | Saint-Émilion | E:G/G/G
Fombrauge | Saint-Émilion | E:-/G/G
Fonplégade | Saint-Émilion | E:G/G/G
Fonroque | Saint-Émilion | E:G/G/G
Franc Mayne | Saint-Émilion | E:G/G/G
Grand Corbin | Saint-Émilion | E:G/G/G
Grand Corbin-Despagne | Saint-Émilion | E:G/G/G
Grand Mayne | Saint-Émilion | E:G/G/G
Grand Pontet | Saint-Émilion | E:G/G/G
Guadet | Saint-Émilion | E:G/G/G
Haut-Sarpe | Saint-Émilion | E:G/G/G
Jean Faure | Saint-Émilion | E:-/G/G
La Clotte | Saint-Émilion | E:G/G/G
La Commanderie | Saint-Émilion | E:G/G/G
La Couspaude | Saint-Émilion | E:G/G/G
La Dominique | Saint-Émilion | E:G/G/G
La Fleur Morange | Saint-Émilion | E:-/G/G
La Marzelle | Saint-Émilion | E:G/G/G
La Serre | Saint-Émilion | E:G/G/G
La Tour Figeac | Saint-Émilion | E:G/G/G
Laniote | Saint-Émilion | E:G/G/G
Larmande | Saint-Émilion | E:G/G/G
Laroque | Saint-Émilion | E:G/G/G
Laroze | Saint-Émilion | E:G/G/G
Le Chatelet | Saint-Émilion | E:-/G/G
Le Prieuré | Saint-Émilion | E:G/G/G
Les Grandes Murailles | Saint-Émilion | E:G/G/G
Monbousquet | Saint-Émilion | E:G/G/G
Moulin du Cadet | Saint-Émilion | E:G/G/G
Péby Faugères | Saint-Émilion | E:-/G/G
Petit Faurie de Soutard | Saint-Émilion | E:G/G/G
de Pressac | Saint-Émilion | E:G/G/G | Pressac
Quinault l'Enclos | Saint-Émilion | E:-/G/G
Ripeau | Saint-Émilion | E:G/G/G
Rochebelle | Saint-Émilion | E:-/G/G
Saint-Georges Côte Pavie | Saint-Émilion | E:G/G/G | Saint-Georges-Côte-Pavie
Sansonnet | Saint-Émilion | E:-/G/G
Soutard | Saint-Émilion | E:G/G/G
Tour Saint-Christophe | Saint-Émilion | E:-/-/G
Villemaurine | Saint-Émilion | E:G/G/G
Yon-Figeac | Saint-Émilion | E:G/G/G
Tertre Rôtebœuf | Saint-Émilion | | Tertre Roteboeuf
Quintus | Saint-Émilion |
Teyssier | Saint-Émilion |

Petrus | Pomerol | | Pétrus
Le Pin | Pomerol |
Lafleur | Pomerol |
Vieux Château Certan | Pomerol | | VCC
L'Évangile | Pomerol | | Evangile, L'Evangile
La Conseillante | Pomerol |
Trotanoy | Pomerol |
L'Église-Clinet | Pomerol | | L'Eglise-Clinet, Eglise Clinet
Clinet | Pomerol |
Gazin | Pomerol |
Nénin | Pomerol | | Nenin
Certan de May | Pomerol |
Le Gay | Pomerol |
La Fleur-Pétrus | Pomerol | | La Fleur Petrus
Hosanna | Pomerol |
Beauregard | Pomerol |
Petit-Village | Pomerol | | Petit Village
Rouget | Pomerol |
Feytit-Clinet | Pomerol |
La Violette | Pomerol |
Lafleur-Gazin | Pomerol |
Clos l'Église | Pomerol | | Clos l'Eglise
Le Bon Pasteur | Pomerol |
Bourgneuf | Pomerol |
La Pointe | Pomerol |
Latour à Pomerol | Pomerol |
Mazeyres | Pomerol |
Vray Croix de Gay | Pomerol |
La Croix de Gay | Pomerol |
L'Enclos | Pomerol |
Plince | Pomerol |
Taillefer | Pomerol |
Clos du Clocher | Pomerol |
Gombaude-Guillot | Pomerol |
La Grave à Pomerol | Pomerol |
Le Moulin | Pomerol |
Providence | Pomerol |

Phélan Ségur | Saint-Estèphe | | Phélan-Ségur
de Pez | Saint-Estèphe | | Pez
Haut-Marbuzet | Saint-Estèphe |
Meyney | Saint-Estèphe |
Ormes de Pez | Saint-Estèphe | | Les Ormes de Pez
Le Crock | Saint-Estèphe |
Lilian Ladouys | Saint-Estèphe |
Tronquoy | Saint-Estèphe | | Tronquoy-Lalande
Capbern | Saint-Estèphe |
Fonbadet | Pauillac |
Pibran | Pauillac |
Gloria | Saint-Julien |
Lalande-Borie | Saint-Julien |
du Glana | Saint-Julien | | Glana
La Gurgue | Margaux | | La Gurge
Siran | Margaux |
Labégorce | Margaux |
d'Angludet | Margaux | | Angludet
Monbrison | Margaux |
Paveil de Luze | Margaux |
Clarke | Listrac-Médoc |
Fourcas Hosten | Listrac-Médoc |
Fourcas Dupré | Listrac-Médoc |
Chasse-Spleen | Moulis-en-Médoc |
Poujeaux | Moulis-en-Médoc |
Maucaillou | Moulis-en-Médoc |
Sociando-Mallet | Haut-Médoc |
Cissac | Haut-Médoc |
Citran | Haut-Médoc |
Lanessan | Haut-Médoc |
Larose-Trintaudon | Haut-Médoc |
Potensac | Médoc |
Les Ormes Sorbet | Médoc |
La Fleur de Boüard | Lalande-de-Pomerol | | La Fleur de Bouard
Siaurac | Lalande-de-Pomerol |
La Dauphine | Fronsac |
Fontenil | Fronsac |
La Vieille Cure | Fronsac |
Villars | Fronsac |
Dalem | Fronsac |
d'Aiguilhe | Castillon Côtes de Bordeaux | | Aiguilhe
Clos Puy Arnaud | Castillon Côtes de Bordeaux |
Roc de Cambes | Côtes de Bourg |

Beau-Site | Saint-Estèphe |
Le Boscq | Saint-Estèphe |
Haut-Beauséjour | Saint-Estèphe |
La Haye | Saint-Estèphe |
Laffitte Carcasset | Saint-Estèphe |
Marbuzet | Saint-Estèphe |
Petit Bocq | Saint-Estèphe |
Tour de Pez | Saint-Estèphe |
Tour des Termes | Saint-Estèphe |
Clauzet | Saint-Estèphe |
Sérilhan | Saint-Estèphe |
Domeyne | Saint-Estèphe |
Chambert-Marbuzet | Saint-Estèphe |
Andron Blanquet | Saint-Estèphe |
Pomys | Saint-Estèphe |
La Fleur Peyrabon | Pauillac |
Plantey | Pauillac |
Haut-Bages Monpelou | Pauillac |
La Bécasse | Pauillac |
Colombier-Monpelou | Pauillac |
Moulin de la Rose | Saint-Julien |
Teynac | Saint-Julien |
Hortevie | Saint-Julien |
Terrey-Gros-Cailloux | Saint-Julien |
La Bridane | Saint-Julien |
Marojallia | Margaux |
Deyrem Valentin | Margaux |
La Tour de Mons | Margaux |
Haut-Breton-Larigaudière | Margaux |
Martinens | Margaux |
d'Arsac | Margaux |
Mongravey | Margaux |
Bel Air Marquis d'Aligre | Margaux |
La Galiane | Margaux |
Fonréaud | Listrac-Médoc |
Lestage | Listrac-Médoc |
Mayne Lalande | Listrac-Médoc |
Saransot-Dupré | Listrac-Médoc |
Ducluzeau | Listrac-Médoc |
Cap Léon Veyrin | Listrac-Médoc |
Fourcas Borie | Listrac-Médoc |
Reverdi | Listrac-Médoc |
Branas Grand Poujeaux | Moulis-en-Médoc |
Mauvesin Barton | Moulis-en-Médoc |
Anthonic | Moulis-en-Médoc |
Dutruch Grand Poujeaux | Moulis-en-Médoc |
Biston-Brillette | Moulis-en-Médoc |
Brillette | Moulis-en-Médoc |
Gressier Grand Poujeaux | Moulis-en-Médoc |
Belle-Vue | Haut-Médoc |
Beaumont | Haut-Médoc |
Coufran | Haut-Médoc |
Verdignan | Haut-Médoc |
Charmail | Haut-Médoc |
Malescasse | Haut-Médoc |
d'Agassac | Haut-Médoc |
Arnauld | Haut-Médoc |
Cambon la Pelouse | Haut-Médoc |
Caronne Sainte-Gemme | Haut-Médoc |
Peyrabon | Haut-Médoc |
Ramage la Batisse | Haut-Médoc |
Sénéjac | Haut-Médoc |
du Taillan | Haut-Médoc |
Lamothe-Bergeron | Haut-Médoc |
Clément-Pichon | Haut-Médoc |
Hourtin-Ducasse | Haut-Médoc |
Barreyres | Haut-Médoc |
de Lamarque | Haut-Médoc |
Paloumey | Haut-Médoc |
Liversan | Haut-Médoc |
Larrivaux | Haut-Médoc |
d'Aurilhac | Haut-Médoc |
Bernadotte | Haut-Médoc |
Bel Orme Tronquoy de Lalande | Haut-Médoc |
Lestage Simon | Haut-Médoc |
Reysson | Haut-Médoc |
Tour du Haut-Moulin | Haut-Médoc |
Fontesteau | Haut-Médoc |
Puy Castéra | Haut-Médoc |
Gironville | Haut-Médoc |
Lachesnaye | Haut-Médoc |
Maucamps | Haut-Médoc |
Lieujean | Haut-Médoc |
La Tour de By | Médoc |
Tour Haut-Caussan | Médoc |
Patache d'Aux | Médoc |
Rollan de By | Médoc |
Greysac | Médoc |
Loudenne | Médoc |
Preuillac | Médoc |
Lousteauneuf | Médoc |
Vieux Robin | Médoc |
Haut-Condissas | Médoc |
La Cardonne | Médoc |
Castéra | Médoc |
d'Escurac | Médoc |
Les Grands Chênes | Médoc |
Tour Seran | Médoc |
Fleur La Mothe | Médoc |
Ramafort | Médoc |
Bournac | Médoc |
Laujac | Médoc |
La Clare | Médoc |
Picque Caillou | Pessac-Léognan |
Haut-Lagrange | Pessac-Léognan |
de Rochemorin | Pessac-Léognan |
de Cruzeau | Pessac-Léognan |
Brown | Pessac-Léognan |
de France | Pessac-Léognan |
Lafont Menaut | Pessac-Léognan |
Domaine de la Solitude | Pessac-Léognan |
Lespault-Martillac | Pessac-Léognan |
Haut-Nouchet | Pessac-Léognan |
La Garde | Pessac-Léognan |
Ferran | Pessac-Léognan |
Le Sartre | Pessac-Léognan |
Domaine de Grandmaison | Pessac-Léognan |
Clos Marsalette | Pessac-Léognan |
Rahoul | Graves |
Clos Floridène | Graves |
Ferrande | Graves |
Magneau | Graves |
Crabitey | Graves |
d'Archambeau | Graves |
du Seuil | Graves |
Vieux Château Gaubert | Graves |
Clos Bourgelat | Graves |
Saint-Robert | Graves |
d'Ardennes | Graves |
Villa Bel-Air | Graves |
de Rolland | Sauternes |
Bastor-Lamontagne | Sauternes |
Haut-Bergeron | Sauternes |
Les Justices | Sauternes |
d'Armajan des Ormes | Sauternes |
Partarrieu | Sauternes |
Clos Dady | Sauternes |
Liot | Barsac |
Cantegril | Barsac |
Closiot | Barsac |
Le Dôme | Saint-Émilion |
Rol Valentin | Saint-Émilion |
Bellevue Mondotte | Saint-Émilion |
Lassègue | Saint-Émilion |
Simard | Saint-Émilion |
La Gomerie | Saint-Émilion |
Clos Badon | Saint-Émilion |
Gracia | Saint-Émilion |
de Ferrand | Saint-Émilion |
Daugay | Saint-Émilion |
Pindefleurs | Saint-Émilion |
La Tour du Pin Figeac | Saint-Émilion |
Pipeau | Saint-Émilion |
Petit Gravet Aîné | Saint-Émilion |
Montlabert | Saint-Émilion |
Laplagnotte-Bellevue | Saint-Émilion |
Puy-Blanquet | Saint-Émilion |
Haut-Brisson | Saint-Émilion |
Faurie de Souchard | Saint-Émilion |
Rocheyron | Saint-Émilion |
Peyreau | Saint-Émilion |
Mangot | Saint-Émilion |
La Croizille | Saint-Émilion |
Le Carré | Saint-Émilion |
Moulin Saint-Georges | Saint-Émilion |
Clos de la Cure | Saint-Émilion |
La Confession | Saint-Émilion |
Tour Baladoz | Saint-Émilion |
Bellisle Mondotte | Saint-Émilion |
Cheval Noir | Saint-Émilion |
Clos René | Pomerol |
La Cabanne | Pomerol |
Montviel | Pomerol |
La Croix | Pomerol |
La Croix Saint-Georges | Pomerol |
La Fleur de Gay | Pomerol |
Vieux Maillet | Pomerol |
Guillot-Clauzel | Pomerol |
Clos de la Vieille Église | Pomerol |
de Sales | Pomerol |
La Clémence | Pomerol |
Bonalgue | Pomerol |
Moulinet | Pomerol |
La Rose Figeac | Pomerol |
Le Caillou | Pomerol |
de Chambrun | Lalande-de-Pomerol |
Tournefeuille | Lalande-de-Pomerol |
La Sergue | Lalande-de-Pomerol |
Les Cruzelles | Lalande-de-Pomerol |
Garraud | Lalande-de-Pomerol |
Grand Ormeau | Lalande-de-Pomerol |
Haut-Chaigneau | Lalande-de-Pomerol |
Laborderie-Mondésir | Lalande-de-Pomerol |
Perron | Lalande-de-Pomerol |
de Viaud | Lalande-de-Pomerol |
Bertineau Saint-Vincent | Lalande-de-Pomerol |
de la Rivière | Fronsac |
Moulin Haut-Laroque | Fronsac |
Les Trois Croix | Fronsac |
Haut-Carles | Fronsac |
La Rousselle | Fronsac |
Mayne-Vieil | Fronsac |
Gaby | Canon-Fronsac |
Moulin Pey-Labrie | Canon-Fronsac |
Barrabaque | Canon-Fronsac |
Cassagne Haut-Canon | Canon-Fronsac |
Grand Renouil | Canon-Fronsac |
Faizeau | Montagne-Saint-Émilion |
Roudier | Montagne-Saint-Émilion |
Montaiguillon | Montagne-Saint-Émilion |
Croix Beauséjour | Montagne-Saint-Émilion |
Vieux Château Saint-André | Montagne-Saint-Émilion |
La Couronne | Montagne-Saint-Émilion |
Maison Blanche | Montagne-Saint-Émilion |
Lyonnat | Lussac-Saint-Émilion |
de Barbe Blanche | Lussac-Saint-Émilion |
La Rose Perrière | Lussac-Saint-Émilion |
Croix de Rambeau | Lussac-Saint-Émilion |
Fongaban | Puisseguin-Saint-Émilion |
Guibot la Fourvieille | Puisseguin-Saint-Émilion |
Branda | Puisseguin-Saint-Émilion |
des Laurets | Puisseguin-Saint-Émilion |
Saint-Georges | Saint-Georges-Saint-Émilion |
Domaine de l'A | Castillon Côtes de Bordeaux |
Clos Louie | Castillon Côtes de Bordeaux |
Cap de Faugères | Castillon Côtes de Bordeaux |
Joanin Bécot | Castillon Côtes de Bordeaux |
de Pitray | Castillon Côtes de Bordeaux |
Poupille | Castillon Côtes de Bordeaux |
Côte Montpezat | Castillon Côtes de Bordeaux |
Clos Lunelles | Castillon Côtes de Bordeaux |
Ampélia | Castillon Côtes de Bordeaux |
Puygueraud | Francs Côtes de Bordeaux |
Marsau | Francs Côtes de Bordeaux |
Charmes-Godard | Francs Côtes de Bordeaux |
de Francs | Francs Côtes de Bordeaux |
Falfas | Côtes de Bourg |
Fougas | Côtes de Bourg |
Brulesécaille | Côtes de Bourg |
Bujan | Côtes de Bourg |
Guerry | Côtes de Bourg |
Martinat | Côtes de Bourg |
Haut-Macô | Côtes de Bourg |
Rousset | Côtes de Bourg |
Mercier | Côtes de Bourg |
Bel-Air La Royère | Blaye Côtes de Bordeaux |
Gigault | Blaye Côtes de Bordeaux |
Les Jonqueyres | Blaye Côtes de Bordeaux |
Haut-Bertinerie | Blaye Côtes de Bordeaux |
Monconseil Gazin | Blaye Côtes de Bordeaux |
Segonzac | Blaye Côtes de Bordeaux |
Roland La Garde | Blaye Côtes de Bordeaux |
des Tourtes | Blaye Côtes de Bordeaux |
Mondésir-Gazin | Blaye Côtes de Bordeaux |
Reynon | Cadillac Côtes de Bordeaux |
Carignan | Cadillac Côtes de Bordeaux |
Lezongars | Cadillac Côtes de Bordeaux |
Mont-Pérat | Cadillac Côtes de Bordeaux |
Plaisance | Cadillac Côtes de Bordeaux |
Biac | Cadillac Côtes de Bordeaux |
Lamothe de Haux | Cadillac Côtes de Bordeaux |
Thieuley | Entre-Deux-Mers |
Bonnet | Entre-Deux-Mers |
Turcaud | Entre-Deux-Mers |
Marjosse | Entre-Deux-Mers |
Sainte-Marie | Entre-Deux-Mers |
Tour de Mirambeau | Entre-Deux-Mers |
Bauduc | Entre-Deux-Mers |
Fontenille | Entre-Deux-Mers |
Roquefort | Entre-Deux-Mers |
Reignac | Bordeaux Supérieur |
Penin | Bordeaux Supérieur |
Parenchère | Bordeaux Supérieur |
Recougne | Bordeaux Supérieur |
Lestrille | Bordeaux Supérieur |
Le Pin Beausoleil | Bordeaux Supérieur |
Grand Village | Bordeaux Supérieur |
Pey La Tour | Bordeaux Supérieur |
Tire Pé | Bordeaux Supérieur |
Mylord | Bordeaux Supérieur |
`;
  // Reihenfolge der Appellationen auf der Karte: linkes Ufer von Nord nach Süd, Graves, Süßweine, rechtes Ufer, Rest
  const REIHENFOLGE = ['Saint-Estèphe', 'Pauillac', 'Saint-Julien', 'Listrac-Médoc', 'Moulis-en-Médoc', 'Margaux', 'Haut-Médoc', 'Médoc',
    'Pessac-Léognan', 'Graves', 'Sauternes', 'Barsac', 'Saint-Émilion', 'Montagne-Saint-Émilion', 'Lussac-Saint-Émilion', 'Puisseguin-Saint-Émilion',
    'Saint-Georges-Saint-Émilion', 'Pomerol', 'Lalande-de-Pomerol', 'Fronsac', 'Canon-Fronsac', 'Castillon Côtes de Bordeaux',
    'Francs Côtes de Bordeaux', 'Côtes de Bourg', 'Blaye Côtes de Bordeaux', 'Cadillac Côtes de Bordeaux', 'Entre-Deux-Mers',
    'Sainte-Foy Côtes de Bordeaux', 'Cérons', 'Loupiac', 'Sainte-Croix-du-Mont', 'Bordeaux Supérieur', 'Bordeaux'];
  const n = t => String(t ?? '').toLowerCase().replace(/œ/g, 'oe').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  // Schlüssel ohne „Château“ und Artikel-Apostroph-Varianten: „Ch. Pontet Canet“ = „Château Pontet-Canet“
  const schluessel = t => n(t).replace(/^(chateau|chateaux|ch|chât)\s+/, '').replace(/\b(st)\b/g, 'saint').replace(/\s+/g, ' ').trim();
  // Diese heißen auf dem Etikett ohne „Château“
  const OHNE_CHATEAU = new Set(['Petrus', 'Le Pin', 'Tertre Rôtebœuf', 'Le Dôme', 'Ampélia']);
  const EINTRAEGE = [], INDEX = new Map();
  for (const z of LISTE.split('\n')) {
    if (!z.trim()) continue;
    const [name, app, klasse = '', alias = ''] = z.split('|').map(x => x.trim());
    const anzeige = /^(domaine|clos|vieux) /i.test(name) || OHNE_CHATEAU.has(name) ? name : 'Château ' + name;
    const e = { name, anzeige, app, klasse, woerter: new Set() };
    EINTRAEGE.push(e);
    for (const k of [name, anzeige, ...alias.split(',').filter(x => x.trim())]) { const s = schluessel(k); if (!s) continue; s.split(' ').forEach(x => e.woerter.add(x)); if (!INDEX.has(s)) INDEX.set(s, e); }
  }
  const APPS = REIHENFOLGE.map(a => ({ a, k: n(a) }));
  // Appellation aus einem frei eingegebenen Gebiet („St. Julien“ → „Saint-Julien“)
  const appVon = g => { const k = n(g).replace(/\bst\b/g, 'saint'); return APPS.find(x => x.k === k)?.a || null; };
  const ORDNUNG = ['1er', '2ème', '3ème', '4ème', '5ème'];
  // Klassifizierung als Text für einen Jahrgang und eine Weinart
  function klassText(k, jahr, art) {
    if (!k) return '';
    const rot = art === 'Rot', suess = art === 'Süß';
    if (/^[1-5M]$/.test(k)) {
      if (!rot) return '';
      const s = k === 'M' ? (jahr && jahr < 1973 ? 2 : 1) : Number(k);
      return s === 1 ? '1er Grand Cru Classé' : `${ORDNUNG[s - 1]} Cru Classé`;
    }
    if (k[0] === 'S') return rot ? '' : k === 'S0' ? '1er Cru Supérieur' : k === 'S1' ? '1er Cru Classé' : '2ème Cru Classé';
    if (k[0] === 'G') return suess || (k === 'Gr' && !rot) || (k === 'Gw' && art !== 'Weiß') ? '' : 'Cru Classé de Graves';
    if (k.startsWith('E:')) {
      if (!rot) return '';
      const [a, b, c] = k.slice(2).split('/');
      const x = !jahr ? c : jahr <= 2011 ? a : jahr <= 2021 ? b : c;
      return x === 'A' ? '1er Grand Cru Classé A' : x === 'B' ? '1er Grand Cru Classé B' : x === 'G' ? 'Grand Cru Classé' : '';
    }
    return '';
  }
  // Rang für die Sortierung innerhalb einer Appellation (klein = weiter oben)
  function klassRang(t) {
    if (!t) return 9;
    if (/supérieur/i.test(t)) return 0;
    if (/^1er Grand Cru Classé A/.test(t)) return 1;
    if (/^1er/.test(t)) return 1.5;
    const m = t.match(/^(\d)ème/); if (m) return Number(m[1]);
    if (/^Grand Cru Classé|^Cru Classé de Graves/.test(t)) return 6;
    return 9;
  }
  // Wörter, die im Weinnamen eines Grand Vin stehen dürfen (Appellation, Klassifizierung, „Grand Vin“)
  const NEUTRAL = new Set(['grand', 'grands', 'vin', 'cru', 'crus', 'classe', 'classes', 'premier', 'premiers', '1er', '1', 'er', '2', '2e', '2eme', '2nd', 'deuxieme',
    '3', '3e', '3eme', 'troisieme', '4', '4e', '4eme', 'quatrieme', '5', '5e', '5eme', 'cinquieme', 'superieur', 'a', 'b', 'en', '1855', 'de', 'du', 'des',
    'graves', 'saint', 'st', 'emilion', 'pomerol', 'pauillac', 'margaux', 'julien', 'estephe', 'pessac', 'leognan', 'sauternes', 'barsac', 'haut', 'medoc',
    'listrac', 'moulis', 'bordeaux', 'aoc', 'aop', 'appellation', 'controlee', 'origine', 'protegee', 'rouge', 'red', 'chateau']);
  function suche(t) {
    const s = schluessel(t);
    if (!s) return null;
    if (INDEX.has(s)) return INDEX.get(s);
    // „Château Pontet-Canet Pauillac“: hinten angehängte Appellation weglassen
    for (const { k } of APPS) if (s.endsWith(' ' + k) && INDEX.has(s.slice(0, -k.length - 1))) return INDEX.get(s.slice(0, -k.length - 1));
    return null;
  }
  const istBordeauxGebiet = g => { const k = n(g); return !!k && (k === 'bordeaux' || !!appVon(g)); };
  // Ergebnis für einen Wein: { name, app, klass, rang, zweitwein } oder null
  function info(w) {
    if (!w || (w.land && n(w.land) !== 'frankreich')) return null;
    if (w.gebiet && !istBordeauxGebiet(w.gebiet)) return null;
    let e = suche(w.winzer), ausName = false;
    if (!e && (!w.winzer || /^(chateau|ch)\b/.test(n(w.name)))) { e = suche(w.name); ausName = !!e; }
    if (!e) return null;
    // Grand Vin: Weinname leer oder nur Château-Name, Appellation, Klassifizierung
    const rest = ausName ? [] : n(w.name).split(' ').filter(x => x && !NEUTRAL.has(x) && !e.woerter.has(x === 'st' ? 'saint' : x));
    const zweitwein = rest.length > 0;
    const klass = zweitwein ? '' : klassText(e.klasse, Number(w.jahrgang) || null, w.art);
    return { name: e.anzeige, app: e.app, klass, rang: klassRang(klass), zweitwein, ausName };
  }
  // Weinname für die Karte ohne Château-Name und ohne Appellation (die steht als Überschrift darüber)
  function nameOhneHerkunft(text, i) {
    let woerter = String(text || '').split(/\s+/).filter(Boolean);
    const weg = [schluessel(i.name), ...APPS.map(x => x.k)].filter(Boolean).sort((a, b) => b.length - a.length);
    for (const k of weg) {
      const anz = k.split(' ').length;
      for (let s = 0; s + anz <= woerter.length; s++) {
        const stueck = schluessel(woerter.slice(s, s + anz).join(' '));
        if (stueck === k) { woerter.splice(s, anz); s--; }
      }
    }
    return woerter.join(' ').replace(/^(château|chateau|ch\.?)\s*$/i, '').replace(/^[\s,–-]+|[\s,–-]+$/g, '').trim();
  }
  const rangApp = a => { const i = REIHENFOLGE.indexOf(a); return i < 0 ? REIHENFOLGE.length - 1 : i; };
  // Für das Formular: Château-Vorschläge zum Tippen
  const vorschlaege = () => EINTRAEGE.map(e => ({ text: e.anzeige, app: e.app, klass: klassText(e.klasse, null, e.klasse[0] === 'S' ? 'Süß' : e.klasse === 'Gw' ? 'Weiß' : 'Rot'), art: e.klasse[0] === 'S' || ['Sauternes', 'Barsac'].includes(e.app) ? 'Süß' : e.klasse === 'Gw' ? 'Weiß' : 'Rot' }));
  window.BORDEAUX = { info, appVon, istBordeauxGebiet, rangApp, nameOhneHerkunft, vorschlaege, suche, anzahl: EINTRAEGE.length };
})();
