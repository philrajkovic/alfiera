import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  de: {
    translation: {
      "welcome": "Willkommen",
      "enter_password": "Bitte Zugangscode eingeben",
      "nav": {
        "rooms": "Suiten",         // Kürzer als "Zimmer & Suiten" für den Poster-Look
        "dining": "Kulinarik",
        "spa": "Wellness",
        "experiences": "Erlebnisse",
        "book": "Buchen"
      },
      "hero": {
        "location": "Brixen • Südtirol",
        // Wir nutzen kurze, harte Wörter für den Editorial Look
        "title_part1": "DER NEUE",
        "title_part2": "ITALIENISCHE",
        "title_part3": "STIL",
        "subtitle": "Ein Haus für Ästheten. Wo alpine Stille auf südliche Grandezza trifft.",
        "cta": "Experience",
        "watch": "Film"
      },
      "philosophy": {
        "label": "Die Philosophie",
        "headline": "Kein Hotel.\nEin Zustand.",
        "text_1": "Wir glauben nicht an Standards. Wir glauben an Charakter. Das Alfiera ist der Ort, an dem die raue Kraft der Dolomiten auf die sanfte Eleganz italienischen Designs trifft.",
        "text_2": "Jedes Detail wurde kuratiert, um nicht nur gesehen, sondern gefühlt zu werden. Von der Haptik des Leinens bis zum Duft des Zirbenholzes.",
        "quote": "Luxus ist die Abwesenheit von Alltäglichem."
      },
      "rooms_section": {
        "title": "Unsere Rückzugsorte",
        "subtitle": "Räume, die atmen.",
        "scroll": "Entdecken",
        "items": {
          "0": {
            "name": "Alpine Suite",
            "desc": "Lichtdurchflutet. Zirbenholz. Blick auf die Plose.",
            "size": "45m²"
          },
          "1": {
            "name": "Giardino Retreat",
            "desc": "Privater Garten. Freistehende Badewanne. Stille.",
            "size": "60m²"
          },
          "2": {
            "name": "The Alfiera Penthouse",
            "desc": "Das Dach von Brixen. Kamin. 360° Panorama.",
            "size": "120m²"
          }
        }
      },
      "culinary": {
        "label": "Gaumen",
        "title": "Alchemie der\nAlpen.", // Zeilenumbruch für Dramatik
        "items": {
          "0": {
            "headline": "Morgenstund",
            "desc": "Kein Buffet. Eine Etagere am Tisch. Handgeschöpfte Butter, warmes Brot, der Duft von geröstetem Kaffee. Der Tag beginnt leise."
          },
          "1": {
            "headline": "Fine Dining",
            "desc": "Radikal lokal. Was wir nicht in Südtirol finden, kommt nicht auf den Teller. Eine Hommage an die Wurzeln, neu interpretiert."
          },
          "2": {
            "headline": "Cantina",
            "desc": "400 Etiketten. Ein Gewölbe aus dem 16. Jahrhundert. Hier lagern Geschichten in Flaschen, die nur darauf warten, erzählt zu werden."
          }
        }
      },
      "spa_teaser": {
        "quote": "Stille ist der\nwahrste Luxus.",
        "sub": "Tauchen Sie ab in eine Welt aus Wasser, Dampf und Stein.",
        "discover_btn": "Wellness Entdecken",
        "voucher_btn": "Gutschein Schenken" // NEU
      },
      "footer": {
        "location": "Südtirol, Italien",
        "address": "Via dei Portici 12\n39042 Brixen (BZ)",
        "book_btn": "Aufenthalt Buchen",
        "rights": "© 2026 Alfiera. Alle Rechte vorbehalten.",
        "impressum": "Impressum",
        "privacy": "Datenschutz"
      },
      "rooms_page": {
        "title": "Rückzugsorte",
        "subtitle": "Räume, die atmen. Design, das beruhigt.",
        "book_btn": "Verfügbarkeit prüfen",
        "details_btn": "Details ansehen",
        "amenities": {
            "wifi": "High-Speed WiFi",
            "bath": "Freistehende Wanne",
            "view": "Alpenblick",
            "king": "King Size Bett",
            "balcony": "Privater Balkon",
            "sun": "Sonnenterrasse"
        },
        "items": {
            "0": {
                "name": "Alpine Suite",
                "desc": "Unser Flaggschiff. 55m² pure Freiheit mit Panoramablick auf die Dolomiten. Lokales Zirbenholz trifft auf Sichtbeton.",
                "price": "ab 280€ / Nacht"
            },
            "1": {
                "name": "Terrace Double",
                "desc": "Lichtdurchflutet und offen. Die 20m² Terrasse erweitert den Wohnraum direkt in die Natur.",
                "price": "ab 220€ / Nacht"
            },
            "2": {
                "name": "Garden Loft",
                "desc": "Versteckt im Grünen. Direkter Zugang zum Hotelpark. Perfekt für alle, die Erdung suchen.",
                "price": "ab 190€ / Nacht"
            },
            "3": {
                "name": "Historic Single",
                "desc": "Im ältesten Teil des Hauses. Dicke Mauern, tiefe Fensternischen und absolute Stille.",
                "price": "ab 150€ / Nacht"
            }
        }
      },
      "dining_page": {
        "title": "Kulinarik",
        "subtitle": "Ehrliche Zutaten. Verwurzelt in der Region,\nverfeinert mit Weltgewandtheit.",
        "breakfast": {
            "title": "Morgenrot",
            "desc": "Der Tag beginnt sanft. Handgeschüttelte Butter vom Nachbarhof, frisches Sauerteigbrot und der Duft von geröstetem Kaffee. Kein Buffet-Stress, sondern kuratierter Genuss am Tisch.",
            "label": "07:30 – 11:00"
        },
        "dinner": {
            "title": "Terroir & Taste",
            "desc": "Abends verwandelt sich das Alfiera. Chefkoch Marco Rinaldi interpretiert Südtiroler Klassiker neu. Reduziert auf das Wesentliche, aber intensiv im Geschmack.",
            "label": "19:00 – 21:30"
        },
        "wine": {
            "title": "Das Archiv",
            "desc": "Tief unter dem Fundament ruht unser Stolz. Über 400 Etiketten, von seltenen Südtiroler Lagrein-Raritäten bis zu großen Toskanern. Ein Ort der Stille und Reife.",
            "btn": "Weinkarte ansehen"
        },
        "menu_preview": {
            "title": "Das Menü",
            "starter": "Rote Bete Carpaccio • Ziegenkäse • Walnuss",
            "main": "Hirschrücken • Selleriepüree • Wacholderjus",
            "dessert": "Topfenknödel • Zwetschgenröster"
        }
      },
      "spa_page": {
        "title": "Wellness & Spa",
        "subtitle": "Ein Dialog zwischen Wasser und Stein.\nWo die Zeit den Atem anhält.",
        "intro": {
            "title": "Aquatische Ruhe",
            "desc": "Unser Infinity-Pool verbindet Innen und Außen. Das Wasser ist auf angenehme 32°C temperiert und spiegelt die Gipfel der Dolomiten wider. Ein Ort der Schwerelosigkeit."
        },
        "heat": {
            "title": "Wärme & Dampf",
            "sauna": "Finnische Sauna (90°C)",
            "steam": "Dampfbad (45°C)",
            "bio": "Bio-Kräutersauna (60°C)",
            "desc": "Spüren Sie die reinigende Kraft der Hitze. Lokales Zirbenholz und Naturstein schaffen eine Atmosphäre der Erdung."
        },
        "treatments": {
            "title": "Signature Treatments",
            "ritual_name": "Alpenkraft Ritual",
            "ritual_desc": "Eine ganzheitliche Massage mit warmen Basaltsteinen und Arnika-Öl. Löst tiefe Verspannungen und regeneriert die Muskulatur nach einem Tag in den Bergen.",
            "btn": "Behandlungsmenü"
        },
        "membership": {
            "title": "Day Spa & Membership",
            "desc": "Gönnen Sie sich eine Auszeit. Auch als Tagesgast heißen wir Sie willkommen, unsere Welt der Entspannung zu entdecken.",
            "btn": "Anfrage senden"
        }
      },
      "experiences_page": {
        "title": "Erlebnisse & Gutscheine",
        "subtitle": "Erinnerungen sind das einzige Geschenk,\ndas für immer bleibt.",
        "car": {
            "title": "The Grand Tour",
            "badge": "Alfiera x Ferrari",
            "desc": "Spüren Sie italienische Ingenieurskunst auf den schönsten Passstraßen der Dolomiten. Wir übergeben Ihnen die Schlüssel zu einem Ferrari 296 GTB für einen Tag purem Adrenalin. Inklusive Picknick-Korb vom Chefkoch.",
            "specs": "700 PS • Würzjoch • Grödner Joch",
            "btn": "Faherlebnis anfragen"
        },
        "vouchers": {
            "title": "Kuratierte Momente",
            "buy_btn": "Gutschein konfigurieren",
            "items": {
                "0": { "title": "Dolomiti Air", "desc": "Privater Helikopter-Rundflug zum Sonnenuntergang über den Drei Zinnen.", "price": "ab 450€" },
                "1": { "title": "Private Spa Night", "desc": "Der gesamte Wellnessbereich gehört ab 21:00 Uhr Ihnen. Inklusive Champagner.", "price": "ab 280€" },
                "2": { "title": "Chef's Table", "desc": "Ein 7-Gänge Menü direkt in der Küche, serviert und erklärt von Marco Rinaldi.", "price": "ab 190€" }
            }
        },
        "giftcard": {
            "title": "Der Wertgutschein",
            "desc": "Lassen Sie dem Beschenkten die Wahl. Einlösbar für Übernachtungen, Spa oder Kulinarik.",
            "btn": "Gutschein erstellen"
        }
      }
    }
  },
  en: {
    translation: {
      "welcome": "Welcome",
      "enter_password": "Please enter access code",
      "nav": {
        "rooms": "Suites",
        "dining": "Dining",
        "spa": "Wellness",
        "experiences": "Experiences",
        "book": "Book"
      },
      "hero": {
        "location": "Brixen • South Tyrol",
        "title_part1": "THE NEW",
        "title_part2": "ITALIAN",
        "title_part3": "SPIRIT",
        "subtitle": "A sanctuary for aesthetes. Where alpine silence meets southern grandeur.",
        "cta": "Experience",
        "watch": "Watch"
      },
      "philosophy": {
        "label": "The Philosophy",
        "headline": "Not a Hotel.\nA State of Mind.",
        "text_1": "We don't believe in standards. We believe in character. Alfiera is where the raw power of the Dolomites meets the soft elegance of Italian design.",
        "text_2": "Every detail has been curated not just to be seen, but to be felt. From the texture of the linen to the scent of stone pine.",
        "quote": "Luxury is the absence of the ordinary."
      },
      "rooms_section": {
        "title": "Our Sanctuaries",
        "subtitle": "Spaces that breathe.",
        "scroll": "Discover",
        "items": {
          "0": {
            "name": "Alpine Suite",
            "desc": "Flooded with light. Stone pine. View of the Plose.",
            "size": "45m²"
          },
          "1": {
            "name": "Giardino Retreat",
            "desc": "Private garden. Freestanding tub. Silence.",
            "size": "60m²"
          },
          "2": {
            "name": "The Alfiera Penthouse",
            "desc": "The roof of Brixen. Fireplace. 360° Panorama.",
            "size": "120m²"
          }
        }
      },
      "culinary": {
        "label": "Taste",
        "title": "Alchemy of the\nAlps.",
        "items": {
          "0": {
            "headline": "Morning Glory",
            "desc": "No buffet. Table service only. Hand-churned butter, warm bread, the scent of roasted coffee. The day starts quietly."
          },
          "1": {
            "headline": "Fine Dining",
            "desc": "Radically local. If we can't find it in South Tyrol, it's not on the plate. A tribute to roots, reinterpreted."
          },
          "2": {
            "headline": "Cantina",
            "desc": "400 Labels. A 16th-century vault. Stories stored in bottles, just waiting to be told."
          }
        }
      },
      "spa_teaser": {
        "quote": "Silence is the\ntruest luxury.",
        "sub": "Immerse yourself in a world of water, steam, and stone.",
        "discover_btn": "Discover Wellness",
        "voucher_btn": "Gift a Voucher" // NEW
      },
      "footer": {
        "location": "South Tyrol, Italy",
        "address": "Via dei Portici 12\n39042 Brixen (BZ)",
        "book_btn": "Book Your Stay",
        "rights": "© 2026 Alfiera. All rights reserved.",
        "impressum": "Imprint",
        "privacy": "Privacy"
      },
      "rooms_page": {
        "title": "Sanctuaries",
        "subtitle": "Spaces that breathe. Design that calms.",
        "book_btn": "Check Availability",
        "details_btn": "View Details",
        "amenities": {
            "wifi": "High-Speed WiFi",
            "bath": "Freestanding Tub",
            "view": "Alpine View",
            "king": "King Size Bed",
            "balcony": "Private Balcony",
            "sun": "Sunny Terrace"
        },
        "items": {
            "0": {
                "name": "Alpine Suite",
                "desc": "Our flagship. 55m² of pure freedom with panoramic views of the Dolomites. Local stone pine meets exposed concrete.",
                "price": "from 280€ / night"
            },
            "1": {
                "name": "Terrace Double",
                "desc": "Flooded with light. The 20m² terrace extends the living space directly into nature.",
                "price": "from 220€ / night"
            },
            "2": {
                "name": "Garden Loft",
                "desc": "Hidden in the greenery. Direct access to the hotel park. Perfect for those seeking grounding.",
                "price": "from 190€ / night"
            },
            "3": {
                "name": "Historic Single",
                "desc": "In the oldest part of the house. Thick walls, deep window niches, and absolute silence.",
                "price": "from 150€ / night"
            }
        }
      },
      "dining_page": {
        "title": "Culinary",
        "subtitle": "Honest ingredients. Rooted in the region,\nrefined with worldly sophistication.",
        "breakfast": {
            "title": "Morning Light",
            "desc": "The day starts gently. Hand-churned butter from the neighboring farm, fresh sourdough bread, and the scent of roasted coffee. No buffet stress, just curated enjoyment at your table.",
            "label": "07:30 – 11:00"
        },
        "dinner": {
            "title": "Terroir & Taste",
            "desc": "In the evening, Alfiera transforms. Chef Marco Rinaldi reinterprets South Tyrolean classics. Reduced to the essentials, but intense in flavor.",
            "label": "19:00 – 21:30"
        },
        "wine": {
            "title": "The Archive",
            "desc": "Deep beneath the foundation lies our pride. Over 400 labels, from rare South Tyrolean Lagrein to great Tuscans. A place of silence and maturity.",
            "btn": "View Wine List"
        },
        "menu_preview": {
            "title": "The Menu",
            "starter": "Beetroot Carpaccio • Goat Cheese • Walnut",
            "main": "Venison Loin • Celeriac Puree • Juniper Jus",
            "dessert": "Curd Dumplings • Stewed Plums"
        }
      },
      "spa_page": {
        "title": "Wellness & Spa",
        "subtitle": "A dialogue between water and stone.\nWhere time holds its breath.",
        "intro": {
            "title": "Aquatic Calm",
            "desc": "Our infinity pool connects the indoors with the outdoors. The water is heated to a pleasant 32°C and mirrors the peaks of the Dolomites. A place of weightlessness."
        },
        "heat": {
            "title": "Heat & Steam",
            "sauna": "Finnish Sauna (90°C)",
            "steam": "Steam Bath (45°C)",
            "bio": "Bio Herbal Sauna (60°C)",
            "desc": "Feel the purifying power of heat. Local stone pine and natural stone create an atmosphere of grounding."
        },
        "treatments": {
            "title": "Signature Treatments",
            "ritual_name": "Alpine Power Ritual",
            "ritual_desc": "A holistic massage with warm basalt stones and arnica oil. Replaces deep tension and regenerates muscles after a day in the mountains.",
            "btn": "Treatment Menu"
        },
        "membership": {
            "title": "Day Spa & Membership",
            "desc": "Treat yourself to a break. We also welcome day guests to discover our world of relaxation.",
            "btn": "Send Request"
        }
      },
      "experiences_page": {
        "title": "Experiences & Vouchers",
        "subtitle": "Memories are the only gift\nthat lasts forever.",
        "car": {
            "title": "The Grand Tour",
            "badge": "Alfiera x Ferrari",
            "desc": "Feel Italian engineering on the most beautiful pass roads of the Dolomites. We hand you the keys to a Ferrari 296 GTB for a day of pure adrenaline. Includes a picnic basket from the chef.",
            "specs": "700 HP • Passo delle Erbe • Gardena Pass",
            "btn": "Request Drive"
        },
        "vouchers": {
            "title": "Curated Moments",
            "buy_btn": "Configure Voucher",
            "items": {
                "0": { "title": "Dolomiti Air", "desc": "Private helicopter flight at sunset over the Three Peaks.", "price": "from 450€" },
                "1": { "title": "Private Spa Night", "desc": "The entire wellness area belongs to you from 9:00 PM. Includes Champagne.", "price": "from 280€" },
                "2": { "title": "Chef's Table", "desc": "A 7-course menu directly in the kitchen, served and explained by Marco Rinaldi.", "price": "from 190€" }
            }
        },
        "giftcard": {
            "title": "The Gift Card",
            "desc": "Let the recipient choose. Redeemable for stays, spa, or culinary delights.",
            "btn": "Create Voucher"
        }
      }
    }
  },
  it: {
    translation: {
      "welcome": "Benvenuti",
      "enter_password": "Inserire il codice di accesso",
      "nav": {
        "rooms": "Suite",
        "dining": "Culinaria",
        "spa": "Benessere",
        "experiences": "Esperienze",
        "book": "Prenota"
      },
      "hero": {
        "location": "Bressanone • Alto Adige",
        "title_part1": "IL NUOVO",
        "title_part2": "STILE",
        "title_part3": "ITALIANO",
        "subtitle": "Un rifugio per esteti. Dove il silenzio alpino incontra la grandezza del sud.",
        "cta": "Esperienza",
        "watch": "Guarda"
      },
      "philosophy": {
        "label": "La Filosofia",
        "headline": "Non un Hotel.\nUno Stato d'Animo.",
        "text_1": "Non crediamo negli standard. Crediamo nel carattere. Alfiera è dove la forza cruda delle Dolomiti incontra la dolce eleganza del design italiano.",
        "text_2": "Ogni dettaglio è stato curato non solo per essere visto, ma per essere sentito. Dalla trama del lino al profumo del cirmolo.",
        "quote": "Il lusso è l'assenza dell'ordinario."
      },
      "rooms_section": {
        "title": "I Nostri Rifugi",
        "subtitle": "Spazi che respirano.",
        "scroll": "Scopri",
        "items": {
          "0": {
            "name": "Alpine Suite",
            "desc": "Inondata di luce. Cirmolo. Vista sulla Plose.",
            "size": "45m²"
          },
          "1": {
            "name": "Giardino Retreat",
            "desc": "Giardino privato. Vasca freestanding. Silenzio.",
            "size": "60m²"
          },
          "2": {
            "name": "The Alfiera Penthouse",
            "desc": "Il tetto di Bressanone. Camino. Panorama a 360°.",
            "size": "120m²"
          }
        }
      },
      "culinary": {
        "label": "Gusto",
        "title": "Alchimia delle\nAlpi.",
        "items": {
          "0": {
            "headline": "Il Mattino",
            "desc": "Niente buffet. Servizio al tavolo. Burro artigianale, pane caldo, il profumo del caffè tostato. La giornata inizia piano."
          },
          "1": {
            "headline": "Fine Dining",
            "desc": "Radicalmente locale. Se non c'è in Alto Adige, non è nel piatto. Un omaggio alle radici, reinterpretato."
          },
          "2": {
            "headline": "Cantina",
            "desc": "400 Etichette. Una volta del XVI secolo. Storie conservate in bottiglia, che aspettano solo di essere raccontate."
          }
        }
      },
      "spa_teaser": {
        "quote": "Il silenzio è il\nvero lusso.",
        "sub": "Immergiti in un mondo di acqua, vapore e pietra.",
        "discover_btn": "Scopri Wellness",
        "voucher_btn": "Regala un Voucher" // NUOVO
      },
      "footer": {
        "location": "Alto Adige, Italia",
        "address": "Via dei Portici 12\n39042 Bressanone (BZ)",
        "book_btn": "Prenota Ora",
        "rights": "© 2026 Alfiera. Tutti i diritti riservati.",
        "impressum": "Impressum",
        "privacy": "Privacy"
      },
      "rooms_page": {
        "title": "Rifugi",
        "subtitle": "Spazi che respirano. Design che calma.",
        "book_btn": "Verifica Disponibilità",
        "details_btn": "Dettagli",
        "amenities": {
            "wifi": "WiFi Veloce",
            "bath": "Vasca Freestanding",
            "view": "Vista Alpina",
            "king": "Letto King Size",
            "balcony": "Balcone Privato",
            "sun": "Terrazza Soleggiata"
        },
        "items": {
            "0": {
                "name": "Suite Alpina",
                "desc": "Il nostro fiore all'occhiello. 55m² di pura libertà con vista panoramica sulle Dolomiti. Il cirmolo locale incontra il cemento a vista.",
                "price": "da 280€ / notte"
            },
            "1": {
                "name": "Doppia con Terrazza",
                "desc": "Inondata di luce e aperta. La terrazza di 20m² estende lo spazio abitativo direttamente nella natura.",
                "price": "da 220€ / notte"
            },
            "2": {
                "name": "Loft Giardino",
                "desc": "Nascosto nel verde. Accesso diretto al parco dell'hotel. Perfetto per chi cerca contatto con la terra.",
                "price": "da 190€ / notte"
            },
            "3": {
                "name": "Singola Storica",
                "desc": "Nella parte più antica della casa. Muri spessi, nicchie profonde e silenzio assoluto.",
                "price": "da 150€ / notte"
            }
            }
            },
            "dining_page": {
        "title": "Culinaria",
        "subtitle": "Ingredienti onesti. Radicati nella regione,\nraffinati con spirito cosmopolita.",
        "breakfast": {
            "title": "Luce del Mattino",
            "desc": "Il giorno inizia dolcemente. Burro di malga, pane fresco a lievitazione naturale e il profumo del caffè tostato. Niente stress da buffet, solo piacere curato servito al tavolo.",
            "label": "07:30 – 11:00"
        },
        "dinner": {
            "title": "Terroir & Gusto",
            "desc": "La sera l'Alfiera si trasforma. Lo Chef Marco Rinaldi reinterpreta i classici altoatesini. Ridotto all'essenziale, ma intenso nel sapore.",
            "label": "19:00 – 21:30"
        },
        "wine": {
            "title": "L'Archivio",
            "desc": "Profondamente sotto le fondamenta riposa il nostro orgoglio. Oltre 400 etichette, dalle rarità di Lagrein altoatesino ai grandi toscani. Un luogo di silenzio e maturità.",
            "btn": "Vedi Carta Vini"
        },
        "menu_preview": {
            "title": "Il Menù",
            "starter": "Carpaccio di barbabietola • Caprino • Noce",
            "main": "Lombata di cervo • Purè di sedano rapa • Jus al ginepro",
            "dessert": "Canederli di ricotta • Composta di prugne"
        }
      },
      "spa_page": {
        "title": "Wellness & Spa",
        "subtitle": "Un dialogo tra acqua e pietra.\nDove il tempo trattiene il respiro.",
        "intro": {
            "title": "Calma Acquatica",
            "desc": "La nostra infinity pool collega interno ed esterno. L'acqua è riscaldata a 32°C e riflette le vette delle Dolomiti. Un luogo di assenza di gravità."
        },
        "heat": {
            "title": "Calore & Vapore",
            "sauna": "Sauna Finlandese (90°C)",
            "steam": "Bagno Turco (45°C)",
            "bio": "Bio Sauna alle Erbe (60°C)",
            "desc": "Sentite il potere purificante del calore. Il cirmolo locale e la pietra naturale creano un'atmosfera di radicamento."
        },
        "treatments": {
            "title": "Signature Treatments",
            "ritual_name": "Rituale Forza Alpina",
            "ritual_desc": "Un massaggio olistico con pietre basaltiche calde e olio di arnica. Scioglie le tensioni profonde e rigenera i muscoli dopo una giornata in montagna.",
            "btn": "Menu Trattamenti"
        },
        "membership": {
            "title": "Day Spa & Membership",
            "desc": "Concedetevi una pausa. Diamo il benvenuto anche agli ospiti giornalieri per scoprire il nostro mondo di relax.",
            "btn": "Invia Richiesta"
        }
      },
      "experiences_page": {
        "title": "Esperienze & Voucher",
        "subtitle": "I ricordi sono l'unico regalo\nche dura per sempre.",
        "car": {
            "title": "The Grand Tour",
            "badge": "Alfiera x Ferrari",
            "desc": "Sentite l'ingegneria italiana sulle più belle strade dei passi dolomitici. Vi consegniamo le chiavi di una Ferrari 296 GTB per un giorno di pura adrenalina. Include cestino da picnic dello chef.",
            "specs": "700 CV • Passo delle Erbe • Passo Gardena",
            "btn": "Richiedi Esperienza"
        },
        "vouchers": {
            "title": "Momenti Curati",
            "buy_btn": "Configura Voucher",
            "items": {
                "0": { "title": "Dolomiti Air", "desc": "Volo privato in elicottero al tramonto sopra le Tre Cime.", "price": "da 450€" },
                "1": { "title": "Private Spa Night", "desc": "L'intera area benessere è vostra dalle 21:00. Include Champagne.", "price": "da 280€" },
                "2": { "title": "Chef's Table", "desc": "Un menu di 7 portate direttamente in cucina, servito e spiegato da Marco Rinaldi.", "price": "da 190€" }
            }
        },
        "giftcard": {
            "title": "Buono Valore",
            "desc": "Lasciate la scelta al destinatario. Utilizzabile per soggiorni, spa o piaceri culinari.",
            "btn": "Crea Voucher"
        }
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;