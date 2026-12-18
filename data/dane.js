const strefyGeoJSON = {
    "type": "FeatureCollection",
    "features": [
        {
            "type": "Feature",
            "properties": {
                "kod": "DRA-P EPWA-CENTRUM",
                "nazwa": "Strefa zakazana – obiekty rządowe i chronione",
                "typ": "zakazana",
                "max_wysokosc": "0 m AGL",
                "zgoda": "Wymagane zezwolenie SOP",
                "opis": "Całkowity zakaz lotów BSP nad obiektami kluczowymi dla bezpieczeństwa państwa."
            },
            "geometry": {
                "type": "Polygon",
                "coordinates": [[
                    [21.006, 52.238],
                    [21.022, 52.244],
                    [21.037, 52.237],
                    [21.041, 52.222],
                    [21.033, 52.210],
                    [21.015, 52.212],
                    [21.004, 52.224],
                    [21.006, 52.238]
                ]]
            }
        },
        {
            "type": "Feature",
            "properties": {
                "kod": "DRA-R CTR EPWA",
                "nazwa": "Strefa kontrolowana lotniska Chopina",
                "typ": "ograniczona",
                "max_wysokosc": "30 m AGL (po akceptacji misji)",
                "zgoda": "PAŻP / PansaUTM",
                "opis": "Obszar bezpośredniego podejścia do pasów startowych. Wymagane zgłoszenie lotu i utrzymanie łączności."
            },
            "geometry": {
                "type": "Polygon",
                "coordinates": [[
                    [20.925, 52.182],
                    [20.962, 52.192],
                    [20.996, 52.184],
                    [21.006, 52.164],
                    [20.998, 52.141],
                    [20.960, 52.135],
                    [20.928, 52.150],
                    [20.925, 52.182]
                ]]
            }
        },
        {
            "type": "Feature",
            "properties": {
                "kod": "DRA-R ATZ EPBC",
                "nazwa": "Strefa ruchu lotniskowego Warszawa-Babice",
                "typ": "ograniczona",
                "max_wysokosc": "50 m AGL",
                "zgoda": "Zarządzający lotniskiem EPBC",
                "opis": "Intensywny ruch lotnictwa ogólnego i śmigłowców LPR. Konieczna koordynacja przed startem."
            },
            "geometry": {
                "type": "Polygon",
                "coordinates": [[
                    [20.878, 52.278],
                    [20.916, 52.286],
                    [20.946, 52.275],
                    [20.942, 52.254],
                    [20.905, 52.248],
                    [20.875, 52.260],
                    [20.878, 52.278]
                ]]
            }
        },
        {
            "type": "Feature",
            "properties": {
                "kod": "DRA-I KABATY",
                "nazwa": "Rezerwat przyrody Las Kabacki",
                "typ": "informacyjna",
                "max_wysokosc": "120 m AGL (zalecane min. 60 m)",
                "zgoda": "Zalecana ostrożność / RDOŚ",
                "opis": "Obszar chroniony przyrodniczo. Unikać niskich przelotów płoszących zwierzynę i ptactwo."
            },
            "geometry": {
                "type": "Polygon",
                "coordinates": [[
                    [21.032, 52.130],
                    [21.058, 52.134],
                    [21.081, 52.126],
                    [21.084, 52.111],
                    [21.064, 52.103],
                    [21.034, 52.109],
                    [21.026, 52.121],
                    [21.032, 52.130]
                ]]
            }
        },
        {
            "type": "Feature",
            "properties": {
                "kod": "DRA-I WISŁA-ZAWADY",
                "nazwa": "Rezerwat Wyspy Zawadowskie",
                "typ": "informacyjna",
                "max_wysokosc": "120 m AGL",
                "zgoda": "Ochrona siedlisk ptaków (Natura 2000)",
                "opis": "Obszar lęgowy ptaków wodnych. W okresie lęgowym (IV–VII) zaleca się rezygnację z lotów nad korytem."
            },
            "geometry": {
                "type": "Polygon",
                "coordinates": [[
                    [21.118, 52.172],
                    [21.138, 52.170],
                    [21.150, 52.148],
                    [21.132, 52.144],
                    [21.116, 52.158],
                    [21.118, 52.172]
                ]]
            }
        },
        {
            "type": "Feature",
            "properties": {
                "kod": "DRA-O SIEKIERKI",
                "nazwa": "Strefa rekomendowana – Błonia Siekierkowskie",
                "typ": "otwarta",
                "max_wysokosc": "100 m AGL (kategoria otwarta)",
                "zgoda": "Standardowy check-in",
                "opis": "Rozległy teren niezabudowany, idealny do lotów treningowych, kalibracji i testów fotogrametrycznych VLOS."
            },
            "geometry": {
                "type": "Polygon",
                "coordinates": [[
                    [21.061, 52.211],
                    [21.088, 52.214],
                    [21.097, 52.198],
                    [21.084, 52.187],
                    [21.060, 52.192],
                    [21.057, 52.203],
                    [21.061, 52.211]
                ]]
            }
        }
    ]
};

const trasyGeoJSON = {
    "type": "FeatureCollection",
    "features": [
        {
            "type": "Feature",
            "properties": {
                "nazwa": "Trasa 1 – Nalot fotogrametryczny Siekierki",
                "cel": "Ortofotomapa testowa (GSD 2 cm)",
                "wysokosc": "65 m AGL",
                "dlugosc": "1,42 km",
                "czas": "ok. 6 min (prędkość 5 m/s)"
            },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [21.078, 52.201],
                    [21.069, 52.204],
                    [21.073, 52.208],
                    [21.084, 52.206],
                    [21.086, 52.199],
                    [21.078, 52.201]
                ]
            }
        },
        {
            "type": "Feature",
            "properties": {
                "nazwa": "Trasa 2 – Inspekcja wału wiślanego",
                "cel": "Monitoring linii brzegowej (VLOS)",
                "wysokosc": "45 m AGL",
                "dlugosc": "0,95 km",
                "czas": "ok. 4 min (prędkość 4 m/s)"
            },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [21.116, 52.170],
                    [21.112, 52.176],
                    [21.106, 52.181]
                ]
            }
        },
        {
            "type": "Feature",
            "properties": {
                "nazwa": "Trasa 3 – Dokumentacja Kopca Powstania",
                "cel": "Model 3D i inspekcja skarp",
                "wysokosc": "40 m AGL",
                "dlugosc": "0,68 km",
                "czas": "ok. 3 min"
            },
            "geometry": {
                "type": "LineString",
                "coordinates": [
                    [21.045, 52.201],
                    [21.049, 52.203],
                    [21.052, 52.200],
                    [21.047, 52.198],
                    [21.045, 52.201]
                ]
            }
        }
    ]
};

const punktyStartoweGeoJSON = {
    "type": "FeatureCollection",
    "features": [
        {
            "type": "Feature",
            "properties": {
                "id": "p1",
                "nazwa": "Błonia Siekierkowskie – Punkt A",
                "nawierzchnia": "Trawa / utwardzona ścieżka",
                "vlos": "Bardzo dobra (do 800 m)",
                "wiatr": "Umiarkowany, otwarta przestrzeń",
                "uwagi": "Brak przeszkód terenowych w promieniu 150 m."
            },
            "geometry": {
                "type": "Point",
                "coordinates": [21.078, 52.201]
            }
        },
        {
            "type": "Feature",
            "properties": {
                "id": "p2",
                "nazwa": "Wał Zawadowski – Punkt B",
                "nawierzchnia": "Trawa / wymagana mata startowa",
                "vlos": "Dobra wzdłuż koryta Wisły (do 600 m)",
                "wiatr": "Podwyższony nad lustrem wody",
                "uwagi": "Sąsiedztwo rezerwatu Wyspy Zawadowskie."
            },
            "geometry": {
                "type": "Point",
                "coordinates": [21.116, 52.170]
            }
        },
        {
            "type": "Feature",
            "properties": {
                "id": "p3",
                "nazwa": "Kopiec Powstania Warszawskiego – Punkt C",
                "nawierzchnia": "Kostka brukowa",
                "vlos": "Ograniczona przez korony drzew (350 m)",
                "wiatr": "Zawirowania na szczycie wzniesienia",
                "uwagi": "Wysoki ruch pieszych w weekendy – zachować dystans."
            },
            "geometry": {
                "type": "Point",
                "coordinates": [21.045, 52.201]
            }
        },
        {
            "type": "Feature",
            "properties": {
                "id": "p4",
                "nazwa": "Pole Mokotowskie – Punkt D",
                "nawierzchnia": "Polana trawiasta",
                "vlos": "Umiarkowana (do 400 m)",
                "wiatr": "Osłonięty przez zadrzewienia",
                "uwagi": "Bliskość strefy DRA-P i CTR EPWA – bezwzględna kontrola wysokości."
            },
            "geometry": {
                "type": "Point",
                "coordinates": [20.996, 52.212]
            }
        },
        {
            "type": "Feature",
            "properties": {
                "id": "p5",
                "nazwa": "Łąki Powsin – Punkt E",
                "nawierzchnia": "Łąka / droga gruntowa",
                "vlos": "Bardzo dobra (do 700 m)",
                "wiatr": "Słaby do umiarkowanego",
                "uwagi": "Dobry punkt do lotów na skraju Lasu Kabackiego."
            },
            "geometry": {
                "type": "Point",
                "coordinates": [21.092, 52.126]
            }
        }
    ]
};