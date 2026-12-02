// Quiz questions grouped by theme.
// This is a .js file (not .json) so it also loads when peli.html is opened
// straight from the disk (file://), where fetch() of local files is blocked.
// Each question: q = question, correct = right answer, wrong = 3 wrong answers.
const QUESTION_BANK = {
    "themes": [
        {
            "name": "Lentokoneet",
            "questions": [
                {
                    "q": "Mikä lentokoneen osa saa sen nousemaan ilmaan?",
                    "correct": "Siivet",
                    "wrong": [
                        "Renkaat",
                        "Ikkunat",
                        "Ovet"
                    ]
                },
                {
                    "q": "Mitä lentokone tarvitsee lentääkseen?",
                    "correct": "Polttoainetta",
                    "wrong": [
                        "Maitoa",
                        "Hiekkaa",
                        "Lunta"
                    ]
                },
                {
                    "q": "Missä matkustajakoneen moottorit yleensä ovat?",
                    "correct": "Siipien alla",
                    "wrong": [
                        "Katolla",
                        "Ovissa",
                        "Renkaissa"
                    ]
                },
                {
                    "q": "Millä lentokone liikkuu maassa?",
                    "correct": "Renkailla",
                    "wrong": [
                        "Siivillä",
                        "Suksilla",
                        "Jaloilla"
                    ]
                },
                {
                    "q": "Mikä on lentokoneen etuosan nimi?",
                    "correct": "Nokka",
                    "wrong": [
                        "Pyrstö",
                        "Siipi",
                        "Ruuma"
                    ]
                },
                {
                    "q": "Mikä on lentokoneen takaosan nimi?",
                    "correct": "Pyrstö",
                    "wrong": [
                        "Nokka",
                        "Ohjaamo",
                        "Kiitotie"
                    ]
                },
                {
                    "q": "Missä lentäjät istuvat lentokoneessa?",
                    "correct": "Ohjaamossa",
                    "wrong": [
                        "Ruumassa",
                        "Pyrstössä",
                        "Siivellä"
                    ]
                },
                {
                    "q": "Ketkä tekivät ensimmäisen moottorilentokoneen lennon vuonna 1903?",
                    "correct": "Wrightin veljekset",
                    "wrong": [
                        "Grimmin veljekset",
                        "Mario-veljekset",
                        "Lumièren veljekset"
                    ]
                },
                {
                    "q": "Millä lentolaitteella on pyörivät roottorit katolla?",
                    "correct": "Helikopterilla",
                    "wrong": [
                        "Kuumailmapallolla",
                        "Purjelentokoneella",
                        "Paperilennokilla"
                    ]
                },
                {
                    "q": "Mikä lentää kuuman ilman avulla?",
                    "correct": "Kuumailmapallo",
                    "wrong": [
                        "Helikopteri",
                        "Raketti",
                        "Suihkukone"
                    ]
                }
            ]
        },
        {
            "name": "Lentokenttä",
            "questions": [
                {
                    "q": "Mistä lentokone lähtee nousuun?",
                    "correct": "Kiitotieltä",
                    "wrong": [
                        "Parkkipaikalta",
                        "Rautatieltä",
                        "Pihalta"
                    ]
                },
                {
                    "q": "Missä lentokoneita korjataan ja säilytetään?",
                    "correct": "Hangaarissa",
                    "wrong": [
                        "Terminaalissa",
                        "Kahvilassa",
                        "Matkatavarahihnalla"
                    ]
                },
                {
                    "q": "Mistä lennonjohtajat katsovat lentokoneita?",
                    "correct": "Lennonjohtotornista",
                    "wrong": [
                        "Hangaarista",
                        "Ruumasta",
                        "Matkatavarahihnalta"
                    ]
                },
                {
                    "q": "Mistä matkalaukku haetaan lennon jälkeen?",
                    "correct": "Matkatavarahihnalta",
                    "wrong": [
                        "Kiitotieltä",
                        "Ohjaamosta",
                        "Lennonjohtotornista"
                    ]
                },
                {
                    "q": "Mikä on lentokentän rakennus, jossa matkustajat odottavat lentoa?",
                    "correct": "Terminaali",
                    "wrong": [
                        "Hangaari",
                        "Kiitotie",
                        "Ruuma"
                    ]
                },
                {
                    "q": "Mitä portilla tapahtuu?",
                    "correct": "Matkustajat nousevat koneeseen",
                    "wrong": [
                        "Lentäjät nukkuvat",
                        "Koneita maalataan",
                        "Myydään jäätelöä"
                    ]
                },
                {
                    "q": "Mitä lähtöselvityksessä (check-in) tehdään?",
                    "correct": "Jätetään iso laukku ja saadaan tarkastuskortti",
                    "wrong": [
                        "Lennetään kone",
                        "Korjataan moottori",
                        "Siivotaan kiitotie"
                    ]
                },
                {
                    "q": "Mikä on Suomen suurin lentokenttä?",
                    "correct": "Helsinki-Vantaa",
                    "wrong": [
                        "Oulu",
                        "Rovaniemi",
                        "Turku"
                    ]
                },
                {
                    "q": "Mikä on Helsinki-Vantaan lentokentän kolmen kirjaimen koodi?",
                    "correct": "HEL",
                    "wrong": [
                        "HKI",
                        "FIN",
                        "SUO"
                    ]
                },
                {
                    "q": "Mitä lentokentän isolla näyttötaululla näkyy?",
                    "correct": "Lentojen lähtöajat",
                    "wrong": [
                        "Piirrettyjä",
                        "Jalkapallotuloksia",
                        "Ruokaohjeita"
                    ]
                }
            ]
        },
        {
            "name": "Matkustaminen",
            "questions": [
                {
                    "q": "Mikä asiakirja tarvitaan, kun matkustaa kauas ulkomaille?",
                    "correct": "Passi",
                    "wrong": [
                        "Kirjastokortti",
                        "Bussilippu",
                        "Koulutodistus"
                    ]
                },
                {
                    "q": "Mikä kortti näytetään portilla ennen koneeseen nousua?",
                    "correct": "Tarkastuskortti",
                    "wrong": [
                        "Kirjastokortti",
                        "Postikortti",
                        "Joulukortti"
                    ]
                },
                {
                    "q": "Mikä laitetaan kiinni istuessa lentokoneessa?",
                    "correct": "Turvavyö",
                    "wrong": [
                        "Kypärä",
                        "Sukset",
                        "Pelastusliivi"
                    ]
                },
                {
                    "q": "Mikä on käsimatkatavara?",
                    "correct": "Pieni laukku, jonka saa ottaa istuimelle mukaan",
                    "wrong": [
                        "Lentokoneen moottori",
                        "Iso laukku ruumassa",
                        "Lentäjän hattu"
                    ]
                },
                {
                    "q": "Mihin isot matkalaukut laitetaan lentokoneessa?",
                    "correct": "Ruumaan",
                    "wrong": [
                        "Ohjaamoon",
                        "Siivelle",
                        "Vessaan"
                    ]
                },
                {
                    "q": "Miksi lentokentälle kannattaa mennä ajoissa?",
                    "correct": "Ettei myöhästy lennolta",
                    "wrong": [
                        "Että kone odottaa",
                        "Että saa nukkua kentällä",
                        "Että lentäjä tulee"
                    ]
                },
                {
                    "q": "Mitä turvatarkastuksessa tarkistetaan?",
                    "correct": "Matkustajat ja heidän laukkunsa",
                    "wrong": [
                        "Lentokoneen renkaat",
                        "Sää",
                        "Kiitotien värit"
                    ]
                },
                {
                    "q": "Mitä EI saa viedä turvatarkastuksen läpi?",
                    "correct": "Puukkoa",
                    "wrong": [
                        "Kirjaa",
                        "Takkia",
                        "Lompakkoa"
                    ]
                },
                {
                    "q": "Mitä voi tehdä, jos korvat menevät lukkoon koneen noustessa?",
                    "correct": "Niellä tai haukotella",
                    "wrong": [
                        "Huutaa kovaa",
                        "Hypätä ylös",
                        "Avata ikkunan"
                    ]
                },
                {
                    "q": "Mikä on ikkunapaikka?",
                    "correct": "Istuin ikkunan vieressä",
                    "wrong": [
                        "Istuin ohjaamossa",
                        "Paikka ruumassa",
                        "Paikka siivellä"
                    ]
                }
            ]
        },
        {
            "name": "Lentäjät ja miehistö",
            "questions": [
                {
                    "q": "Kuka ohjaa lentokonetta?",
                    "correct": "Lentäjä",
                    "wrong": [
                        "Matkustaja",
                        "Lentoemäntä",
                        "Turvatarkastaja"
                    ]
                },
                {
                    "q": "Mikä on koneen päälentäjän nimitys?",
                    "correct": "Kapteeni",
                    "wrong": [
                        "Kokki",
                        "Kuski",
                        "Konduktööri"
                    ]
                },
                {
                    "q": "Mikä on kapteenin apulentäjän nimitys?",
                    "correct": "Perämies",
                    "wrong": [
                        "Stuertti",
                        "Mekaanikko",
                        "Matkustaja"
                    ]
                },
                {
                    "q": "Kuka korjaa lentokoneita?",
                    "correct": "Lentokonemekaanikko",
                    "wrong": [
                        "Lentoemäntä",
                        "Matkustaja",
                        "Kokki"
                    ]
                },
                {
                    "q": "Kuka kertoo lentäjälle, milloin kone saa nousta?",
                    "correct": "Lennonjohtaja",
                    "wrong": [
                        "Matkustaja",
                        "Lentoemäntä",
                        "Turvatarkastaja"
                    ]
                },
                {
                    "q": "Kuka huolehtii matkustajista lennon aikana?",
                    "correct": "Lentoemäntä tai stuertti",
                    "wrong": [
                        "Lennonjohtaja",
                        "Mekaanikko",
                        "Lentokentän siivooja"
                    ]
                },
                {
                    "q": "Millä lentäjät puhuvat lennonjohdolle?",
                    "correct": "Radiolla",
                    "wrong": [
                        "Kirjeillä",
                        "Savumerkeillä",
                        "Postikorteilla"
                    ]
                },
                {
                    "q": "Mitä kieltä lentäjät ja lennonjohtajat puhuvat eri maissa?",
                    "correct": "Englantia",
                    "wrong": [
                        "Suomea",
                        "Latinaa",
                        "Ruotsia"
                    ]
                },
                {
                    "q": "Mitä miehistö näyttää matkustajille ennen lentoa?",
                    "correct": "Turvaohjeet",
                    "wrong": [
                        "Taikatempun",
                        "Elokuvan",
                        "Tanssin"
                    ]
                },
                {
                    "q": "Missä lentäjät harjoittelevat lentämistä turvallisesti maan päällä?",
                    "correct": "Lentosimulaattorissa",
                    "wrong": [
                        "Uima-altaassa",
                        "Kirjastossa",
                        "Matkatavarahihnalla"
                    ]
                }
            ]
        },
        {
            "name": "Taivas ja sää",
            "questions": [
                {
                    "q": "Miksi lento voi myöhästyä?",
                    "correct": "Huonon sään takia",
                    "wrong": [
                        "Koska on maanantai",
                        "Koska taivas on sininen",
                        "Koska matkustaja nauraa"
                    ]
                },
                {
                    "q": "Mitä ovat valkoiset viivat, jotka jäävät taivaalle lentokoneen perään?",
                    "correct": "Tiivistymisvanoja",
                    "wrong": [
                        "Sateenkaaria",
                        "Revontulia",
                        "Salamoita"
                    ]
                },
                {
                    "q": "Mikä saa lentokoneen joskus tärisemään lennolla?",
                    "correct": "Turbulenssi",
                    "wrong": [
                        "Kuu",
                        "Sateenkaari",
                        "Tähdet"
                    ]
                },
                {
                    "q": "Mistä pilvet ovat tehty?",
                    "correct": "Pienistä vesipisaroista ja jäästä",
                    "wrong": [
                        "Pumpulista",
                        "Hiekasta",
                        "Savusta"
                    ]
                },
                {
                    "q": "Kuinka korkealla matkustajakone yleensä lentää?",
                    "correct": "Noin 10 kilometrissä",
                    "wrong": [
                        "Noin 10 metrissä",
                        "Noin 100 kilometrissä",
                        "Avaruudessa"
                    ]
                },
                {
                    "q": "Miksi lentokoneen siivistä poistetaan lumi ja jää talvella?",
                    "correct": "Jotta kone lentää turvallisesti",
                    "wrong": [
                        "Jotta kone näyttää hienolta",
                        "Jotta matkustajat voivat leikkiä lumella",
                        "Jotta kone menee hitaammin"
                    ]
                },
                {
                    "q": "Mikä ilmansuunta on kompassissa ylhäällä?",
                    "correct": "Pohjoinen",
                    "wrong": [
                        "Etelä",
                        "Itä",
                        "Länsi"
                    ]
                },
                {
                    "q": "Mikä näyttää lentokentällä, mihin suuntaan tuulee?",
                    "correct": "Tuulipussi",
                    "wrong": [
                        "Liikennevalo",
                        "Sateenvarjo",
                        "Lippalakki"
                    ]
                },
                {
                    "q": "Mitä lentokoneen siivenkärjissä vilkkuu pimeällä?",
                    "correct": "Valot",
                    "wrong": [
                        "Kellot",
                        "Ilmapallot",
                        "Liput"
                    ]
                },
                {
                    "q": "Minkä värinen on taivas kirkkaana päivänä?",
                    "correct": "Sininen",
                    "wrong": [
                        "Vihreä",
                        "Punainen",
                        "Musta"
                    ]
                }
            ]
        },
        {
            "name": "Lentokohteet",
            "questions": [
                {
                    "q": "Mikä on Suomen pääkaupunki?",
                    "correct": "Helsinki",
                    "wrong": [
                        "Tampere",
                        "Turku",
                        "Oulu"
                    ]
                },
                {
                    "q": "Missä maassa Tukholma on?",
                    "correct": "Ruotsissa",
                    "wrong": [
                        "Norjassa",
                        "Tanskassa",
                        "Virossa"
                    ]
                },
                {
                    "q": "Missä maassa Berliini on?",
                    "correct": "Saksassa",
                    "wrong": [
                        "Ranskassa",
                        "Puolassa",
                        "Itävallassa"
                    ]
                },
                {
                    "q": "Missä maassa Rooma on?",
                    "correct": "Italiassa",
                    "wrong": [
                        "Espanjassa",
                        "Kreikassa",
                        "Portugalissa"
                    ]
                },
                {
                    "q": "Missä maassa Ateena on?",
                    "correct": "Kreikassa",
                    "wrong": [
                        "Italiassa",
                        "Turkissa",
                        "Egyptissä"
                    ]
                },
                {
                    "q": "Missä kaupungissa Eiffel-torni on?",
                    "correct": "Pariisissa",
                    "wrong": [
                        "Lontoossa",
                        "Roomassa",
                        "Berliinissä"
                    ]
                },
                {
                    "q": "Mikä on Norjan pääkaupunki?",
                    "correct": "Oslo",
                    "wrong": [
                        "Bergen",
                        "Tukholma",
                        "Kööpenhamina"
                    ]
                },
                {
                    "q": "Mikä on Iso-Britannian pääkaupunki?",
                    "correct": "Lontoo",
                    "wrong": [
                        "Dublin",
                        "Pariisi",
                        "Madrid"
                    ]
                },
                {
                    "q": "Missä maassa ovat kuuluisat pyramidit?",
                    "correct": "Egyptissä",
                    "wrong": [
                        "Kanadassa",
                        "Norjassa",
                        "Japanissa"
                    ]
                },
                {
                    "q": "Mikä maa on Suomenlahden toisella puolella Suomen etelässä?",
                    "correct": "Viro",
                    "wrong": [
                        "Ruotsi",
                        "Norja",
                        "Islanti"
                    ]
                }
            ]
        },
        {
            "name": "Lentävät eläimet",
            "questions": [
                {
                    "q": "Mikä näistä linnuista ei osaa lentää?",
                    "correct": "Pingviini",
                    "wrong": [
                        "Lokki",
                        "Varis",
                        "Kotka"
                    ]
                },
                {
                    "q": "Mikä nisäkäs osaa lentää?",
                    "correct": "Lepakko",
                    "wrong": [
                        "Kissa",
                        "Kani",
                        "Koira"
                    ]
                },
                {
                    "q": "Kuinka monta siipeä linnulla on?",
                    "correct": "2",
                    "wrong": [
                        "1",
                        "4",
                        "6"
                    ]
                },
                {
                    "q": "Mikä on Suomen kansallislintu?",
                    "correct": "Laulujoutsen",
                    "wrong": [
                        "Varis",
                        "Lokki",
                        "Harakka"
                    ]
                },
                {
                    "q": "Mikä lintu osaa lentää myös taaksepäin?",
                    "correct": "Kolibri",
                    "wrong": [
                        "Strutsi",
                        "Kana",
                        "Pingviini"
                    ]
                },
                {
                    "q": "Mikä on maailman suurin lintu? Se ei osaa lentää.",
                    "correct": "Strutsi",
                    "wrong": [
                        "Kolibri",
                        "Pöllö",
                        "Varpunen"
                    ]
                },
                {
                    "q": "Mikä lintu lentää yöllä lähes äänettömästi?",
                    "correct": "Pöllö",
                    "wrong": [
                        "Kana",
                        "Ankka",
                        "Joutsen"
                    ]
                },
                {
                    "q": "Mikä lintu lentää syksyllä Suomesta etelään?",
                    "correct": "Kurki",
                    "wrong": [
                        "Talitiainen",
                        "Harakka",
                        "Varpunen"
                    ]
                },
                {
                    "q": "Millä perhonen lentää?",
                    "correct": "Siivillä",
                    "wrong": [
                        "Tuntosarvilla",
                        "Jaloilla",
                        "Hännällä"
                    ]
                },
                {
                    "q": "Keneltä ihmiset ottivat mallia, kun he keksivät lentokoneen?",
                    "correct": "Linnuilta",
                    "wrong": [
                        "Kaloilta",
                        "Käärmeiltä",
                        "Kilpikonnilta"
                    ]
                }
            ]
        }
    ]
};
