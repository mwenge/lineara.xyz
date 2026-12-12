/*
 * Accounting edition of the Linear A administrative documents, version 0.3 (December 2026).
 * Gabriele Goi. Data set: DOI 10.5281/zenodo.25114361 (https://doi.org/10.5281/zenodo.25114361).
 * One entry per document with at least one published claim: what scholars say about it (paraphrased,
 * with author and page), the tablet typologies, the arithmetic check of the totals under four sets of
 * fraction values and the agreement with Gurdzhi 2026. Keys are documents as in LinearAInscriptions.js;
 * faces joined with "+" where the edition treats them as one document (see "faces").
 * Licence: CC0 1.0 (public domain dedication), in line with the copyright disclaimer of this repository's files.
 * Please still cite the data set and the scholars named in each claim.
 * Hogan's own typology (network/transactions.js) is referenced in "typology", not repeated in "claims".
 */
var accountingEdition = new Map([
["HT94", {
    "faces": [
        "HT94a",
        "HT94b"
    ],
    "rank": 1,
    "independentAuthors": 5,
    "independentAuthorsWithMachineLayers": 7,
    "accountingSummary": "Persons (VIR+[?], VIR+*313b), A303 (CYP), NI; KU-RO total, KI-RO; 18 entries; KU-RO 110 vs sum 111 (+1); KU-RO 5 vs sum 5 (exact); the gap of 1 is read as deliberate, the food covering 110 persons (Schrijver 2014, sect. 2.1, p. 4); an unexplained error for Montecchi 2009, pp. 37-38; 2 of 9 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "A/Aa",
        "Schoep 2002 (via Younger)": "Va",
        "Hogan 2025": "HT94a: Transfer List; HT94b: Single Unnamed Commodity Inter-Entity Transfer List"
    },
    "totals": [
        {
            "face": "HT94a",
            "marker": "KU-RO",
            "column": "none",
            "stated": "110",
            "sum": "111",
            "status": {
                "Younger": "off<=1",
                "Corazza2021": "off<=1",
                "Schrijver2014": "off<=1",
                "Montecchi2013": "off<=1"
            },
            "gurdzhi2026": "agree (same verdict, same numbers)"
        },
        {
            "face": "HT94b",
            "marker": "KU-RO",
            "column": "none",
            "stated": "5",
            "sum": "5",
            "status": {
                "Younger": "exact",
                "Corazza2021": "exact",
                "Schrijver2014": "exact",
                "Montecchi2013": "exact"
            },
            "gurdzhi2026": "agree (same verdict, same numbers)"
        }
    ],
    "contested": [
        "A303_identity"
    ],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "pp. 37-38",
            "via": "",
            "firstHand": true,
            "text": "Discrepancy of -1 in the total discussed"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "pp. 37-38",
            "via": "",
            "firstHand": true,
            "text": "KU-RO 110 against a true sum of 111: one of the four calculation errors with no alternative explanation (with HT 9a, 123, 118)"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 3-4",
            "via": "",
            "firstHand": true,
            "text": "Rations of *303 at 1/20 per head with a bonus for the supervisors; KU-RO 110 against an intended 111 (one supervisor without a ration); figs 1/30"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 2.1, p. 4 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "KU-RO 110 for 111 persons is not an error: the food distributed is enough for 110 persons"
        },
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "pp. 81, 87-88",
            "via": "",
            "firstHand": true,
            "text": "Six lists: personnel under KA-PA (total 110), three lists of commodities (*303, NI, VIN) under SA-RA2, *318-*306 11 and [ ] 11, absentees under KI-RO, two names under *86; it combines a ration list with a roll of those present and absent, rare also in the Near East"
        },
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "pp. 83-84, 86",
            "via": "",
            "firstHand": true,
            "text": "*306 would be the sign for WOMAN (Linear A lacks a MUL); with the fourth heading: 11 women and 11 children, like the 1:1 ratio of PY Aa and Ab; the two lists without wine would be rations for women and children"
        },
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "p. 85",
            "via": "",
            "firstHand": true,
            "text": "*86 (ship) in the personnel list = a group of 20 sailors; as a heading it introduces two absent sailors"
        },
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "p. 84",
            "via": "",
            "firstHand": true,
            "text": "KI-RO = deficit: here the names of the absentees among the personnel of KA-PA (as on HT 88, HT 85b, HT 117)"
        },
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "p. 86 n. 13",
            "via": "",
            "firstHand": true,
            "text": "*303 is barley for him (not wheat as for Palmer)"
        },
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "pp. 81-88 (whole article)",
            "via": "",
            "firstHand": true,
            "text": "List of rations for personnel"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Linked to HT Wc 3017 (deficit of 5); KE-KI-RU compared with CHIC #186"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class A (personnel and agricultural products), series Aa: personnel and 3-4 commodities in the same order; payments in kind to workers, cf. PY An 35 and 128; content: Recto: personnel, wheat, figs. Verso: list of syllabic groups; *86; findspot: C.d.L. room 7; scribe 9"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Va in the typology of Schoep 2002 (combined, persons and food)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "The deficit on side b (KI-RO, KU-RO 5) perhaps paid with the roundel HT Wc 3017; its preservation would strengthen the identification of SA-RA2 (a.3) with Hagia Triada itself"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Personnel (VIR) in one section and common commodities in the others: by format, commodities and quantities, the group closest to a series"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 141",
            "via": "",
            "firstHand": true,
            "text": "A303 heads the commodity sections, in the place usually taken by grain AB 120"
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT94a (main column): sum 111 vs written total 110, near (|diff| <= 1)."
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT94b (main column): sum 5 vs written total 5, exact."
        }
    ]
}],
["HT102", {
    "faces": [
        "HT102"
    ],
    "rank": 2,
    "independentAuthors": 5,
    "independentAuthorsWithMachineLayers": 7,
    "accountingSummary": "Grain (GRA, GRA+PA), persons (VIR+[?]); KU-RO total; 7 entries; KU-RO 1060 vs sum 1070 (+10; damaged entries); balances if WI 10 is excluded or a ten is lost in a lacuna (Montecchi 2009, p. 39).",
    "typology": {
        "Montecchi 2010": "E/Eb",
        "Schoep 2002 (via Younger)": "II",
        "Hogan 2025": "HT102: Single Named Commodity Inter-Entity Transfer List"
    },
    "totals": [
        {
            "face": "HT102",
            "marker": "KU-RO",
            "column": "none",
            "stated": "1060",
            "sum": "1070",
            "status": {
                "Younger": "mismatch",
                "Corazza2021": "mismatch",
                "Schrijver2014": "mismatch",
                "Montecchi2013": "mismatch"
            },
            "gurdzhi2026": "agree (same verdict, same numbers)"
        }
    ],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "p. 39",
            "via": "",
            "firstHand": true,
            "text": "Barley: true sum 1070 against 1060 written; a ten lost in a lacuna, or WI (l. 4) is an ideogram and its 10 units do not enter the count"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2019 (index/abstract only)",
            "pages": "index/abstract only, no page",
            "via": "",
            "firstHand": true,
            "text": "Total or fair copy (class Ec), among the few non-provisional documents"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "p. 3 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "Adds up if WI 10 is left out of the count; discrepancy of -10"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "p. 39",
            "via": "",
            "firstHand": true,
            "text": "Adds up if WI 10 is left out of the count; discrepancy of -10"
        },
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "pp. 82-83",
            "via": "",
            "firstHand": true,
            "text": "SA-RA2 under KA-PA with 976 units of grain; KA-PA against DA-QE-RA as on HT 6 and 120"
        },
        {
            "author": "(ours)",
            "ref": "Goi (this project)",
            "pages": "this project",
            "via": "",
            "firstHand": false,
            "text": "About 96,000 L of grain with the 96 L unit, compatible with the Bastion granary"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "WI = 'absent': in this way the total comes to 1060"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class E (barley), series Eb: syllabic groups with varying quantities of barley, GRA and GRA+PA; content: Barley; findspot: C.d.L. room 7; scribe 5; very close pair with HT 93 (§ 4)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type II in the typology of Schoep 2002 (specialised commodities)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 7 (1904 excavations) (Militello, via Younger 2023)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 137, n. 21",
            "via": "",
            "firstHand": true,
            "text": "KU-RO 1060 adds together GRA and the variant GRA+03 (variants are counted under the main commodity); the entries actually add up to 1070: an addition error by the scribe"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Tablets with grain AB 120 only (single commodity); perhaps also HT 95"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 147",
            "via": "",
            "firstHand": true,
            "text": "The grain entries of these total tablets are comparable to the harvest tablets of Knossos (series E, F); some perhaps measure land"
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT102 (main column): sum 1070 vs written total 1060, mismatch."
        }
    ]
}],
["HT100", {
    "faces": [
        "HT100"
    ],
    "rank": 3,
    "independentAuthors": 5,
    "independentAuthorsWithMachineLayers": 7,
    "accountingSummary": "Persons (VIR+KA, VIR+*313a), *304+PA, *305, A303 (CYP), NI, 2 more signs; KU-RO total; 11 entries; KU-RO 97 vs sum 91 (-6; damaged entries); personnel and rations; 97 = 85 workers + 12 TI+A (Schrijver 2014, sect. 3-4).",
    "typology": {
        "Montecchi 2010": "A/Aa",
        "Schoep 2002 (via Younger)": "Va",
        "Hogan 2025": "HT100: Transfer List"
    },
    "totals": [
        {
            "face": "HT100",
            "marker": "KU-RO",
            "column": "none",
            "stated": "97",
            "sum": "91",
            "status": {
                "Younger": "mismatch",
                "Corazza2021": "mismatch",
                "Schrijver2014": "mismatch",
                "Montecchi2013": "mismatch"
            },
            "gurdzhi2026": "agree (same verdict, same numbers)"
        }
    ],
    "contested": [
        "A303_identity"
    ],
    "claims": [
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 141, n. 29",
            "via": "",
            "firstHand": true,
            "text": "*304+PA in a list of personnel"
        },
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "pp. 85-86",
            "via": "",
            "firstHand": true,
            "text": "*304+PA in a list of personnel"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 3-4",
            "via": "",
            "firstHand": true,
            "text": "Rations of *303 at 1/20 with a bonus; figs 1/40; 97 = 85 workers + 12 TI+A"
        },
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "pp. 85-86",
            "via": "",
            "firstHand": true,
            "text": "List of personnel (VIR+KA, TI+A, VIR+*313a) followed by barley, figs, wine under SA-RA2"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "*304+PA probably worth 4"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class A (personnel and agricultural products), series Aa: personnel and 3-4 commodities in the same order; payments in kind to workers, cf. PY An 35 and 128; content: Personnel, wheat, figs, wine, olive oil; findspot: C.d.L. room 7; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Va in the typology of Schoep 2002 (combined, persons and food)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 7 (1904 excavations) (Militello, via Younger 2023)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Personnel (VIR) in one section and common commodities in the others: by format, commodities and quantities, the group closest to a series"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 140",
            "via": "",
            "firstHand": true,
            "text": "HT 114 and 121 (mixed commodities) are very similar in format, commodities and quantities to HT 89 and 100 (personnel plus commodities)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 141, n. 29",
            "via": "",
            "firstHand": true,
            "text": "*304+03 in a list of personnel indicates a group of men, not an agricultural commodity"
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT100 (main column): sum 91 vs written total 97, mismatch [damaged]."
        }
    ]
}],
["HT27", {
    "faces": [
        "HT27a",
        "HT27b"
    ],
    "rank": 4,
    "independentAuthors": 5,
    "independentAuthorsWithMachineLayers": 7,
    "accountingSummary": "*307, persons (VIR+[?]), A303 (CYP), NI, wine (VIN, VIN+WA), 1 more sign; KU-RO total; 14 entries; KU-RO 335 vs sum 322 (-13; damaged entries); KU-RO CYP 10 1/12 (column not itemised); KU-RO NI 10 1/3 (column not itemised); KU-RO VIN 7 (column not itemised); personnel list with rations of A303, NI and wine, 335 persons (Schrijver 2014, sect. 3-4; Uchitel 2002-03, pp. 85-86); 6 of 8 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "A/Aa",
        "Schoep 2002 (via Younger)": "Vb",
        "Hogan 2025": "HT27b: Transfer List"
    },
    "totals": [
        {
            "face": "HT27a",
            "marker": "KU-RO",
            "column": "none",
            "stated": "335",
            "sum": "322",
            "status": {
                "Younger": "mismatch",
                "Corazza2021": "mismatch",
                "Schrijver2014": "mismatch",
                "Montecchi2013": "mismatch"
            },
            "gurdzhi2026": "agree (same verdict, same numbers)"
        },
        {
            "face": "HT27a",
            "marker": "KU-RO",
            "column": "CYP",
            "stated": "121/12",
            "sum": "",
            "status": {
                "Younger": "no-column",
                "Corazza2021": "no-column",
                "Schrijver2014": "no-column",
                "Montecchi2013": "no-column"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        },
        {
            "face": "HT27a",
            "marker": "KU-RO",
            "column": "NI",
            "stated": "31/3",
            "sum": "",
            "status": {
                "Younger": "no-column",
                "Corazza2021": "no-column",
                "Schrijver2014": "no-column",
                "Montecchi2013": "no-column"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        },
        {
            "face": "HT27a",
            "marker": "KU-RO",
            "column": "VIN",
            "stated": "7",
            "sum": "",
            "status": {
                "Younger": "no-column",
                "Corazza2021": "no-column",
                "Schrijver2014": "no-column",
                "Montecchi2013": "no-column"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        }
    ],
    "contested": [
        "B_value",
        "A303_identity"
    ],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "p. 20",
            "via": "",
            "firstHand": true,
            "text": "SA as an abbreviation in a wine record (verso)"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 3-4",
            "via": "",
            "firstHand": true,
            "text": "335 persons (47 supervisors); *303 at 1/30 with a malus; the figs are 1 unit short"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 2.5, p. 16 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "JEB in decreasing order: B is smaller than 1/4, so not 1/3"
        },
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "pp. 85-86",
            "via": "",
            "firstHand": true,
            "text": "List of personnel (variants of VIR, *86 = sailors) followed by barley, figs, wine in the same order as HT 89, 94, 100"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Cross on the VIR logogram (Schoep 2002, p. 113); KU-RO 335 against 322 preserved"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class A (personnel and agricultural products), series Aa: personnel and 3-4 commodities in the same order; payments in kind to workers, cf. PY An 35 and 128; content: Recto: personnel, wheat, figs, wine. Verso: wine; findspot: Villa room 59; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Vb in the typology of Schoep 2002 (combined, persons and food)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Personnel (VIR) in one section and common commodities in the others: by format, commodities and quantities, the group closest to a series"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 140",
            "via": "",
            "firstHand": true,
            "text": "Begins as a personnel+commodities list and ends as a register of wine varieties: a format without parallels in Linear A"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 141",
            "via": "",
            "firstHand": true,
            "text": "A303 heads the commodity sections, in the place usually taken by grain AB 120"
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT27a (main column): sum 322 vs written total 335, mismatch."
        }
    ]
}],
["HT89", {
    "faces": [
        "HT89"
    ],
    "rank": 5,
    "independentAuthors": 5,
    "independentAuthorsWithMachineLayers": 7,
    "accountingSummary": "*307, *305, persons (VIR+*313a), A303 (CYP), NI, 1 more sign; KU-RO total; 5 entries; KU-RO 87 vs sum 87 (exact); KU-RO CYP 2 3/4 (column not itemised); KU-RO NI 2 1/4 (column not itemised); KU-RO VIN 6 (column not itemised; total damaged); personnel list followed by A303, NI and wine (Uchitel 2002-03, pp. 85-86; Schrijver 2014, sect. 3-4).",
    "typology": {
        "Montecchi 2010": "A/Aa",
        "Schoep 2002 (via Younger)": "Va",
        "Hogan 2025": "HT89: Single-Commodity Transfer List"
    },
    "totals": [
        {
            "face": "HT89",
            "marker": "KU-RO",
            "column": "none",
            "stated": "87",
            "sum": "87",
            "status": {
                "Younger": "exact",
                "Corazza2021": "exact",
                "Schrijver2014": "exact",
                "Montecchi2013": "exact"
            },
            "gurdzhi2026": "agree (same verdict, same numbers)"
        },
        {
            "face": "HT89",
            "marker": "KU-RO",
            "column": "CYP",
            "stated": "11/4",
            "sum": "",
            "status": {
                "Younger": "no-column",
                "Corazza2021": "no-column",
                "Schrijver2014": "no-column",
                "Montecchi2013": "no-column"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        },
        {
            "face": "HT89",
            "marker": "KU-RO",
            "column": "NI",
            "stated": "9/4",
            "sum": "",
            "status": {
                "Younger": "no-column",
                "Corazza2021": "no-column",
                "Schrijver2014": "no-column",
                "Montecchi2013": "no-column"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        },
        {
            "face": "HT89",
            "marker": "KU-RO",
            "column": "VIN",
            "stated": "6",
            "sum": "",
            "status": {
                "Younger": "no-column",
                "Corazza2021": "no-column",
                "Schrijver2014": "no-column",
                "Montecchi2013": "no-column"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        }
    ],
    "contested": [
        "A303_identity"
    ],
    "claims": [
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 3-4",
            "via": "",
            "firstHand": true,
            "text": "Rations of *303 at 1/30 with a malus; figs 1/40 with a bonus"
        },
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "pp. 85-86",
            "via": "",
            "firstHand": true,
            "text": "List of personnel followed by barley, figs, wine"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Computes ratios per person"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class A (personnel and agricultural products), series Aa: personnel and 3-4 commodities in the same order; payments in kind to workers, cf. PY An 35 and 128; content: Personnel, wheat, figs and wine; findspot: C.d.L. room 7; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Va in the typology of Schoep 2002 (combined, persons and food)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Personnel (VIR) in one section and common commodities in the others: by format, commodities and quantities, the group closest to a series"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 140",
            "via": "",
            "firstHand": true,
            "text": "HT 114 and 121 (mixed commodities) are very similar in format, commodities and quantities to HT 89 and 100 (personnel plus commodities)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 141",
            "via": "",
            "firstHand": true,
            "text": "A303 heads the commodity sections, in the place usually taken by grain AB 120"
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT89 (main column): sum 87 vs written total 87, exact."
        }
    ]
}],
["KH7", {
    "faces": [
        "KH7a",
        "KH7b"
    ],
    "rank": 6,
    "independentAuthors": 5,
    "independentAuthorsWithMachineLayers": 6,
    "accountingSummary": "*334, A303 (CYP+D, CYP+E, CYP+K), persons (VIR+*313b), *304+PA; list, no total; 14 entries; A303 rations for 10 and 4 men (Montecchi 2013, p. 12); B = 1/5 from the 10:4 proportion (Montecchi 2009, p. 34) or B = 1/6 with rations of 1/16 and 1/24 (Schrijver 2014, sect. 4, pp. 31-32); 2 of 8 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": "KH7b: Transfer List; KH7a: Multiple-Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [
        "B_value",
        "D_value"
    ],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "p. 34",
            "via": "",
            "firstHand": true,
            "text": "*303 at 1/20 per person; B = 1/5 from the 10:4 proportion"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "pp. 34-35",
            "via": "",
            "firstHand": true,
            "text": "With a daily ration of 1/60 of the unit (from PE 1 and PY Fn) the sign D would be worth 1/3 (a value later withdrawn in Montecchi 2012: D = 1/6)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2013",
            "pages": "p. 12",
            "via": "",
            "firstHand": true,
            "text": "With D = 1/6: 10 men receive 1/12 and 4 men 1/30 of *303, that is 1/120 each, half the *120 ration of PE 1: *303 more valuable, hence wheat against barley (Palmer 1995)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "pp. 16-17",
            "via": "",
            "firstHand": true,
            "text": "10 : 4 = J : B gives B = 1/5 if J = 1/2 (hypothetical); so the fraction B does not have the value 1/48 of LANA of the LB sign RO"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 3-4",
            "via": "",
            "firstHand": true,
            "text": "Two rations, 1/16 and 1/24 (average 1/20); line 5: 38 persons"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 4, pp. 31-32 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "Against Montecchi's B = 1/5: at Khania rations of 1/16 and 1/24; the 4 men of l. 4 receive B = 1/6 (1/24 each); J for the 10 men = 4 × 1/16 + 6 × 1/24; the number in l. 5 should be read 38 (10 × 1/16 + 28 × 1/24)"
        },
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "pp. 85-86",
            "via": "",
            "firstHand": true,
            "text": "VIR+*313b outside Hagia Triada; *313 = an agricultural tool (pickaxe?) in three positions = stages of compulsory labour (hypothesis); TA-TA compared with Anatolian ta- \"to stand\""
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Fixed ratio J:10 = B:4 = 1JEL2:18: with J = 1/2 this gives B = 1/5; correcting 18 to 38 would give L2 = 3/20"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 142",
            "via": "",
            "firstHand": true,
            "text": "Three sections with VIR+*313b and then A303+D, in a format very similar to the rations of Pylos (series Ab)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 142",
            "via": "",
            "firstHand": true,
            "text": "A303 and variants in every section, the other commodities (personnel included) much less; A303+D = J occurs at least 12 times, perhaps a fixed ration"
        }
    ]
}],
["HT123+124", {
    "faces": [
        "HT123+124a",
        "HT123+124b"
    ],
    "rank": 7,
    "independentAuthors": 4,
    "independentAuthorsWithMachineLayers": 6,
    "accountingSummary": "Olives (OLIV), *308, *312; KU-RO total, KI-RO; 20 entries; face a: KU-RO OLIV 93 1/2 vs sum 93 1/2 (exact); KU-RO *308 25 1/6 vs sum 25 5/12 with Younger values, exact with Schrijver2014 and Montecchi2013 values; KI-RO 6 vs entries 3 1/10 (Younger values); face b: KU-RO 20 vs sum 28 113/120 (Younger values), KI-RO 5; OLIV exact; the *308 total fixes H - A = 1/4 (Montecchi 2009, p. 33; Cash & Cash 2011 via Montecchi 2013, pp. 12-15; Schrijver 2014, sect. 2.3.3); KI-RO read as the *308 deficit (Montecchi 2013, pp. 12-15); 2 of 11 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "M",
        "Schoep 2002 (via Younger)": "II",
        "Hogan 2025": "HT123+124a: Transfer List"
    },
    "totals": [
        {
            "face": "HT123+124a",
            "marker": "KU-RO",
            "column": "OLIV",
            "stated": "187/2",
            "sum": "187/2",
            "status": {
                "Younger": "exact",
                "Corazza2021": "exact",
                "Schrijver2014": "exact",
                "Montecchi2013": "exact"
            },
            "gurdzhi2026": "agree (same verdict, same numbers)"
        },
        {
            "face": "HT123+124a",
            "marker": "KU-RO",
            "column": "*308",
            "stated": "151/6",
            "sum": "305/12",
            "status": {
                "Younger": "off<=1",
                "Corazza2021": "off<=1",
                "Schrijver2014": "exact",
                "Montecchi2013": "exact"
            },
            "gurdzhi2026": "agree (same verdict, same numbers)"
        },
        {
            "face": "HT123+124a",
            "marker": "KU-RO",
            "column": "KI-RO",
            "stated": "6",
            "sum": "31/10",
            "status": {
                "Younger": "mismatch",
                "Corazza2021": "mismatch",
                "Schrijver2014": "undefined",
                "Montecchi2013": "mismatch"
            },
            "gurdzhi2026": "agree (same verdict; Gurdzhi sum 2.5 vs total 6)"
        },
        {
            "face": "HT123+124b",
            "marker": "KU-RO",
            "column": "none",
            "stated": "20",
            "sum": "3473/120",
            "status": {
                "Younger": "mismatch",
                "Corazza2021": "undefined",
                "Schrijver2014": "mismatch",
                "Montecchi2013": "undefined"
            },
            "gurdzhi2026": "agree (same verdict, same numbers)"
        },
        {
            "face": "HT123+124b",
            "marker": "KU-RO",
            "column": "KI-RO",
            "stated": "5",
            "sum": "0",
            "status": {
                "Younger": "no-entries",
                "Corazza2021": "no-entries",
                "Schrijver2014": "no-entries",
                "Montecchi2013": "no-entries"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        }
    ],
    "contested": [
        "H_A_values"
    ],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2013",
            "pages": "pp. 12-15",
            "via": "Cash & Cash 2011",
            "firstHand": false,
            "text": "Values A = 1/20, H = 3/10, X = 9/20 derived from this tablet; olives and *308 in a 5:1 ratio; expected quotas reconstructed"
        },
        {
            "author": "(unverified intermediary)",
            "ref": "point 67 (unverified chain)",
            "pages": "Schoep 2002, p. 183",
            "via": "Meijer 1982; Schoep 2002, p. 183",
            "firstHand": false,
            "text": "Fiscal document: expected quotas and deficits (KI-RO = deficit)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi (2013-2022, see point 71)",
            "pages": "index only, no page",
            "via": "",
            "firstHand": true,
            "text": "PU-*131a: the wine logogram used phonetically in a name (rebus)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "p. 33",
            "via": "",
            "firstHand": true,
            "text": "Sum of *308 on the recto: 3E + J + A = 1 + H, so E = 1/2 is impossible and H = E + A"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "pp. 37-38",
            "via": "",
            "firstHand": true,
            "text": "Calculation errors on both sides: on the recto the KI-RO (6) far exceeds the sum of the entries (2.5 + 2X); on the verso the entries make 27 + J + E + F + L2 + A against a total of 20 and a deficit of 5. The two discrepancies nearly cancel out, as if the verso corrected the recto"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009; 2013",
            "pages": "Montecchi 2009, pp. 33, 37",
            "via": "",
            "firstHand": true,
            "text": "KI-RO as the deficit of *308 alone; minimum quota of 5 units; H = E + A"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2013",
            "pages": "pp. 12-15",
            "via": "",
            "firstHand": true,
            "text": "Against Cash & Cash (KI-RO as a difference on olives and *308 added with a 5:1 ratio): too complicated for scribes who often get sums wrong; KI-RO = deficit of *308 alone. Prefers the reading KI-RO 1 + A in l. 4 (GORILA apparatus) and a 6 written for 4 in l. 9; deliveries plus deficits make about 10, 10, 5, 5, hence a minimum quota of 5 as on HT 118. No deficit of olives"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "p. 15",
            "via": "",
            "firstHand": true,
            "text": "With the apparatus of GORILA I one obtains H = 1/3; the X in line 5 is doubtful"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "p. 19",
            "via": "",
            "firstHand": true,
            "text": "Certainly a fiscal document"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 2.8",
            "via": "",
            "firstHand": true,
            "text": "H = 1/3, A = 1/12, L2 = 1/24 (HT 123b)"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 2.3.3, pp. 12-15 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "With a fixed 3:1 ratio between OLIV and *308 + ki-ro, reconstructs the readings (2A, not 1X): H = 1/3 (less likely 5/6), A = 1/12; on 123b L2 = 1/24; the fraction X does not occur on this tablet"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "p. 36 (preprint)",
            "via": "Was 1981",
            "firstHand": false,
            "text": "Tax account"
        },
        {
            "author": "(ours)",
            "ref": "Goi (this project)",
            "pages": "this project",
            "via": "",
            "firstHand": false,
            "text": "*308/OLIV constant at 0.27 across four entries, the only fixed-quota case in the corpus (systematic search)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "*308 recorded as 1/3 of the OLIV; derives H = 1/6, A = 7/12 and two inconsistent values of X; *188-DU also on HT We 1021, 3020, PSI Za 1"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities); content: Recto: olives, *308; verso: *308, *20/ZO, *188; findspot: C.d.L. room 9; scribe 6"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type II in the typology of Schoep 2002 (specialised commodities)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, exact spot unknown (Militello, via Younger 2023)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 140",
            "via": "",
            "firstHand": true,
            "text": "On the recto OLIV and *308 appear in pairs of proportional quantities in five sections; the OLIV total (93) is the highest at Hagia Triada"
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT123+124a (OLIV column): sum 93.5 vs written total 93.5, exact [damaged,klasma≈]."
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT123+124a (*308 column): sum 25.4167 vs written total 25.1667, near (|diff| <= 1) [damaged,klasma≈]."
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT123+124a (KI-RO column): sum 2.5 vs written total 6, mismatch [damaged,klasma≈]."
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT123+124b (main column): sum 28.9417 vs written total 20, mismatch [klasma≈]."
        }
    ]
}],
["HT122", {
    "faces": [
        "HT122a",
        "HT122b"
    ],
    "rank": 8,
    "independentAuthors": 4,
    "independentAuthorsWithMachineLayers": 6,
    "accountingSummary": "*346, persons (VIR+[?]); KU-RO total, PO-TO-KU-RO grand total; 21 entries; KU-RO 31 vs sum 22 (-9; damaged entries); KU-RO 65 vs sum 15 (-50; damaged entries; open entries on the previous face not counted (scope uncertain)); PO-TO-KU-RO 97 vs sum of KU-RO totals 96; Schrijver 2014 (sect. 2.1, p. 3) judges the sums complete and correct, reading the grand total as 31 + 1 + 65 = 97; our face-level gaps come from damaged entries; 3 of 20 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "B/Bb",
        "Schoep 2002 (via Younger)": "Vb",
        "Hogan 2025": "HT122b: Single Named Commodity Inter-Entity Transfer List; HT122a: Single Unnamed Commodity Inter-Entity Transfer List"
    },
    "totals": [
        {
            "face": "HT122a",
            "marker": "KU-RO",
            "column": "none",
            "stated": "31",
            "sum": "22",
            "status": {
                "Younger": "mismatch",
                "Corazza2021": "mismatch",
                "Schrijver2014": "mismatch",
                "Montecchi2013": "mismatch"
            },
            "gurdzhi2026": "agree (same verdict, same numbers)"
        },
        {
            "face": "HT122b",
            "marker": "KU-RO",
            "column": "none",
            "stated": "65",
            "sum": "15",
            "status": {
                "Younger": "mismatch",
                "Corazza2021": "mismatch",
                "Schrijver2014": "mismatch",
                "Montecchi2013": "mismatch"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        },
        {
            "face": "HT122b",
            "marker": "PO-TO-KU-RO",
            "column": "none",
            "stated": "97",
            "sum": "0",
            "status": {
                "Younger": "no-entries",
                "Corazza2021": "no-entries",
                "Schrijver2014": "no-entries",
                "Montecchi2013": "no-entries"
            },
            "gurdzhi2026": "DIFFER (method): we compare the grand total with the sum of the KU-RO totals (96 vs 97); Gurdzhi compares it with the entries of the face (15 vs 97, mismatch)"
        }
    ],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2019 (index/abstract only)",
            "pages": "index/abstract only, no page",
            "via": "",
            "firstHand": true,
            "text": "Total or fair copy (class Bb), among the few non-provisional documents"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 2.1, p. 3 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "Complete and correct sum: 31 + 1 + 65 = 97 (PO-TO-KU-RO)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "List of places with contributions in personnel; restores PA[-I-TO]; PO-TO-KU-RO 97 = 65 + 31 + 1"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class B (personnel), series Bb: VIR/MUL at the head and a list of names (Casa del Lebete); content: Personnel; findspot: C.d.L. room 7; scribe 9; very close pair with HT 85 (§ 4)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Vb in the typology of Schoep 2002 (combined, persons and food)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, exact spot unknown (Militello, via Younger 2023)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 136",
            "via": "",
            "firstHand": true,
            "text": "PO-TO-KU-RO (grand total) appears only here, in contexts where its figure is the sum of the KU-RO totals"
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT122a (main column): sum 22 vs written total 31, mismatch."
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT122b (main column): sum 15 vs written total 97, mismatch."
        }
    ]
}],
["HT85", {
    "faces": [
        "HT85a",
        "HT85b"
    ],
    "rank": 9,
    "independentAuthors": 4,
    "independentAuthorsWithMachineLayers": 6,
    "accountingSummary": "*307+*387, persons (VIR+[?]); KU-RO total; 18 entries; KU-RO 66 vs sum 66 (exact; total damaged); KI-KI-RA-JA introduces a list of absentees (Uchitel 2002-03, p. 84); 1 of 17 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "B/Bb",
        "Schoep 2002 (via Younger)": "Vb",
        "Hogan 2025": "HT85a: Single Named Commodity Inter-Entity Transfer List; HT85b: Single Unnamed Commodity Inter-Entity Transfer List"
    },
    "totals": [
        {
            "face": "HT85a",
            "marker": "KU-RO",
            "column": "none",
            "stated": "66",
            "sum": "66",
            "status": {
                "Younger": "exact",
                "Corazza2021": "exact",
                "Schrijver2014": "exact",
                "Montecchi2013": "exact"
            },
            "gurdzhi2026": "agree (same verdict, same numbers)"
        }
    ],
    "contested": [],
    "claims": [
        {
            "author": "(unverified intermediary)",
            "ref": "point 99 (unverified chain)",
            "pages": "unverified chain, no page",
            "via": "Davis & Valério",
            "firstHand": false,
            "text": "MA-DI and KU-PA3-NU as personal names, parallel to LB names at Knossos"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2019 (index/abstract only)",
            "pages": "index/abstract only, no page",
            "via": "",
            "firstHand": true,
            "text": "Total or fair copy (class Bb), among the few non-provisional documents"
        },
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "p. 84",
            "via": "",
            "firstHand": true,
            "text": "KI-KI-RA-JA (reduplicated form of KI-RO, after Schuerr 1976) introduces a list of absentees"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "66 workers in 11 groups of 6"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class B (personnel), series Bb: VIR/MUL at the head and a list of names (Casa del Lebete); content: Personnel; findspot: C.d.L. room 7; scribe 9; very close pair with HT 122 (§ 4)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Vb in the typology of Schoep 2002 (combined, persons and food)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 7 (1904 excavations) (Militello, via Younger 2023)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "A word+number section plus a separate section with VIR (AB 100): lists of personnel"
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT85a (main column): sum 66 vs written total 66, exact."
        }
    ]
}],
["HT88", {
    "faces": [
        "HT88"
    ],
    "rank": 10,
    "independentAuthors": 4,
    "independentAuthorsWithMachineLayers": 6,
    "accountingSummary": "Persons (VIR+KA), NI; KU-RO total, KI-RO; 9 entries; KU-RO 6 vs sum 39 (+33); total of absentees listed under KI-RO (Uchitel 2002-03, pp. 84-85).",
    "typology": {
        "Montecchi 2010": "A",
        "Schoep 2002 (via Younger)": "Va",
        "Hogan 2025": "HT88: Multiple Entity Heading and Entity List"
    },
    "totals": [
        {
            "face": "HT88",
            "marker": "KU-RO",
            "column": "none",
            "stated": "6",
            "sum": "39",
            "status": {
                "Younger": "mismatch",
                "Corazza2021": "mismatch",
                "Schrijver2014": "mismatch",
                "Montecchi2013": "mismatch"
            },
            "gurdzhi2026": "agree (same verdict, same numbers)"
        }
    ],
    "contested": [],
    "claims": [
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "pp. 84-85",
            "via": "",
            "firstHand": true,
            "text": "List of absentees under KI-RO, total 6"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "KI-KI-NA = 'fig' by double writing (Duhoux 1984); NI from 'nikuleon' (Neumann 1962)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class A (personnel and agricultural products); content: Personnel and figs; findspot: C.d.L. room 7; scribe 7"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Va in the typology of Schoep 2002 (combined, persons and food)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 7 (1904 excavations) (Militello, via Younger 2023)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Personnel (VIR) in one section and common commodities in the others: by format, commodities and quantities, the group closest to a series"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 140",
            "via": "",
            "firstHand": true,
            "text": "Figs (AB 30) in the heading of a section of word+number entries"
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT88 (main column): sum 39 vs written total 6, mismatch."
        }
    ]
}],
["HT117", {
    "faces": [
        "HT117a",
        "HT117b"
    ],
    "rank": 11,
    "independentAuthors": 4,
    "independentAuthorsWithMachineLayers": 6,
    "accountingSummary": "No commodity logogram; KU-RO total, KI-RO; 17 entries; KU-RO 10 vs sum 10 (exact); list of absentees with reasons under KI-RO (Uchitel 2002-03, pp. 84, 86-87).",
    "typology": {
        "Montecchi 2010": "V/Va",
        "Schoep 2002 (via Younger)": "IV",
        "Hogan 2025": "HT117a: Multiple Entity Heading and Entity List"
    },
    "totals": [
        {
            "face": "HT117a",
            "marker": "KU-RO",
            "column": "none",
            "stated": "10",
            "sum": "10",
            "status": {
                "Younger": "exact",
                "Corazza2021": "exact",
                "Schrijver2014": "exact",
                "Montecchi2013": "exact"
            },
            "gurdzhi2026": "agree (same verdict, same numbers)"
        }
    ],
    "contested": [],
    "claims": [
        {
            "author": "(unverified intermediary)",
            "ref": "point 99 (unverified chain)",
            "pages": "unverified chain, no page",
            "via": "Davis & Valério",
            "firstHand": false,
            "text": "List of persons; parallels with LB personal names only at Knossos"
        },
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "pp. 84, 86-87",
            "via": "",
            "firstHand": true,
            "text": "MA-KA-RI-TE KI-RO U-MI-NA-SI: a list of absentees with the cause of absence; *21F-TU-NE is not a personal name but a group designation"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Three sections"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class V (lists of syllabic groups without logograms), series Va: only the number 1: lists of persons?; content: List of syllabic groups; findspot: C.d.L. room 9; scribe 9; very close pair with HT 87 (§ 4)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type IV in the typology of Schoep 2002 (persons (?))"
        },
        {
            "author": "Younger",
            "ref": "Younger 2024 (Academia PDF, Introduction)",
            "pages": "§ 6d",
            "via": "",
            "firstHand": true,
            "text": "U-MI-NA-SI after KI-RO (a.1-2) perhaps means \"owes\", as on HT 28b"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Only word+number entries without logograms: lists of personnel (LB parallels in the series of persons)"
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT117a (main column): sum 10 vs written total 10, exact."
        }
    ]
}],
["HT8", {
    "faces": [
        "HT8a",
        "HT8b"
    ],
    "rank": 12,
    "independentAuthors": 4,
    "independentAuthorsWithMachineLayers": 5,
    "accountingSummary": "Oil (OLE+KI); list, no total; 13 entries; no KU-RO; line 1 read as the oil total, balancing as 8 + 3J + 2E = 10 with J = 1/2 and E = 1/4 (Montecchi 2009, p. 33).",
    "typology": {
        "Montecchi 2010": "F/Fa",
        "Schoep 2002 (via Younger)": "III",
        "Hogan 2025": "HT8a: Single-Commodity Transfer List; HT8b: Hybrid Commodity/Entity List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "p. 33",
            "via": "",
            "firstHand": true,
            "text": "A (correct) sum that fixes J and E"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "p. 33",
            "via": "",
            "firstHand": true,
            "text": "No KU-RO; l. 1 would be the oil total. The J at the end of l. 2 seems written over an erased unit: with this correction 8 + 3J + 2E = 10 adds up with J = 1/2, E = 1/4. On the verso, the 5 at the start of l. 3 taken as a total gives F = 1/8"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2013",
            "pages": "p. 15",
            "via": "",
            "firstHand": true,
            "text": "The compound fraction K L2 (a.2) shows K > L2: if K = 1/16, L2 cannot be 3/20 as Cash & Cash propose; the L series remains undetermined"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 2.2.2, pp. 5-8 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "PA3 as a transaction sign (Peruzzi: = LB a-pu-do-si); two oil sections (10 and 5); compares three hypotheses (J = 1/2, 1/4, 3/4): the first two possible, J = 3/4 less likely; with J = 1/2 the final J is a deficit of 1/2"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Reports B. Davis's 2009 reading as a running balance: PA3 marks an omission; confirms F = 1/8"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class F (oil), series Fa: OLE+KI on one side and *188 on the other; content: Recto: olive oil. Verso: *188; findspot: Villa room 59; scribe 2"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type III in the typology of Schoep 2002 (single commodity)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2024 (Academia PDF, Introduction)",
            "pages": "§ 14",
            "via": "",
            "firstHand": true,
            "text": "List 2 of side b (b.3-6): 9 + 3J + E + 2F = 10 3/4 + 2F, i.e. 11 if F = 1/8: an argument for F = 1/8"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Word+fraction entries: they cannot be personnel; on HT 30 and 41 the word probably indicates a commodity; on HT 98 the recto perhaps records wine like the verso; on HT 8 perhaps again A302+67"
        }
    ]
}],
["HT118", {
    "faces": [
        "HT118"
    ],
    "rank": 13,
    "independentAuthors": 4,
    "independentAuthorsWithMachineLayers": 5,
    "accountingSummary": "*516; KU-RO total; 7 entries; KU-RO 30 vs sum 35 (+5); KU-RO KI-RO 15 vs sum 15 (exact; total damaged); the only true addition error for Schrijver 2014 (sect. 2.1, p. 4); quota/tribute reading with a deficit column in Montecchi 2009, p. 38.",
    "typology": {
        "Montecchi 2010": "C",
        "Schoep 2002 (via Younger)": "II",
        "Hogan 2025": ""
    },
    "totals": [
        {
            "face": "HT118",
            "marker": "KU-RO",
            "column": "none",
            "stated": "30",
            "sum": "35",
            "status": {
                "Younger": "mismatch",
                "Corazza2021": "mismatch",
                "Schrijver2014": "mismatch",
                "Montecchi2013": "mismatch"
            },
            "gurdzhi2026": "agree (same verdict, same numbers)"
        },
        {
            "face": "HT118",
            "marker": "KU-RO",
            "column": "KI-RO",
            "stated": "15",
            "sum": "15",
            "status": {
                "Younger": "exact",
                "Corazza2021": "exact",
                "Schrijver2014": "exact",
                "Montecchi2013": "exact"
            },
            "gurdzhi2026": "agree (same verdict, same numbers)"
        }
    ],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "p. 38",
            "via": "Killen 1969",
            "firstHand": true,
            "text": "Tribute on a base of 5 (pigs); KU-RO 35 against 30"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "pp. 3-4 (preprint)",
            "via": "Killen 1969",
            "firstHand": true,
            "text": "Tribute on a base of 5 (pigs); KU-RO 35 against 30"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "p. 38",
            "via": "",
            "firstHand": true,
            "text": "KI (deficit) equal to the sum (15), but KU-RO 30 against 35. If the entries are expected and not received, the pigs that arrived are 20 and the error is of a ten; if they are deliveries and deficits, the result is a tribute on a base of 5 (25, 10, 5, 10: Killen 1969)"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 2.1, p. 4 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "The only true summation error (15+6+4+10 = 35, written 30): Linear A sums are as a rule exact"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "KI an abbreviation of KI-RO (Raison & Pope 1978, pp. 147-48)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class C (livestock); content: Pigs; findspot: C.d.L.; scribe 3"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type II in the typology of Schoep 2002 (specialised commodities)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 9 (1912 excavations) (Militello, via Younger 2023)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "pp. 141; 148",
            "via": "",
            "firstHand": true,
            "text": "Pigs (AB 85) in the heading, four entries, then KI-RO; closes with KU-RO 30 KI-RO 15; the only tablet at HT specialised in livestock"
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT118 (main column): sum 35 vs written total 30, mismatch."
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT118 (KI-RO column): sum 15 vs written total 15, exact."
        }
    ]
}],
["HT115", {
    "faces": [
        "HT115a",
        "HT115b"
    ],
    "rank": 14,
    "independentAuthors": 4,
    "independentAuthorsWithMachineLayers": 5,
    "accountingSummary": "Grain (GRA+BOSm, GRA), *306+MI; list, no total; 14 entries; 3 of 17 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "E",
        "Schoep 2002 (via Younger)": "III",
        "Hogan 2025": "HT115b: Single Named Commodity Inter-Entity Transfer List; HT115a: Single Named Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [
        "D_value"
    ],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2013",
            "pages": "p. 12",
            "via": "",
            "firstHand": true,
            "text": "DDDD (a.4) exists and must be worth less than 1: with DD attested elsewhere, the most likely series is D = 1/6, DD = 1/3, DDDD = 2/3 (Montecchi corrects her D = 1/3, following Cash & Cash 2011)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "p. 20 n. 54",
            "via": "",
            "firstHand": true,
            "text": "DDDD (a.4) must be worth less than 1, so D = 1/6 and DD = 1/3 (Cash & Cash 2011, p. 55): Montecchi withdraws her D = 1/3 of 2009"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 2.5, p. 16 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "DDDD (unique) suggests that five D make 1: D = 1/5"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "The total adds up if D = 1/5"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class E (barley); content: Barley; findspot: C.d.L. room 9; scribe 8"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type III in the typology of Schoep 2002 (single commodity)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 9 (1912 excavations) (Militello, via Younger 2023)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Tablets with grain AB 120 only (single commodity); perhaps also HT 95"
        }
    ]
}],
["HT30", {
    "faces": [
        "HT30"
    ],
    "rank": 15,
    "independentAuthors": 4,
    "independentAuthorsWithMachineLayers": 5,
    "accountingSummary": "A303 (CYP), NI, wine (VIN), oil (OLE+TA), *23M; KI-RO; 13 entries.",
    "typology": {
        "Montecchi 2010": "M/Mb",
        "Schoep 2002 (via Younger)": "Ib",
        "Hogan 2025": "HT30: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "pp. 17, 20",
            "via": "",
            "firstHand": true,
            "text": "Banquet list; format close to PY Ma (with KI-RO)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "pp. 16-17",
            "via": "",
            "firstHand": true,
            "text": "Begins with SI 4 without a heading: continuation of a record begun on a lost tablet. Then two entries, sa-ra2 and ki-ro, with almost the same commodities (wheat, figs, wine, OLE+TA oil, *510, an ox); sa-ra-ra hapax"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "p. 17",
            "via": "",
            "firstHand": true,
            "text": "Fiscal document tied to provisions for a banquet: commodities delivered by or to sa-ra2 and commodities expected but not delivered (ki-ro = deficit); format closer to PY Ma than to the Un tablets"
        },
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "pp. 84, 86",
            "via": "",
            "firstHand": true,
            "text": "Identical pairs of commodities under SA-RA2 and KI-RO: evidence for KI-RO = deficit"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "SA-RA2 and SA-RA-RA perhaps the same word"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Mb: heterogeneous commodities in small quantities (Villa); content: *41/SI, wheat, figs, wine, olive oil, bulls, *510; findspot: Villa room 59; scribe 1 (?)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ib in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Word+fraction entries: they cannot be personnel; on HT 30 and 41 the word probably indicates a commodity; on HT 98 the recto perhaps records wine like the verso; on HT 8 perhaps again A302+67"
        }
    ]
}],
["HT6", {
    "faces": [
        "HT6a",
        "HT6b"
    ],
    "rank": 16,
    "independentAuthors": 4,
    "independentAuthorsWithMachineLayers": 5,
    "accountingSummary": "NI; TE; 15 entries.",
    "typology": {
        "Montecchi 2010": "N/Na",
        "Schoep 2002 (via Younger)": "III",
        "Hogan 2025": "HT6a: Single Named Commodity Inter-Entity Transfer List; HT6b: Single Named Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [
        "D_value"
    ],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2013",
            "pages": "p. 12",
            "via": "",
            "firstHand": true,
            "text": "DD attested (a.3): together with DDDD on HT 115, supports D = 1/6"
        },
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "p. 82",
            "via": "",
            "firstHand": true,
            "text": "KA-PA set against DA-QE-RA in the headings (as on HT 102 and 120): two main rubrics of the Phaistos-Hagia Triada polity, like the two provinces of Pylos; Anatolian etymologies (river / land) declared speculative"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Younger doubts Schoep's type III (single commodity): for him perhaps mixed commodities"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class N (figs), series Na: figs at the head and a list of words (perhaps suppliers); content: Figs; findspot: Villa room 59; scribe 17 (recto e verso rr. 1-3) e 18 (verso rr. 4-6)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type III in the typology of Schoep 2002 (single commodity); for Younger perhaps mixed commodities"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 140",
            "via": "",
            "firstHand": true,
            "text": "Figs (AB 30) in the heading of a section of word+number entries"
        }
    ]
}],
["ZA15", {
    "faces": [
        "ZA15a",
        "ZA15b"
    ],
    "rank": 17,
    "independentAuthors": 4,
    "independentAuthorsWithMachineLayers": 5,
    "accountingSummary": "Wine (VIN, VIN+RA); KU-RO total; 9 entries; KU-RO on face b: VIN 78, VIN+RA 17; the entries are on face a, which our parser does not carry over (face b alone sums 3); balances with the two wine totals of face b (78 and 17) if the sign at the end of a.5 is a divider, not J (Montecchi 2009, pp. 33-34); circular for Schrijver 2014, sect. 2.1.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "III",
        "Hogan 2025": "ZA15b: Transfer List; ZA15a: Single Named Commodity Inter-Entity Transfer List"
    },
    "totals": [
        {
            "face": "ZA15b",
            "marker": "KU-RO",
            "column": "VIN",
            "stated": "78",
            "sum": "3",
            "status": {
                "Younger": "mismatch",
                "Corazza2021": "mismatch",
                "Schrijver2014": "mismatch",
                "Montecchi2013": "mismatch"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        },
        {
            "face": "ZA15b",
            "marker": "KU-RO",
            "column": "VIN+RA",
            "stated": "17",
            "sum": "",
            "status": {
                "Younger": "no-column",
                "Corazza2021": "no-column",
                "Schrijver2014": "no-column",
                "Montecchi2013": "no-column"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        }
    ],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "pp. 33-34",
            "via": "",
            "firstHand": true,
            "text": "The sign at the end of a.5 as a divider and not J (Consani & Negri 1999): in this way the entries on the recto agree with the two wine totals on the verso (78 and 17)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "p. 20",
            "via": "",
            "firstHand": true,
            "text": "SA as an abbreviation in a wine record (a)"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 2.1, pp. 3-4 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "Taking the J sign of a.5 as a divider presupposes that the total is correct, i.e. what is to be proved (Bennett 1980): ZA 15 cannot be used to measure the scribe's accuracy"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "KA-DI here pays the 3 units of VIN owed on ZA 4; reports Schoep 2002, p. 100: the totals of the two groups almost equal (95 1/2 and 95); perhaps the ligatures indicate aroma or age (+SA sesame, +ME honey: his own hypothesis)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type III in the typology of Schoep 2002 (single commodity)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 137",
            "via": "",
            "firstHand": true,
            "text": "The first two sections add up to 95, and the entries of the third (introduced by KU-RO) again to 95: the same wine recorded twice, perhaps by place and by type"
        }
    ]
}],
["HT127", {
    "faces": [
        "HT127a",
        "HT127b"
    ],
    "rank": 18,
    "independentAuthors": 4,
    "independentAuthorsWithMachineLayers": 5,
    "accountingSummary": "*304+PA, *307, persons (VIR+*313c); KU-RO total; 3 entries; KU-RO block on face b with column totals (*307 156, VIR+*313c 24 and others) not itemised on the face; Gurdzhi 2026 reads entries 136 vs total 291 (mismatch); personnel list, total 292 (Uchitel 2002-03, p. 85); the erasure of KI+MU 14 postdates the total (Montecchi 2009, p. 39); 1 of 2 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "B",
        "Schoep 2002 (via Younger)": "Va",
        "Hogan 2025": ""
    },
    "totals": [
        {
            "face": "HT127b",
            "marker": "KU-RO",
            "column": "*307",
            "stated": "156",
            "sum": "",
            "status": {
                "Younger": "no-column",
                "Corazza2021": "no-column",
                "Schrijver2014": "no-column",
                "Montecchi2013": "no-column"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        },
        {
            "face": "HT127b",
            "marker": "KU-RO",
            "column": "KU",
            "stated": "72",
            "sum": "",
            "status": {
                "Younger": "no-column",
                "Corazza2021": "no-column",
                "Schrijver2014": "no-column",
                "Montecchi2013": "no-column"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        },
        {
            "face": "HT127b",
            "marker": "KU-RO",
            "column": "VIR+*313c",
            "stated": "24",
            "sum": "",
            "status": {
                "Younger": "no-column",
                "Corazza2021": "no-column",
                "Schrijver2014": "no-column",
                "Montecchi2013": "no-column"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        },
        {
            "face": "HT127b",
            "marker": "KU-RO",
            "column": "KI+MU",
            "stated": "15",
            "sum": "",
            "status": {
                "Younger": "no-column",
                "Corazza2021": "no-column",
                "Schrijver2014": "no-column",
                "Montecchi2013": "no-column"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        },
        {
            "face": "HT127b",
            "marker": "KU-RO",
            "column": "*301",
            "stated": "11",
            "sum": "",
            "status": {
                "Younger": "no-column",
                "Corazza2021": "no-column",
                "Schrijver2014": "no-column",
                "Montecchi2013": "no-column"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        },
        {
            "face": "HT127b",
            "marker": "KU-RO",
            "column": "none",
            "stated": "292",
            "sum": "0",
            "status": {
                "Younger": "no-entries",
                "Corazza2021": "no-entries",
                "Schrijver2014": "no-entries",
                "Montecchi2013": "no-entries"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        }
    ],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "p. 39",
            "via": "",
            "firstHand": true,
            "text": "The erasure of KI+MU 14 (b.6) is later than the total (b.7): not a calculation error (Consani & Negri 1999)"
        },
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "p. 85",
            "via": "",
            "firstHand": true,
            "text": "List of personnel with VIR+*313c, total 292"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Separates *304+PA as a logogram from DA-*47-KU; three sections, KU-RO 292 includes the erasure"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class B (personnel); content: Personnel; findspot: C.d.L.; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Va in the typology of Schoep 2002 (combined, persons and food)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, exact spot unknown (Militello, via Younger 2023)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 141",
            "via": "",
            "firstHand": true,
            "text": "Here AB 21 (HT 112) and AB 23 (HT 23, 26, 127) do not seem to indicate animals"
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT127b (main column): sum 136 vs written total 291, mismatch."
        }
    ]
}],
["HT1", {
    "faces": [
        "HT1"
    ],
    "rank": 19,
    "independentAuthors": 4,
    "independentAuthorsWithMachineLayers": 5,
    "accountingSummary": "No commodity logogram; KI-RO; 5 entries.",
    "typology": {
        "Montecchi 2010": "V/Vb",
        "Schoep 2002 (via Younger)": "IV",
        "Hogan 2025": "HT1: Single Unnamed Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "p. 84",
            "via": "",
            "firstHand": true,
            "text": "KI-RO in the list would be an error for the name KI-DA-RO, so it does not contradict KI-RO = deficit"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class V (lists of syllabic groups without logograms), series Vb: whole numbers only; content: List of syllabic groups (high numbers and ki-ro); findspot: Villa rooms 4/49/12; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type IV in the typology of Schoep 2002 (persons (?))"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "KU-PA3-NU also occurs on HT 3, 49a, 88, 117a, 122a (twice) and PH(?) 31a; QE-RA2-U also on HT 95a and 95b; in the introduction he says the recurrence may be chance"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Only word+number entries without logograms: lists of personnel (LB parallels in the series of persons)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 147",
            "via": "",
            "firstHand": true,
            "text": "Each records about 500 persons, like single tablets at Knossos and Pylos"
        }
    ]
}],
["HT119", {
    "faces": [
        "HT119"
    ],
    "rank": 20,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 5,
    "accountingSummary": "*327, persons (VIR+[?]); KU-RO total; 9 entries; KU-RO 160 vs sum 159 (-1); balances if the second number of line 1 is 69, not 68 (Montecchi 2009, p. 39; Schrijver 2014, sect. 2.1, p. 3).",
    "typology": {
        "Montecchi 2010": "B/Bj",
        "Schoep 2002 (via Younger)": "IV",
        "Hogan 2025": "HT119: Hybrid Commodity/Entity List"
    },
    "totals": [
        {
            "face": "HT119",
            "marker": "KU-RO",
            "column": "none",
            "stated": "160",
            "sum": "159",
            "status": {
                "Younger": "off<=1",
                "Corazza2021": "off<=1",
                "Schrijver2014": "off<=1",
                "Montecchi2013": "off<=1"
            },
            "gurdzhi2026": "DIFFER: ours 159 vs 160 off<=1; Gurdzhi 158 vs 160 mismatch"
        }
    ],
    "contested": [
        "HT119_reading"
    ],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "p. 39",
            "via": "",
            "firstHand": true,
            "text": "Sum 159 against 160 in GORILA; the count works if the second entry of l. 1 is 69 and not 68"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "p. 16",
            "via": "",
            "firstHand": true,
            "text": "Total tablet: proof that a record could take up several tablets"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "p. 3 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "The total depends on a reading (68 or 69); discrepancy of +1"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "p. 39",
            "via": "",
            "firstHand": true,
            "text": "The total depends on a reading (68 or 69); discrepancy of +1"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 2.1, p. 3 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "159 against 160: perhaps 69 instead of 68 (damaged stroke, Brice) or damage (GORILA, Raison-Pope)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Each unit of *327 (perhaps AES) distributable per pair of VIR; the 10 recurs; sum 159 against KU-RO 160"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class B (personnel), series Bj: VIR/MUL with *327, similar to AES; content: Personnel (and copper/ bronze?); findspot: C.d.L. room 9; scribe 9"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type IV in the typology of Schoep 2002 (persons (?))"
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT119 (main column): sum 158 vs written total 160, mismatch."
        }
    ]
}],
["HT9", {
    "faces": [
        "HT9a",
        "HT9b"
    ],
    "rank": 21,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 5,
    "accountingSummary": "Wine (VIN); KU-RO total, TE; 14 entries; KU-RO 31 3/4 vs sum 31 (-3/4); KU-RO 24 vs sum 24 (exact); on face a the scribe corrected 30 1/2 1/4 to 31 1/2 1/4 and kept the fractions: a real error if J = 1/2 (Montecchi 2009, pp. 32, 37; Schrijver 2014, sect. 2.1-2.2); 1 of 17 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "P/Pa",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": "HT9b: Single Unnamed Commodity Inter-Entity Transfer List; HT9a: Single Named Commodity Inter-Entity Transfer List"
    },
    "totals": [
        {
            "face": "HT9a",
            "marker": "KU-RO",
            "column": "none",
            "stated": "127/4",
            "sum": "31",
            "status": {
                "Younger": "off<=1",
                "Corazza2021": "off<=1",
                "Schrijver2014": "off<=1",
                "Montecchi2013": "off<=1"
            },
            "gurdzhi2026": "agree (same verdict, same numbers)"
        },
        {
            "face": "HT9b",
            "marker": "KU-RO",
            "column": "none",
            "stated": "24",
            "sum": "24",
            "status": {
                "Younger": "exact",
                "Corazza2021": "exact",
                "Schrijver2014": "exact",
                "Montecchi2013": "exact"
            },
            "gurdzhi2026": "agree (same verdict, same numbers)"
        }
    ],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "pp. 32, 37",
            "via": "",
            "firstHand": true,
            "text": "Total corrected from 30 to 31 J E: a real scribal error (discrepancy of 3/4)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "pp. 32, 37",
            "via": "",
            "firstHand": true,
            "text": "The scribe corrected the total 30 J E to 31 J E; with J = 1/2 and E = 1/4 the true sum is 31: the scribe erred, added a unit and did not erase the fractions (Tsipopoulou & Hallager 1996). With J = 1/4 and E = 1/2 the first total would add up (Facchetti 1994)"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 2.1-2.2, pp. 3, 8-9 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "Correct sums on HT 9b; on HT 9a the total 31JE (corrected from 30JE) adds up only with J = 3/4 (Billigmeier): with J = 1/2 the scribe made a mistake. Notes RO2 (= LB *68) in sa-ro2, a variant of sa-ra2"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "*123 perhaps an aromatic; DI-NA-U also occurs on KN Zb 27, perhaps a place known for wine"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class P (wine), series Pa: wine with a final total; content: Wine; findspot: Villa; scribe –"
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT9a (main column): sum 31 vs written total 31.75, near (|diff| <= 1)."
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT9b (main column): sum 24 vs written total 24, exact."
        }
    ]
}],
["HT13", {
    "faces": [
        "HT13"
    ],
    "rank": 22,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 5,
    "accountingSummary": "Wine (VIN); KU-RO total, TE; 6 entries; KU-RO 130 1/2 vs sum 131 (+1/2; exact without the damaged fraction; damaged entries); the 1/2 after RE-ZA 5 may be a break in the clay or a misreading (Montecchi 2009, pp. 38-39); no reading yields 130 1/2 (Schrijver 2014, sect. 2.2.4).",
    "typology": {
        "Montecchi 2010": "P/Pa",
        "Schoep 2002 (via Younger)": "III",
        "Hogan 2025": "HT13: Single Named Commodity Inter-Entity Transfer List"
    },
    "totals": [
        {
            "face": "HT13",
            "marker": "KU-RO",
            "column": "none",
            "stated": "261/2",
            "sum": "131",
            "status": {
                "Younger": "off<=1",
                "Corazza2021": "off<=1",
                "Schrijver2014": "off<=1",
                "Montecchi2013": "off<=1"
            },
            "gurdzhi2026": "agree (same verdict, same numbers)"
        }
    ],
    "contested": [
        "HT13_J"
    ],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "pp. 38-39",
            "via": "",
            "firstHand": true,
            "text": "The J after RE-ZA could be a break"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "pp. 38-39",
            "via": "",
            "firstHand": true,
            "text": "Total 130 + J against 130 + 2J in the GORILA reading; the error may be only apparent: reading 17 + J (Tsipopoulou & Hallager) or a break in the clay instead of the J; autopsy would be needed"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 2.2.4, pp. 9-10 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "No reading (5J or 6JE, 17 or 18) gives 130J under any hypothesis: unusable for the fractions, unless 16J/17J is reread (Hallager)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class P (wine), series Pa: wine with a final total; content: Wine; findspot: Villa room 59; scribe 8"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type III in the typology of Schoep 2002 (single commodity)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 140",
            "via": "",
            "firstHand": true,
            "text": "Wine-only tablets with word+number entries; HT 17 and 19 share format and words"
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT13 (main column): sum 131 vs written total 130.5, near (|diff| <= 1)."
        }
    ]
}],
["HT25", {
    "faces": [
        "HT25a",
        "HT25b"
    ],
    "rank": 23,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 5,
    "accountingSummary": "Persons (VIR+[?]); KU-RO total; 10 entries; KU-RO 16 vs sum 8 (-8; damaged entries; entries carried from the previous face; automatic scope, gap not discussed in the indexed sources); KU-RO 52 vs sum 52 (exact); 6 of 11 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "B/Ba",
        "Schoep 2002 (via Younger)": "Va",
        "Hogan 2025": "HT25a: Entity List"
    },
    "totals": [
        {
            "face": "HT25b",
            "marker": "KU-RO",
            "column": "none",
            "stated": "16",
            "sum": "8",
            "status": {
                "Younger": "mismatch",
                "Corazza2021": "mismatch",
                "Schrijver2014": "mismatch",
                "Montecchi2013": "mismatch"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        },
        {
            "face": "HT25b",
            "marker": "KU-RO",
            "column": "none",
            "stated": "52",
            "sum": "52",
            "status": {
                "Younger": "exact",
                "Corazza2021": "exact",
                "Schrijver2014": "exact",
                "Montecchi2013": "exact"
            },
            "gurdzhi2026": "agree (same verdict, same numbers)"
        }
    ],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Two sections with two separate totals"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class B (personnel), series Ba: VIR/MUL at the head and a list of names (Villa); content: Personnel; findspot: Villa room 59; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Va in the typology of Schoep 2002 (combined, persons and food)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "A word+number section plus a separate section with VIR (AB 100): lists of personnel"
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT25b (main column): sum 52 vs written total 52, exact."
        }
    ]
}],
["HT114", {
    "faces": [
        "HT114a",
        "HT114b"
    ],
    "rank": 24,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 4,
    "accountingSummary": "Grain (GRA), oil (OLE), NI, wine (VIN), *23M; list, no total; 6 entries.",
    "typology": {
        "Montecchi 2010": "M/Mc",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": "HT114a: Multiple-Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "p. 20",
            "via": "",
            "firstHand": true,
            "text": "Banquet list (series Mb/Mc)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "pp. 19-20, 22",
            "via": "",
            "firstHand": true,
            "text": "Pair with HT 121 (same hand, room 9 of the Casa del Lebete, \"set\" 8): ki-ri-ta2 (hapax) and sa-ra2; barley (*120, not wheat), oil, figs, wine, oxen; on the verso SA VIN 9, which with the wine on the recto makes 10 units as on HT 23. A list of food for a banquet and of sacrificial animals"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Contributions for a feast, with an estimate of the number of people"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Mc: agricultural commodities in a regular order (Casa del Lebete); perhaps collected from two administrative cycles; content: Barley, olive oil, figs, wine, bulls; findspot: C.d.L. room 9; scribe 4; very close pair with HT 121 (§ 4)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 9 (1912 excavations) (Militello, via Younger 2023)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2024 (Academia PDF, Introduction)",
            "pages": "§ 6d",
            "via": "",
            "firstHand": true,
            "text": "Reread as a \"Balance Ledger\": KI-RI-TA2 (a.1) a variant of KI-RO, perhaps verbal; side a what is owed, side b what is paid (SA); GRA 10, VINa 10, OLE + NI + BOS 11: proportions 1:1 as on HT 28"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 140",
            "via": "",
            "firstHand": true,
            "text": "HT 114 and 121 (mixed commodities) are very similar in format, commodities and quantities to HT 89 and 100 (personnel plus commodities)"
        }
    ]
}],
["HT116", {
    "faces": [
        "HT116a",
        "HT116b"
    ],
    "rank": 25,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 4,
    "accountingSummary": "Grain (GRA), oil (OLE+DI, OLE+KI, OLE+MI, OLE), olives (OLIV), *304; KU-RO total, TE; 15 entries; KU-RO GRA 100 vs sum 109 (+9; total damaged; entries carried from the previous face; automatic scope, gap not discussed in the indexed sources); KU-RO *304 15 vs sum 15 (exact; entries carried from the previous face); KU-RO OLE 17 vs sum 5 (-12; entries carried from the previous face; automatic scope, gap not discussed in the indexed sources).",
    "typology": {
        "Montecchi 2010": "M/Mc",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": "HT116b: Transfer List; HT116a: Multiple-Commodity Inter-Entity Transfer List"
    },
    "totals": [
        {
            "face": "HT116b",
            "marker": "KU-RO",
            "column": "GRA",
            "stated": "100",
            "sum": "109",
            "status": {
                "Younger": "mismatch",
                "Corazza2021": "mismatch",
                "Schrijver2014": "mismatch",
                "Montecchi2013": "mismatch"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        },
        {
            "face": "HT116b",
            "marker": "KU-RO",
            "column": "*304",
            "stated": "15",
            "sum": "15",
            "status": {
                "Younger": "exact",
                "Corazza2021": "exact",
                "Schrijver2014": "exact",
                "Montecchi2013": "exact"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        },
        {
            "face": "HT116b",
            "marker": "KU-RO",
            "column": "OLE",
            "stated": "17",
            "sum": "5",
            "status": {
                "Younger": "mismatch",
                "Corazza2021": "mismatch",
                "Schrijver2014": "mismatch",
                "Montecchi2013": "mismatch"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        }
    ],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017b",
            "pages": "p. 2",
            "via": "",
            "firstHand": true,
            "text": "Large-scale agricultural production: 100 barley, 17 oil, 5 olives, 15 *304, six entities"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "p. 39",
            "via": "",
            "firstHand": true,
            "text": "Oil total 17 against 18: perhaps the unit of OLE+KI (l. 3) is not counted, oil in deficit if KI abbreviates KI-RO"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Totals with a writing error"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Mc: agricultural commodities in a regular order (Casa del Lebete); perhaps collected from two administrative cycles; content: Barley, olive oil, olives, *304; findspot: C.d.L. room 9; scribe 9"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 9 (1912 excavations) (Militello, via Younger 2023)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 137",
            "via": "",
            "firstHand": true,
            "text": "Side b adds up all the varieties of A302 in a single KU-RO 17: evidence that the variants of A302 are a single commodity"
        }
    ]
}],
["HT131", {
    "faces": [
        "HT131a",
        "HT131b"
    ],
    "rank": 26,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 4,
    "accountingSummary": "NI, grain (GRA), oil (OLE), *304, olives (OLIV), 1 more sign; PO-TO-KU-RO grand total; 7 entries; PO-TO-KU-RO 452 1/2 with no KU-RO preserved (total damaged); Younger 2019 (web entry) reads 452 as a grand total, 79 less than the preserved numbers, summing the other face.",
    "typology": {
        "Montecchi 2010": "M/Mc",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": "HT131a: Transfer List; HT131b: Too fragmentary to make sense of"
    },
    "totals": [
        {
            "face": "HT131b",
            "marker": "PO-TO-KU-RO",
            "column": "none",
            "stated": "905/2",
            "sum": "32",
            "status": {
                "Younger": "mismatch",
                "Corazza2021": "mismatch",
                "Schrijver2014": "mismatch",
                "Montecchi2013": "mismatch"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        }
    ],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "p. 20",
            "via": "",
            "firstHand": true,
            "text": "VIN in ligature with SA (b.3)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "PO-TO-KU-RO 452 = 'grand total', 79 less than the preserved numbers: it added up the numbers on the reverse"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Mc: agricultural commodities in a regular order (Casa del Lebete); perhaps collected from two administrative cycles; content: Figs, barley, olive oil, *304, olives, wine; findspot: C.d.L. room 9; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 9 (1912 excavations) (Militello, via Younger 2023)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 136",
            "via": "",
            "firstHand": true,
            "text": "PO-TO-KU-RO (grand total) appears only here, in contexts where its figure is the sum of the KU-RO totals"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 140",
            "via": "",
            "firstHand": true,
            "text": "Total tablets with figs in large quantities (92 and 400 units)"
        }
    ]
}],
["HT40", {
    "faces": [
        "HT40"
    ],
    "rank": 27,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 4,
    "accountingSummary": "Grain (GRA); KU-RO total, TE; 2 entries; KU-RO at the break, number lost.",
    "typology": {
        "Montecchi 2010": "E/Ea",
        "Schoep 2002 (via Younger)": "II",
        "Hogan 2025": "HT40: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2019 (index/abstract only)",
            "pages": "index/abstract only, no page",
            "via": "",
            "firstHand": true,
            "text": "Total or fair copy (class Ea), among the few non-provisional documents"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "The second KU-RO perhaps an error for KI-RO"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class E (barley), series Ea: barley in large quantities (Villa); possibly summaries; content: Barley; findspot: Villa room 59; scribe 2"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type II in the typology of Schoep 2002 (specialised commodities)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Tablets with grain AB 120 only (single commodity); perhaps also HT 95"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "A single section with one or two very large entries (230-1254 units): total tablets, similar to the harvest tablets of Knossos"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 147",
            "via": "",
            "firstHand": true,
            "text": "The grain entries of these total tablets are comparable to the harvest tablets of Knossos (series E, F); some perhaps measure land"
        }
    ]
}],
["HT121", {
    "faces": [
        "HT121"
    ],
    "rank": 28,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 4,
    "accountingSummary": "Oil (OLE+QE+DI, OLE), grain (GRA), NI, wine (VIN), *23M; list, no total; 6 entries.",
    "typology": {
        "Montecchi 2010": "M/Mc",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": "HT121: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "p. 20",
            "via": "",
            "firstHand": true,
            "text": "Banquet list (series Mb/Mc)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "pp. 20, 22",
            "via": "",
            "firstHand": true,
            "text": "Pair with HT 114: ki-ri-ta2 with a special oil OLE+QE+DI 10, then sa-ra2 with barley, oil, figs, wine, oxen in the same order as on HT 114. A list of food for a banquet and of sacrificial animals"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Twin of HT 114: contributions for a feast; estimates wine and oxen for hundreds of people (his own calculation)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Mc: agricultural commodities in a regular order (Casa del Lebete); perhaps collected from two administrative cycles; content: Barley, olive oil, figs, wine, bulls; findspot: C.d.L. room 9 (?); scribe 4; very close pair with HT 114 (§ 4)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 9 (1912 excavations) (Militello, via Younger 2023)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 140",
            "via": "",
            "firstHand": true,
            "text": "HT 114 and 121 (mixed commodities) are very similar in format, commodities and quantities to HT 89 and 100 (personnel plus commodities)"
        }
    ]
}],
["HT15", {
    "faces": [
        "HT15"
    ],
    "rank": 29,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 4,
    "accountingSummary": "Grain (GRA, GRA+L4+L4); KI-RO; 3 entries.",
    "typology": {
        "Montecchi 2010": "E/Ea",
        "Schoep 2002 (via Younger)": "II",
        "Hogan 2025": "HT15: Single Unnamed Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2019 (index/abstract only)",
            "pages": "index/abstract only, no page",
            "via": "",
            "firstHand": true,
            "text": "Total or fair copy (class Ea), among the few non-provisional documents"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "The quantities are roughly multiples of 57: a hint of an underlying levy system (Schoep 2002, pp. 78-79, 181)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class E (barley), series Ea: barley in large quantities (Villa); possibly summaries; content: Barley, *188; findspot: Villa room 11; scribe 2 (?); very close pair with HT 22 (§ 4)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type II in the typology of Schoep 2002 (specialised commodities)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "A single section with one or two very large entries (230-1254 units): total tablets, similar to the harvest tablets of Knossos"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 147",
            "via": "",
            "firstHand": true,
            "text": "The grain entries of these total tablets are comparable to the harvest tablets of Knossos (series E, F); some perhaps measure land"
        }
    ]
}],
["ZA11", {
    "faces": [
        "ZA11a",
        "ZA11b"
    ],
    "rank": 30,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 4,
    "accountingSummary": "*516, grain (GRA+PA), wine (VIN), olives (OLIV); list, no total; 11 entries; 5 of 10 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": "ZA11a: Transfer List; ZA11b: Multiple-Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2013",
            "pages": "p. 15",
            "via": "",
            "firstHand": true,
            "text": "Compound fraction L L2 (a.4), used by Cash & Cash for the L series in fortieths: for Montecchi not proven"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "p. 1",
            "via": "",
            "firstHand": true,
            "text": "*78 (qe in LB) replaced by *80 (ma) in ZA 11a.2, as in KH 61.2: LB values might not apply unchanged"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Outgoings from DI-DI-KO-RA-MA(-T): small quantities and the transaction sign *516 (against ZA 6, incomings)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "pp. 143-144",
            "via": "",
            "firstHand": true,
            "text": "GRA+03 and OLIV on mixed-commodity tablets of the palace; ZA 6 also has *304 and two wines for 50 units"
        }
    ]
}],
["HT86", {
    "faces": [
        "HT86a",
        "HT86b"
    ],
    "rank": 31,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 4,
    "accountingSummary": "Grain (GRA+K+L, GRA+B); list, no total; 8 entries.",
    "typology": {
        "Montecchi 2010": "E/Ec",
        "Schoep 2002 (via Younger)": "III",
        "Hogan 2025": "HT86a: Single Named Commodity Inter-Entity Transfer List; HT86b: Single Named Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Assessment; double palimpsest (Schoep 2002, pp. 79, 106)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class E (barley), series Ec: barley in fixed round quantities (10 and 20); content: Barley; findspot: C.d.L. room 7; scribe 6; very close pair with HT 95 (§ 4)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type III in the typology of Schoep 2002 (single commodity)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 7 (1904 excavations) (Militello, via Younger 2023)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Tablets with grain AB 120 only (single commodity); perhaps also HT 95"
        }
    ]
}],
["HT91", {
    "faces": [
        "HT91"
    ],
    "rank": 32,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 4,
    "accountingSummary": "*326, grain (GRA), *304, oil (OLE+KI, OLE+U, OLE+MI), olives (OLIV), 2 more signs; list, no total; 11 entries.",
    "typology": {
        "Montecchi 2010": "M/Mc",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": "HT91: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "pp. 5, 15",
            "via": "",
            "firstHand": true,
            "text": "For Schoep 2002 religious offerings; E with oil and a few olives (l. 4)"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 2.7, p. 19 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "One of only two examples of the fraction X (with KH 9); value unknown"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Transaction sign *326 (Schoep 2002, p. 98)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Mc: agricultural commodities in a regular order (Casa del Lebete); perhaps collected from two administrative cycles; content: Barley, *304, olive oil, olives, figs, wine, *38/E; findspot: C.d.L. room 7; scribe 16"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 7 (1904 excavations) (Militello, via Younger 2023)"
        }
    ]
}],
["HT99", {
    "faces": [
        "HT99a",
        "HT99b"
    ],
    "rank": 33,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 4,
    "accountingSummary": "A303 (CYP), NI, wine (VIN), grain (GRA+QE); list, no total; 7 entries.",
    "typology": {
        "Montecchi 2010": "M/Mc",
        "Schoep 2002 (via Younger)": "Va",
        "Hogan 2025": "HT99a: Multiple-Commodity Inter-Entity Transfer List; HT99b: Entity List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "pp. 83, 86",
            "via": "",
            "firstHand": true,
            "text": "A-DU with SA-RA2 in the same position as TE on HT 92 and 133; barley, figs, wine"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Mc: agricultural commodities in a regular order (Casa del Lebete); perhaps collected from two administrative cycles; content: Recto: Wheat, figs, wine, barley. Verso: figs; findspot: C.d.L. room 7; scribe 2"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Va in the typology of Schoep 2002 (combined, persons and food)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 7 (1904 excavations) (Militello, via Younger 2023)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 141",
            "via": "",
            "firstHand": true,
            "text": "The only tablets with A303 and GRA together (HT 99 in the same section, HT 110 at the head of two different sections)"
        }
    ]
}],
["HT105", {
    "faces": [
        "HT105"
    ],
    "rank": 34,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 4,
    "accountingSummary": "Persons (VIR+[?]); list, no total; 2 entries; 1 of 2 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "B/Bb",
        "Schoep 2002 (via Younger)": "IV",
        "Hogan 2025": "HT105: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017b",
            "pages": "p. 2",
            "via": "",
            "firstHand": true,
            "text": "469 persons recorded: large numbers alongside small operations"
        },
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "p. 83",
            "via": "",
            "firstHand": true,
            "text": "KA-PA [ ] VIR 234 against SA-RA2 VIR 235: SA-RA2 perhaps designates Hagia Triada itself, the personnel under the direct control of the palace (hypothesis)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class B (personnel), series Bb: VIR/MUL at the head and a list of names (Casa del Lebete); content: Personnel; findspot: C.d.L. room 7; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type IV in the typology of Schoep 2002 (persons)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 7 (1904 excavations) (Militello, via Younger 2023)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 147",
            "via": "",
            "firstHand": true,
            "text": "Each records about 500 persons, like single tablets at Knossos and Pylos"
        }
    ]
}],
["HT120", {
    "faces": [
        "HT120"
    ],
    "rank": 35,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 4,
    "accountingSummary": "Grain (GRA+K+L, GRA+PA, GRA+B); list, no total; 6 entries.",
    "typology": {
        "Montecchi 2010": "E/Eb",
        "Schoep 2002 (via Younger)": "II",
        "Hogan 2025": "HT120: Multiple-Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2013",
            "pages": "p. 15",
            "via": "",
            "firstHand": true,
            "text": "The compound fraction K L2 (l. 2) shows K > L2: the L series remains undetermined"
        },
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "p. 82",
            "via": "",
            "firstHand": true,
            "text": "List under DA-QE-RA containing toponyms: PA-I-TO (Phaistos) and perhaps DA-ME"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class E (barley), series Eb: syllabic groups with varying quantities of barley, GRA and GRA+PA; content: Barley; findspot: C.d.L. room 9; scribe 6"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type II in the typology of Schoep 2002 (specialised commodities)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Two lists of GRA: from DA-ME (ll. 1-3, total 136 JA) and to DA-U-*49, KI-RE-TA-NA, PA-I-TO (ll. 3-6, total 131 D): almost balanced"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 9 (1912 excavations) (Militello, via Younger 2023)"
        }
    ]
}],
["HT26", {
    "faces": [
        "HT26a",
        "HT26b"
    ],
    "rank": 36,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 4,
    "accountingSummary": "*406VAS+KE, persons (VIR+[?]); list, no total; 9 entries; 1 of 7 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "M",
        "Schoep 2002 (via Younger)": "Vb",
        "Hogan 2025": "HT26a: Single Named Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities); content: Recto: *406VAS +KE, list of syllabic groups. Verso: *406VAS +KE, personnel, syllabic groups, monograms, *308, *188-*86; findspot: Villa room 59; scribe 3"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Vb in the typology of Schoep 2002 (combined, persons and food)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "The numbers of VAS+KE on side a (41, incomplete) and of VAS+KE VIR on side b (37, incomplete) might correspond; *406VAS appears only here"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Personnel (VIR) in one section and common commodities in the others: by format, commodities and quantities, the group closest to a series"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 141",
            "via": "",
            "firstHand": true,
            "text": "Here AB 21 (HT 112) and AB 23 (HT 23, 26, 127) do not seem to indicate animals"
        }
    ]
}],
["HT34", {
    "faces": [
        "HT34"
    ],
    "rank": 37,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 4,
    "accountingSummary": "Grain (GRA); KI-RO; 11 entries.",
    "typology": {
        "Montecchi 2010": "M/Mb",
        "Schoep 2002 (via Younger)": "Ib",
        "Hogan 2025": "HT34: Multiple-Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "pp. 4-6",
            "via": "",
            "firstHand": true,
            "text": "Hundreds of units of barley (*120) and no animal sign: the comparison with the LB banquet lists is weak; SA(?)MUKU 100 (l. 6) is not attested in LB, and reading a BOS ligature in it is speculative. For Schoep 2002 religious offerings"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "p. 5 e n. 7 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "PA3 70 ki-ro 30 out of 100 (Peruzzi apud Killen 1969): 70 delivered, 30 outstanding; the numbers are corrected over erased figures"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "DA-JU perhaps = Mycenaean da-wo; PA3 as an omission"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Mb: heterogeneous commodities in small quantities (Villa); content: Barley, *551, *552, *526/ E+KA, *508, *509, *521 (oxen??), *50/PU (= *508?); findspot: Villa room 59; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ib in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["HT103", {
    "faces": [
        "HT103"
    ],
    "rank": 38,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 4,
    "accountingSummary": "NI; list, no total; 6 entries; 1 of 5 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "N",
        "Schoep 2002 (via Younger)": "III",
        "Hogan 2025": "HT103: Single-Commodity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "KI-RA = 'balance' (Schoep 1994-95, p. 71 n. 60)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class N (figs); content: Figs, *188; findspot: C.d.L. room 7; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type III in the typology of Schoep 2002 (single commodity)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 7 (1904 excavations) (Militello, via Younger 2023)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 140",
            "via": "",
            "firstHand": true,
            "text": "Figs (AB 30) in the heading of a section of word+number entries"
        }
    ]
}],
["HT87", {
    "faces": [
        "HT87"
    ],
    "rank": 39,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 4,
    "accountingSummary": "No commodity logogram; list, no total; 6 entries; 2 of 9 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "V/Va",
        "Schoep 2002 (via Younger)": "IV",
        "Hogan 2025": "HT87: Multiple Entity Heading and Entity List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "p. 87",
            "via": "",
            "firstHand": true,
            "text": "The whole tablet would be a list of missing persons; A-RA-*65 compared with Anatolian arawa- \"free, exempt\" (hypothesis)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class V (lists of syllabic groups without logograms), series Va: only the number 1: lists of persons?; content: List of syllabic groups; findspot: C.d.L. room 7; scribe 9; very close pair with HT 117 (§ 4)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type IV in the typology of Schoep 2002 (persons (?))"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Only word+number entries without logograms: lists of personnel (LB parallels in the series of persons)"
        }
    ]
}],
["HT128", {
    "faces": [
        "HT128a",
        "HT128b"
    ],
    "rank": 40,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 4,
    "accountingSummary": "*326, grain (GRA, GRA+KU, GRA+PA); list, no total; 8 entries; 2 of 6 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "E/Eb",
        "Schoep 2002 (via Younger)": "II",
        "Hogan 2025": "HT128a: Multiple-Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Reports Schoep 2002, p. 108: GRA+PA distributed according to a census of persons"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class E (barley), series Eb: syllabic groups with varying quantities of barley, GRA and GRA+PA; content: Barley; findspot: C.d.L.; scribe 9"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type II in the typology of Schoep 2002 (specialised commodities)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Tablets with grain AB 120 only (single commodity); perhaps also HT 95"
        }
    ]
}],
["PE1", {
    "faces": [
        "PE1"
    ],
    "rank": 41,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 4,
    "accountingSummary": "Persons (VIR+[?]), grain (GRA+PA); list, no total; 4 entries; grain at half the number of persons, supporting J = 1/2 (Schrijver 2014, sect. 2.3.2, pp. 11-12; Tsipopoulou & Hallager 1996, pp. 25-30, via Montecchi 2009); 1 of 3 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": "PE1: Multiple-Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "p. 35",
            "via": "",
            "firstHand": true,
            "text": "1/60 of a unit per day, compared with PY Fn"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 2.3.2, pp. 11-12 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "Barley = half the persons (36/72; 26J/5[3]): supports J = 1/2, with Hallager's restoration"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "Tsipopoulou & Hallager 1996, pp. 25-30 (not checked by us)",
            "via": "Tsipopoulou & Hallager 1996",
            "firstHand": false,
            "text": "1/2 unit of barley per person; J = 1/2 from the 2:1 ratio; VIR 5[3] restored"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Reports Schoep 2002, p. 107: rations of GRA+PA, half a unit per person, twice the monthly ration of women in LB; for Younger persons and food"
        }
    ]
}],
["HT43", {
    "faces": [
        "HT43"
    ],
    "rank": 42,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 4,
    "accountingSummary": "Grain (GRA+PA); list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "E",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": "HT43: Multiple-Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "*342 resembles *118"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class E (barley); content: Barley; findspot: Villa room 59; scribe –"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Tablets with grain AB 120 only (single commodity); perhaps also HT 95"
        }
    ]
}],
["HTZd157+156", {
    "faces": [
        "HTZd157+156"
    ],
    "rank": 43,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "*904; list, no total; 5 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "p. 35",
            "via": "Bennett 1950",
            "firstHand": true,
            "text": "Geometric progression J, E, F, K (K = 1/16)"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "p. 11 (preprint, sect. 2.3.1)",
            "via": "Bennett 1950",
            "firstHand": true,
            "text": "Geometric progression J, E, F, K (K = 1/16)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "p. 35",
            "via": "",
            "firstHand": true,
            "text": "Geometric progression (each term is the previous one plus half of it) identified by Pope 1960: J = 1/2, E = 1/4, F = 1/8, K = 1/16 (?); TA-IA perhaps \"five\" (Olivier)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "p. 27 n. 54",
            "via": "",
            "firstHand": true,
            "text": "The single signs between the figures (*24 twice, *319 twice, syllabograms for GORILA IV) would be dividers; the progression shows a confident abstract calculation"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 2.3.1, p. 11 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "Pope's series consistent only with J = 1/2, E = 1/4, F = 1/8, K = 1/16; perhaps a wall 'ready reckoner' for the administrators (Pope)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Joins HT Zd 157; reports Pope 1960 (progression 1, 1 1/2, 2 1/4, 3 3/8), Olivier 1992 (TA-JA = five), Stieglitz 1978 (musical ratios); *319 as a logogram (Valério)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Forms a single inscription with HT Zd 156 (WI-JA-SU-MA-TI-TI); compared with JA-SU-MA-TU on SY Za 2"
        }
    ]
}],
["ZAZb3", {
    "faces": [
        "ZAZb3"
    ],
    "rank": 44,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "Wine (VIN); list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [
        "ZA_Zb3_capacity"
    ],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "p. 46",
            "via": "",
            "firstHand": true,
            "text": "VIN 32 on a pithos of about 556 L (Christakis 2005): a unit of about 17.4 L, or else the inscription concerns several vessels; pithos inscriptions apply to the first filling, not to the single vessel"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2013",
            "pages": "pp. 18, 22",
            "via": "",
            "firstHand": true,
            "text": "Candidate liquid unit of 17.4 L"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2013",
            "pages": "pp. 18, 22",
            "via": "",
            "firstHand": true,
            "text": "VIN 32 on a pithos of about 556 L gives a unit of about 17.4 L, one of three hypotheses (17.4; 27-28.8 as in LB; 32 = 1/3 of the 96 L dry unit)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "VIN 32: with the Mycenaean unit (28.8 L) 921.6 L; the profile of the pithos (about 170 cm high) gives a little over 1000 L"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 144",
            "via": "",
            "firstHand": true,
            "text": "VIN 32 on the neck of the pithos, with the Mycenaean unit 921.6 L (estimate based on the hypothesis of 28.8 L, p. 137)"
        }
    ]
}],
["HT130", {
    "faces": [
        "HT130"
    ],
    "rank": 45,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "A303 (CYP), NI, wine (VIN); KU-RO total; 4 entries; KU-RO followed by separate totals for SI-CYP 8, NI 6 and VIN 3; the entries are largely lost, so the totals cannot be checked.",
    "typology": {
        "Montecchi 2010": "M",
        "Schoep 2002 (via Younger)": "Vb",
        "Hogan 2025": ""
    },
    "totals": [
        {
            "face": "HT130",
            "marker": "KU-RO",
            "column": "SI-CYP",
            "stated": "8",
            "sum": "",
            "status": {
                "Younger": "no-column",
                "Corazza2021": "no-column",
                "Schrijver2014": "no-column",
                "Montecchi2013": "no-column"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        },
        {
            "face": "HT130",
            "marker": "KU-RO",
            "column": "NI",
            "stated": "6",
            "sum": "",
            "status": {
                "Younger": "no-column",
                "Corazza2021": "no-column",
                "Schrijver2014": "no-column",
                "Montecchi2013": "no-column"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        },
        {
            "face": "HT130",
            "marker": "KU-RO",
            "column": "VIN",
            "stated": "3",
            "sum": "",
            "status": {
                "Younger": "no-column",
                "Corazza2021": "no-column",
                "Schrijver2014": "no-column",
                "Montecchi2013": "no-column"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        }
    ],
    "contested": [],
    "claims": [
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 3-4",
            "via": "",
            "firstHand": true,
            "text": "240 persons; *303 at 1/30?, figs 1/40?"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Three paragraphs; for Younger mixed commodities, not type Vb"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities); content: Wheat, figs, wine; findspot: C.d.L. room 9; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Vb in the typology of Schoep 2002 (combined, persons and food); for Younger mixed commodities"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 9 (1912 excavations) (Militello, via Younger 2023)"
        }
    ]
}],
["KH85", {
    "faces": [
        "KH85"
    ],
    "rank": 46,
    "independentAuthors": 3,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "Oil (OLE+TA), *308, *401+RU, *304, A303 (CYP); list, no total; 3 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "p. 23",
            "via": "",
            "firstHand": true,
            "text": "*401VAS+RU (l. 2): the same measuring vessel as for *304 used for another commodity"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "*304 and *303 written together; with J = 1/2, K = 1/16, D = 1/5 the fractions make 61/80"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 143",
            "via": "",
            "firstHand": true,
            "text": "*304 as an addition to A303"
        }
    ]
}],
["HT11", {
    "faces": [
        "HT11a",
        "HT11b"
    ],
    "rank": 47,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 4,
    "accountingSummary": "No commodity logogram; KU-RO total; 11 entries; KU-RO 10 vs sum 6 (-4; damaged entries); KU-RO 180 vs sum 180 (exact); the KU-RO of face a is a partial total of a record spread over several tablets (Montecchi 2009, pp. 39-40; Montecchi 2012, p. 16); 2 of 10 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "V/Vd",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": "HT11a: Hybrid Commodity/Entity List; HT11b: Multiple-Commodity Inter-Entity Transfer List"
    },
    "totals": [
        {
            "face": "HT11a",
            "marker": "KU-RO",
            "column": "none",
            "stated": "10",
            "sum": "6",
            "status": {
                "Younger": "mismatch",
                "Corazza2021": "mismatch",
                "Schrijver2014": "mismatch",
                "Montecchi2013": "mismatch"
            },
            "gurdzhi2026": "agree (same verdict, same numbers)"
        },
        {
            "face": "HT11b",
            "marker": "KU-RO",
            "column": "none",
            "stated": "180",
            "sum": "180",
            "status": {
                "Younger": "exact",
                "Corazza2021": "exact",
                "Schrijver2014": "exact",
                "Montecchi2013": "exact"
            },
            "gurdzhi2026": "agree (same verdict, same numbers)"
        }
    ],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "pp. 39-40",
            "via": "",
            "firstHand": true,
            "text": "No heading; total 10 against 6 (3 + 2 + 1): a partial total of a record spread over several tablets rather than an error"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "p. 16",
            "via": "",
            "firstHand": true,
            "text": "Total tablet: the KU-RO does not match the surviving entries, so earlier tablets existed (refers to Montecchi 2009, pp. 39-40)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class V (lists of syllabic groups without logograms), series Vd: fixed ratios between numbers: taxation?; content: Recto: list of syllabic groups and single syllabograms. Verso: *77/KA; findspot: Villa room 11; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Two lists separated by a subtotal: the KU-RO of a.3 is probably the total of the first list, whose number (19) went at the start of b.1, now lost; the KU-RO of b.6 adds up only b.2-5 (in 2019: it 'might be' the total)"
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT11a (main column): sum 6 vs written total 10, mismatch."
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT11b (main column): sum 180 vs written total 180, exact."
        }
    ]
}],
["HT104", {
    "faces": [
        "HT104"
    ],
    "rank": 48,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 4,
    "accountingSummary": "No commodity logogram; KU-RO total; 3 entries; KU-RO 95 vs sum 95 (exact); the sum fixes J = 1/2 without corrections (Montecchi 2009, p. 32; Schrijver 2014, sect. 2.2.1).",
    "typology": {
        "Montecchi 2010": "V/Vc",
        "Schoep 2002 (via Younger)": "III",
        "Hogan 2025": "HT104: Single Unnamed Commodity Inter-Entity Transfer List"
    },
    "totals": [
        {
            "face": "HT104",
            "marker": "KU-RO",
            "column": "none",
            "stated": "95",
            "sum": "95",
            "status": {
                "Younger": "exact",
                "Corazza2021": "exact",
                "Schrijver2014": "exact",
                "Montecchi2013": "exact"
            },
            "gurdzhi2026": "agree (same verdict, same numbers)"
        }
    ],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "pp. 32, 34",
            "via": "Bennett 1950",
            "firstHand": true,
            "text": "A sum that fixes J = 1/2"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "p. 4 (preprint)",
            "via": "Bennett 1950",
            "firstHand": true,
            "text": "A sum that fixes J = 1/2"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "p. 32",
            "via": "",
            "firstHand": true,
            "text": "The only tablet that fixes a value without corrections: 45 + J + 20 + J + 29 = 95, so J = 1/2"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 2.2.1, p. 5 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "45J + 20J + 29 = 95: supports J = 1/2; Was and Facchetti (J = 1/4) do not discuss it"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class V (lists of syllabic groups without logograms), series Vc: fractional quantities; content: List of syllabic groups (fraction signs and ku-ro); findspot: C.d.L. room 7; scribe 5"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type III in the typology of Schoep 2002 (single commodity)"
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT104 (main column): sum 95 vs written total 95, exact [damaged]."
        }
    ]
}],
["HT110", {
    "faces": [
        "HT110a",
        "HT110b"
    ],
    "rank": 49,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 4,
    "accountingSummary": "A303 (CYP+E), NI, grain (GRA), *648; KU-RO total; 8 entries; KU-RO 100 vs sum 21 (-79; total damaged); KU-RO NI 75 (column not itemised; total damaged); the total 100 is partial, the record began on another tablet (Montecchi 2009, p. 39).",
    "typology": {
        "Montecchi 2010": "M",
        "Schoep 2002 (via Younger)": "Ic",
        "Hogan 2025": "HT110a: Single-Commodity Transfer List"
    },
    "totals": [
        {
            "face": "HT110a",
            "marker": "KU-RO",
            "column": "none",
            "stated": "100",
            "sum": "21",
            "status": {
                "Younger": "mismatch",
                "Corazza2021": "mismatch",
                "Schrijver2014": "mismatch",
                "Montecchi2013": "mismatch"
            },
            "gurdzhi2026": "agree (same verdict, same numbers)"
        },
        {
            "face": "HT110a",
            "marker": "KU-RO",
            "column": "NI",
            "stated": "75",
            "sum": "",
            "status": {
                "Younger": "no-column",
                "Corazza2021": "no-column",
                "Schrijver2014": "no-column",
                "Montecchi2013": "no-column"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        }
    ],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "p. 39",
            "via": "",
            "firstHand": true,
            "text": "The total 100 (a.3) against a sum of 21: a partial total of a record begun on another tablet"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "p. 16",
            "via": "",
            "firstHand": true,
            "text": "Total tablet: the KU-RO does not match the surviving entries, so earlier tablets existed (refers to Montecchi 2009, pp. 39-40)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities); content: Recto: wheat, figs. Verso: barley, *648VAS , *80/MA, figs, *301; findspot: C.d.L. room 7; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ic in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 7 (1904 excavations) (Militello, via Younger 2023)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 141",
            "via": "",
            "firstHand": true,
            "text": "The only tablets with A303 and GRA together (HT 99 in the same section, HT 110 at the head of two different sections)"
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT110a (main column): sum 21 vs written total 100, mismatch."
        }
    ]
}],
["HT23", {
    "faces": [
        "HT23a",
        "HT23b"
    ],
    "rank": 50,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "A303 (CYP), *308, oil (OLE+NE, OLE+TU, OLE+RI, OLE), wine (VIN); list, no total; 18 entries.",
    "typology": {
        "Montecchi 2010": "M/Mb",
        "Schoep 2002 (via Younger)": "Ib",
        "Hogan 2025": "HT23a: Transfer List; HT23b: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "pp. 14-15",
            "via": "",
            "firstHand": true,
            "text": "List of provisions for a banquet (series Mb), first entry HORD? B (wheat); SA-SA-ME = sesame"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "pp. 14-15",
            "via": "",
            "firstHand": true,
            "text": "ka-na (recto) and ni-ra (verso) as places or recipients; OLE+NE, OLE+TU, OLE+RI as perfumed oils; *308 a staple food (in a fixed ratio with olives on HT 123, Schoep); *508 and *510 perhaps drinks (after wine, 10 units each); sa-sa-me (~ LB sa-sa-ma \"sesame\") and qi-ri-tu-qa perhaps spices, given the minimal quantities (K); MU/BOS on the verso uncertain"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "pp. 22-23",
            "via": "",
            "firstHand": true,
            "text": "The banquet-list reading is doubtful: wine (10 units) and perfumed oil fit, but less than one unit of wheat is too little for a feast, the ox is uncertain and there are too many unknown commodities"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "p. 15",
            "via": "",
            "firstHand": true,
            "text": "E (*38) as an abbreviation for a type of olive oil, perhaps from the pre-Greek word behind LB e-ra-wo (hypothesis)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Mb: heterogeneous commodities in small quantities (Villa); content: Recto: wheat, olive oil, wine, *38/E, *508, *510, *550, *308, *530. Verso: wheat, olive oil, *23/MU/BOS(?), *38/E, *508, *510, *550; findspot: Villa room 11; scribe 9 (?)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ib in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 141",
            "via": "",
            "firstHand": true,
            "text": "Here AB 21 (HT 112) and AB 23 (HT 23, 26, 127) do not seem to indicate animals"
        }
    ]
}],
["HT24", {
    "faces": [
        "HT24a",
        "HT24b"
    ],
    "rank": 51,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "*560; list, no total; 6 entries; 2 of 8 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "O",
        "Schoep 2002 (via Younger)": "Ic",
        "Hogan 2025": "HT24a: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "pp. 42-44",
            "via": "",
            "firstHand": true,
            "text": "Recto: wool in units (31 + J legible); for Hallager 2002 the 45 nodules found nearby = 45 units = the 4.5 talents on the verso (ratio 1:10 as in LB). Montecchi doubts it: on the verso SI+ME and JA+KA are perhaps types of cloth, and only the second entry (KI) can be linked to the wool on the recto. Wool worked in the Villa (loom weights in rooms 27-28)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "p. 14",
            "via": "",
            "firstHand": true,
            "text": "On the verso *118 after SI+ME and JA+KA, perhaps types of cloth; on the recto MA+RU followed by ME, perhaps a smaller weight unit (like PE between LANA and the number in KN Od 1062-1063) or a quality of wool"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "p. 18",
            "via": "",
            "firstHand": true,
            "text": "*118 used as the weight unit L three times on the verso, with unknown monograms"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Linked to the 45 nodules (Schoep 2002, p. 196); KU-PA3-RI-JA read as an adjective"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class O (wool); content: Recto: wool. Verso: wool? cloths?; findspot: Villa, room 26; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ic in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "The 45 nodules found with the tablet all bear the impression of the ring CMS II 6, no. 20 and perhaps accompanied the wool (MA+RU) recorded; perhaps fallen from the upper floor at the destruction"
        }
    ]
}],
["HT28", {
    "faces": [
        "HT28a",
        "HT28b"
    ],
    "rank": 52,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "Grain (GRA+QE, GRA), oil (OLE+U, OLE+KI, OLE+MI, OLE+TU, OLE+DI), NI, wine (VIN), *304; list, no total; 21 entries.",
    "typology": {
        "Montecchi 2010": "M/Mb",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": "HT28b: Multiple-Commodity Inter-Entity Transfer List; HT28a: Multiple-Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "p. 4",
            "via": "",
            "firstHand": true,
            "text": "Series Mb (Villa): probably a record of contributions (compared with LB M and U)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "VIR+KA perhaps women (Godart 1984, p. 125; Schoep 2002, p. 113 n. 81); perhaps load carriers"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Mb: heterogeneous commodities in small quantities (Villa); content: Wheat, olive oil, figs, wine, *304; findspot: Villa room 72; scribe 14"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "The names almost all end in -A, perhaps a feminine ending (added after 2019, consistent with VIR+KA = women)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2024 (Academia PDF, Introduction)",
            "pages": "§ 6d",
            "via": "",
            "firstHand": true,
            "text": "A tablet of the \"Balance Ledger\" type: side a contributions, side b debts (U-MI-NA-SI perhaps \"owes\"); adding up by commodity, VINa + OLE = 44E against GRA + NI + OLE? + *304 = 45 J L2: proportions about 1:1"
        }
    ]
}],
["HT12", {
    "faces": [
        "HT12"
    ],
    "rank": 53,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "Oil (OLE+DI), *304, *560, A303 (CYP+E), NI; list, no total; 9 entries.",
    "typology": {
        "Montecchi 2010": "M/Mb",
        "Schoep 2002 (via Younger)": "Ib",
        "Hogan 2025": "HT12: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "pp. 42-44",
            "via": "",
            "firstHand": true,
            "text": "LANA recorded in talents (*118), not in units; the quantity would imply about 200 sheep, too many for centralised herding"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "p. 14",
            "via": "",
            "firstHand": true,
            "text": "MA+RU (wool) weighed in talents *118 (l. 4): the only case; argues that ME and RE after MA+RU elsewhere are smaller weight units"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "pp. 4-5, 15, 18",
            "via": "",
            "firstHand": true,
            "text": "Series Mb (Villa): records of contributions, compared with the LB M and U series; for Schoep 2002 (pp. 169-170) religious offerings. The only clear attestation of *118 as the weight unit L, with LANA (l. 4); E next to oil (l. 4)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Mb: heterogeneous commodities in small quantities (Villa); content: Olive oil, *304, wool, wheat, figs, *510/511; findspot: Villa room 59; scribe 11"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ib in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "The last entry (word + 50) follows two sections of mixed commodities adding up to 49+: perhaps the total of everything, perhaps 50 of something else"
        }
    ]
}],
["HT92", {
    "faces": [
        "HT92"
    ],
    "rank": 54,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "Grain (GRA), *304; TE; 2 entries.",
    "typology": {
        "Montecchi 2010": "M/Mc",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": "HT92: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2019 (index/abstract only)",
            "pages": "index/abstract only, no page",
            "via": "",
            "firstHand": true,
            "text": "Total or fair copy (class Eb), among the few non-provisional documents"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Mc: agricultural commodities in a regular order (Casa del Lebete); perhaps collected from two administrative cycles; content: Barley, *304; findspot: C.d.L. room 7; scribe 2"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 7 (1904 excavations) (Militello, via Younger 2023)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "A single section with one or two very large entries (230-1254 units): total tablets, similar to the harvest tablets of Knossos"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 147",
            "via": "",
            "firstHand": true,
            "text": "The grain entries of these total tablets are comparable to the harvest tablets of Knossos (series E, F); some perhaps measure land"
        }
    ]
}],
["HT10", {
    "faces": [
        "HT10a",
        "HT10b"
    ],
    "rank": 55,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "No commodity logogram; list, no total; 14 entries.",
    "typology": {
        "Montecchi 2010": "V/Vc",
        "Schoep 2002 (via Younger)": "III",
        "Hogan 2025": "HT10a: Single Unnamed Commodity Inter-Entity Transfer List; HT10b: Single Unnamed Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "p. 40",
            "via": "",
            "firstHand": true,
            "text": "An unstated product distributed to 12 places or persons, heading KU-NI-SU (toponym), no total; correction with U-*325-ZA 4 moved before *301; the hole in the upper edge suggests it was tied to a tablet bearing the ideogram"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Notes the erasure (Schoep 2002, p. 78)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class V (lists of syllabic groups without logograms), series Vc: fractional quantities; content: List of syllabic groups and single syllabograms (with fraction signs); findspot: Villa room 59; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type III in the typology of Schoep 2002 (single commodity)"
        }
    ]
}],
["HT31", {
    "faces": [
        "HT31"
    ],
    "rank": 56,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "*815; list, no total; 8 entries; 2 of 10 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "K",
        "Schoep 2002 (via Younger)": "Ib",
        "Hogan 2025": "HT31: Multiple-Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017b",
            "pages": "p. 2",
            "via": "",
            "firstHand": true,
            "text": "Thousands of vessels: evidence of large-scale activity"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "p. 6",
            "via": "",
            "firstHand": true,
            "text": "For Militello (then in press) a list of vessels for banquets prepared by the central administration"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Storeroom inventory (Schoep 2002, p. 128); reports Monti 2008 (KA-RO = Hurrian 'gold') and the dots discussed by Duhoux 2000-2001"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class K (vessels); content: Vessels; findspot: Villa room 59; scribe 13"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ib or Ic in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["HT133", {
    "faces": [
        "HT133"
    ],
    "rank": 57,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "Grain (GRA+DA); TE; 1 entry.",
    "typology": {
        "Montecchi 2010": "E",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": "HT133: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2019 (index/abstract only)",
            "pages": "index/abstract only, no page",
            "via": "",
            "firstHand": true,
            "text": "Total or fair copy (class Eb), among the few non-provisional documents"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class E (barley); content: Barley; findspot: C.d.L.; scribe –"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Tablets with grain AB 120 only (single commodity); perhaps also HT 95"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 147",
            "via": "",
            "firstHand": true,
            "text": "The grain entries of these total tablets are comparable to the harvest tablets of Knossos (series E, F); some perhaps measure land"
        }
    ]
}],
["ZA10", {
    "faces": [
        "ZA10a",
        "ZA10b"
    ],
    "rank": 58,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "No commodity logogram; list, no total; 21 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": "ZA10a: Entity List; ZA10b: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "SA-MA occurs on HT 6, 10, 52; PA-JA-RE on HT 29 and 88"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 143",
            "via": "",
            "firstHand": true,
            "text": "Recto word+number (totals 7, 10, 106) and verso with one section of commodities"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 144",
            "via": "",
            "firstHand": true,
            "text": "Ten entries under wine b (perhaps vinegar), total 39J"
        }
    ]
}],
["HT95", {
    "faces": [
        "HT95a",
        "HT95b"
    ],
    "rank": 59,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "Grain (GRA); list, no total; 12 entries.",
    "typology": {
        "Montecchi 2010": "E/Ec",
        "Schoep 2002 (via Younger)": "III",
        "Hogan 2025": "HT95a: Single Named Commodity Inter-Entity Transfer List; HT95b: Single Unnamed Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Assessment; double palimpsest (Schoep 2002, pp. 79, 106)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class E (barley), series Ec: barley in fixed round quantities (10 and 20); content: Barley; findspot: C.d.L. room 7; scribe –; very close pair with HT 86 (§ 4)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type III in the typology of Schoep 2002 (single commodity)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 7 (1904 excavations) (Militello, via Younger 2023)"
        }
    ]
}],
["HT96", {
    "faces": [
        "HT96a",
        "HT96b"
    ],
    "rank": 60,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "Grain (GRA), NI, *516, oil (OLE+U); list, no total; 10 entries; 1 of 10 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "M",
        "Schoep 2002 (via Younger)": "Ic",
        "Hogan 2025": "HT96b: Multiple-Commodity Inter-Entity Transfer List; HT96a: Multiple Entity Heading and Entity List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities); content: Barley, figs, olive oil (*317 and *344?); findspot: C.d.L.; scribe 12"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ic in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Links HT 96 (GRA and FIC with I-TI-TI-KU-NI) to the pithos ZA Zb 3 (TI-TI-KU); *123 perhaps = AROM"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 7 (1904 excavations) (Militello, via Younger 2023)"
        }
    ]
}],
["HT97", {
    "faces": [
        "HT97a",
        "HT97b"
    ],
    "rank": 61,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "*307+*387, persons (VIR+KA), *327; list, no total; 13 entries.",
    "typology": {
        "Montecchi 2010": "B/Bj",
        "Schoep 2002 (via Younger)": "III",
        "Hogan 2025": "HT97a: Single-Commodity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "KA-RU a transaction term; *327 = AES (Palaima 1988, p. 326)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class B (personnel), series Bj: VIR/MUL with *327, similar to AES; content: Personnel (and copper/ bronze?); findspot: C.d.L. room 7; scribe 7"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type III in the typology of Schoep 2002 (single commodity)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Side b: the group drawn by GORILA (*31-*332 *704/E) is not in the sign index of GORILA V (p. 197), which cites *332 as isolated (p. 301); *332 occurs only on HT 107.3; asks whether it is a miswritten group"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 7 (1904 excavations) (Militello, via Younger 2023)"
        }
    ]
}],
["HT125", {
    "faces": [
        "HT125a",
        "HT125b"
    ],
    "rank": 62,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "Oil (OLE+KI, OLE+U, OLE+MI, OLE), grain (GRA, GRA+PA, GRA+F), *304, NI; list, no total; 9 entries; 2 of 2 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "M/Mc",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": "HT125a: Transfer List; HT125b: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Side a perhaps outgoings, side b incomings; KI-]RE-TA2 with quantities almost equal to HT 129"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Mc: agricultural commodities in a regular order (Casa del Lebete); perhaps collected from two administrative cycles; content: Olive oil, barley, *304, figs; findspot: C.d.L.; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, exact spot unknown (Militello, via Younger 2023)"
        }
    ]
}],
["HT2", {
    "faces": [
        "HT2"
    ],
    "rank": 63,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "Oil (OLE+U, OLE+A, OLE+E); list, no total; 5 entries; 1 of 2 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "F/Fb",
        "Schoep 2002 (via Younger)": "II",
        "Hogan 2025": "HT2: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "p. 15",
            "via": "",
            "firstHand": true,
            "text": "OLE+E (l. 2): with other attestations, a basis for the hypothesis that E is a type of olive oil"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class F (oil), series Fb: syllabic groups with variants of OLE; content: Olive oil; findspot: Villa rooms 4/49/12; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type II in the typology of Schoep 2002 (specialised commodities)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 140",
            "via": "",
            "firstHand": true,
            "text": "Tablets of A302 (oil) only, with variants in larger quantities and in an almost fixed order"
        }
    ]
}],
["HT36", {
    "faces": [
        "HT36"
    ],
    "rank": 64,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "No commodity logogram; list, no total; 2 entries.",
    "typology": {
        "Montecchi 2010": "E",
        "Schoep 2002 (via Younger)": "III",
        "Hogan 2025": "HT36: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class E (barley); content: Barley; findspot: Villa room 59; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type III in the typology of Schoep 2002 (single commodity)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Tablets with grain AB 120 only (single commodity); perhaps also HT 95"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 147",
            "via": "",
            "firstHand": true,
            "text": "The grain entries of these total tablets are comparable to the harvest tablets of Knossos (series E, F); some perhaps measure land"
        }
    ]
}],
["ZA4", {
    "faces": [
        "ZA4a",
        "ZA4b"
    ],
    "rank": 65,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "Wine (VIN); list, no total; 11 entries; 2 of 9 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "III",
        "Hogan 2025": "ZA4a: Entity List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "KA-DI owes 3 units of VIN (paid on ZA 15); the entries add up to 106; the verso probably records the debts (cf. HT 28, TY 3)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type III in the typology of Schoep 2002 (single commodity)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 143",
            "via": "",
            "firstHand": true,
            "text": "Recto word+number (totals 7, 10, 106) and verso with one section of commodities"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 144",
            "via": "",
            "firstHand": true,
            "text": "A single entry of 104+ units of wine after the word+number section"
        }
    ]
}],
["ZA6", {
    "faces": [
        "ZA6a",
        "ZA6b"
    ],
    "rank": 66,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "Olives (OLIV), grain (GRA+PA), *304, wine (VIN+RA, VIN+KA); list, no total; 12 entries; 6 of 9 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": "ZA6a: Transfer List; ZA6b: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Large whole quantities: incoming commodities (against ZA 11)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "pp. 143-144",
            "via": "",
            "firstHand": true,
            "text": "GRA+03 and OLIV on mixed-commodity tablets of the palace; ZA 6 also has *304 and two wines for 50 units"
        }
    ]
}],
["HT90", {
    "faces": [
        "HT90"
    ],
    "rank": 67,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "Grain (GRA), NI, oil (OLE+DI, OLE+MI), *304; list, no total; 7 entries.",
    "typology": {
        "Montecchi 2010": "M/Mc",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": "HT90: Multiple-Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "I- understood as 'to/towards'"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Mc: agricultural commodities in a regular order (Casa del Lebete); perhaps collected from two administrative cycles; content: Barley, figs, olive oil, *304; findspot: C.d.L. room 7; scribe 2"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 7 (1904 excavations) (Militello, via Younger 2023)"
        }
    ]
}],
["HT108", {
    "faces": [
        "HT108"
    ],
    "rank": 68,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "Persons (VIR+[?]), grain (GRA+H); list, no total; 5 entries; 1 of 4 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "A",
        "Schoep 2002 (via Younger)": "Va",
        "Hogan 2025": "HT108: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class A (personnel and agricultural products); content: Personnel, barley; findspot: C.d.L. room 7; scribe 2"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Va in the typology of Schoep 2002 (combined, persons and food)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 7 (1904 excavations) (Militello, via Younger 2023)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Personnel (VIR) in one section and common commodities in the others: by format, commodities and quantities, the group closest to a series"
        }
    ]
}],
["HT129", {
    "faces": [
        "HT129"
    ],
    "rank": 69,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "Grain (GRA), *304, NI, oil (OLE+DI, OLE+KI, OLE); list, no total; 6 entries.",
    "typology": {
        "Montecchi 2010": "M/Mc",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": "HT129: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "KI-RE-TA2 with quantities almost equal to HT 125"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Mc: agricultural commodities in a regular order (Casa del Lebete); perhaps collected from two administrative cycles; content: Barley, *304, figs, olive oil; findspot: C.d.L. room 9; scribe 16"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 9 (1912 excavations) (Militello, via Younger 2023)"
        }
    ]
}],
["HT132", {
    "faces": [
        "HT132"
    ],
    "rank": 70,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "*904, *22F, *305; list, no total; 3 entries.",
    "typology": {
        "Montecchi 2010": "M/Md",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": "HT132: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "A-SE perhaps a place, QA-RE-TO a hapax and therefore a person: a herdsman with 27 sheep; *319 as a logogram"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Md: fragments with *305 and OVISf; content: Sheep, *319, *305; findspot: C.d.L.; scribe 9"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, exact spot unknown (Militello, via Younger 2023)"
        }
    ]
}],
["ZA1", {
    "faces": [
        "ZA1a",
        "ZA1b"
    ],
    "rank": 71,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "*516, NI, grain (GRA); list, no total; 3 entries; 1 of 2 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": "ZA1a: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017b",
            "pages": "p. 8",
            "via": "",
            "firstHand": true,
            "text": "Found with 554 nodules, a roundel and bronze agricultural tools in House A at Zakros; records 42.5 units of figs and 47 of wheat"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 138",
            "via": "Weingarten",
            "firstHand": false,
            "text": "Found in Hogarth's House A, in the same room as a roundel and 525 uninscribed impressed nodules"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "pp. 143; 149",
            "via": "",
            "firstHand": true,
            "text": "Total tablet: 47 GRA and 42J figs, perhaps referring to the stores of House A, whose nodules and roundel would record incomings or outgoings"
        }
    ]
}],
["HT14", {
    "faces": [
        "HT14"
    ],
    "rank": 72,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "Grain (GRA), oil (OLE+MI, OLE+DI), *304, olives (OLIV); TE; 10 entries.",
    "typology": {
        "Montecchi 2010": "M/Ma",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": "HT14: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Ratio of 1:5 between OLE/*304 and GRA"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Ma: barley, oil, *304, olives or figs, wine in a fixed order (Villa); content: Barley, olive oil, *304, olives; findspot: Villa room 59; scribe –; very close pair with HT 21 (§ 4)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["HT17", {
    "faces": [
        "HT17"
    ],
    "rank": 73,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "Wine (VIN); TE; 3 entries.",
    "typology": {
        "Montecchi 2010": "P/Pb",
        "Schoep 2002 (via Younger)": "III",
        "Hogan 2025": "HT17: Single-Commodity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class P (wine), series Pb: wine, room 59, two words in common; content: Wine; findspot: Villa room 59; scribe –; very close pair with HT 19 (§ 4)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type III in the typology of Schoep 2002 (single commodity)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 140",
            "via": "",
            "firstHand": true,
            "text": "Wine-only tablets with word+number entries; HT 17 and 19 share format and words"
        }
    ]
}],
["HT19", {
    "faces": [
        "HT19"
    ],
    "rank": 74,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "Wine (VIN); TE; 3 entries.",
    "typology": {
        "Montecchi 2010": "P/Pb",
        "Schoep 2002 (via Younger)": "III",
        "Hogan 2025": "HT19: Single-Commodity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class P (wine), series Pb: wine, room 59, two words in common; content: Wine; findspot: Villa room 59; scribe –; very close pair with HT 17 (§ 4)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type III in the typology of Schoep 2002 (single commodity)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 140",
            "via": "",
            "firstHand": true,
            "text": "Wine-only tablets with word+number entries; HT 17 and 19 share format and words"
        }
    ]
}],
["HT20", {
    "faces": [
        "HT20"
    ],
    "rank": 75,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "*21M; list, no total; 6 entries.",
    "typology": {
        "Montecchi 2010": "L/La",
        "Schoep 2002 (via Younger)": "Ic",
        "Hogan 2025": "HT20: Single Unnamed Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "p. 83",
            "via": "",
            "firstHand": true,
            "text": "QE-KU-RE DI next to the loom sign; DI perhaps an abbreviation for textile workers"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class L (textiles), series La: textiles: F, TELA, *188+KU in fractional quantities; content: Mix: cloth, *07/DI, he-goat? , *188‘KU’; findspot: Villa room 59; scribe 10; very close pair with HT 16 (§ 4)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ic in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["HT29", {
    "faces": [
        "HT29"
    ],
    "rank": 76,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "No commodity logogram; list, no total; 7 entries; 2 of 7 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "V/Vb",
        "Schoep 2002 (via Younger)": "IV",
        "Hogan 2025": "HT29: Entity List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class V (lists of syllabic groups without logograms), series Vb: whole numbers only; content: List of syllabic groups; findspot: Villa room 59; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type IV in the typology of Schoep 2002 (persons (?))"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Only word+number entries without logograms: lists of personnel (LB parallels in the series of persons)"
        }
    ]
}],
["HT42+59", {
    "faces": [
        "HT42+59"
    ],
    "rank": 77,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "Oil (OLE+KI, OLE+U, OLE, OLE+MI); TE; 6 entries; 2 of 3 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "F/Fb",
        "Schoep 2002 (via Younger)": "II",
        "Hogan 2025": "HT42+59: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class F (oil), series Fb: syllabic groups with variants of OLE; findspot: Villa room 59; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type II in the typology of Schoep 2002 (specialised commodities)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 140",
            "via": "",
            "firstHand": true,
            "text": "Tablets of A302 (oil) only, with variants in larger quantities and in an almost fixed order"
        }
    ]
}],
["HT44", {
    "faces": [
        "HT44a",
        "HT44b"
    ],
    "rank": 78,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "Grain (GRA), oil (OLE+KI, OLE+U, OLE+RA), olives (OLIV), NI, wine (VIN); list, no total; 7 entries; 1 of 2 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "M/Ma",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": "HT44a: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "I-QA-*118 also occurs on HT 131 with almost the same commodities"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Ma: barley, oil, *304, olives or figs, wine in a fixed order (Villa); content: Barley, olive oil, olives, figs and wine; findspot: Villa room 59; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH11", {
    "faces": [
        "KH11"
    ],
    "rank": 79,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "A303 (CYP, CYP+E), wine (VIN), *306, NI; list, no total; 13 entries; 1 of 5 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": "KH11: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 4, p. 30 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "*303 in the quantity KL2 (1/16 + 1/24): the minimal rations of Khania, different from those of HT"
        },
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "p. 83",
            "via": "",
            "firstHand": true,
            "text": "*306 with *303: counted persons against commodities, a context similar to HT 94a"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["ZA8", {
    "faces": [
        "ZA8"
    ],
    "rank": 80,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "NI; list, no total; 7 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "III",
        "Hogan 2025": "ZA8: Single Named Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 2.5, p. 16 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "BB attested: at Zakros 1/3 = BB, because H exists only at Hagia Triada and Phaistos"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Numbers and fractions make almost 13 (12 + 59/60) with B = 1/3 and D = 1/5"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type III in the typology of Schoep 2002 (single commodity)"
        }
    ]
}],
["HT39", {
    "faces": [
        "HT39"
    ],
    "rank": 81,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "*414+A; KU-RO total; 3 entries; KU-RO *414+A 100 (column not itemised; total damaged); KU-RO KU+[ ] 2 (column sign damaged, not checkable); 3 of 4 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "K",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": "HT39: Entity List"
    },
    "totals": [
        {
            "face": "HT39",
            "marker": "KU-RO",
            "column": "*414+A",
            "stated": "100",
            "sum": "",
            "status": {
                "Younger": "no-column",
                "Corazza2021": "no-column",
                "Schrijver2014": "no-column",
                "Montecchi2013": "no-column"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        },
        {
            "face": "HT39",
            "marker": "KU-RO",
            "column": "KU+[ ]",
            "stated": "2",
            "sum": "",
            "status": {
                "Younger": "damaged-column",
                "Corazza2021": "damaged-column",
                "Schrijver2014": "damaged-column",
                "Montecchi2013": "damaged-column"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        }
    ],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "*407VAS+A as an acrophonic vessel name (Perna 2003)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class K (vessels); content: Vessels; findspot: Villa room 59; scribe 13"
        }
    ]
}],
["ZA20", {
    "faces": [
        "ZA20"
    ],
    "rank": 82,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 3,
    "accountingSummary": "No commodity logogram; KU-RA; 6 entries; 1 of 5 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": "ZA20: Entity List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "*123 perhaps = Linear B AROM (herbs, spices)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 143, n. 36",
            "via": "",
            "firstHand": true,
            "text": "Only word+number entries (perhaps personnel), totals 61 and 156+ (or 130 on ZA 20)"
        }
    ]
}],
["HT38", {
    "faces": [
        "HT38"
    ],
    "rank": 83,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "Goats (CAP), cloth (TELA+KU, TELA+*312); list, no total; 6 entries.",
    "typology": {
        "Montecchi 2010": "M/Mb",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "p. 14",
            "via": "",
            "firstHand": true,
            "text": "KA+A weighed with *118 (l. 3), one of the three Villa tablets with *118 as a weight unit"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "pp. 18-19",
            "via": "",
            "firstHand": true,
            "text": "Banquet list (series Mb/Mc)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "pp. 17-18",
            "via": "",
            "firstHand": true,
            "text": "Conical vessel *403VAS with the name da-ro-pa written above it, a pig, three sheep, 3 L (talents) of the product KAA (hapax, weighed), TELA+KU 2 and TELA+ZO? 1 (two types of cloth)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "pp. 18-19",
            "via": "",
            "firstHand": true,
            "text": "Agrees with Militello on the banquet purpose, but not on KAA as a raw material for textiles (that would need LANA); the footed vessel looks like tableware rather than a cooking pot, perhaps a luxury object offered"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Mb: heterogeneous commodities in small quantities (Villa); content: Vessels, pigs, sheep, textiles, *554; findspot: Villa room 59; scribe 8"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "pp. 141; 148",
            "via": "",
            "firstHand": true,
            "text": "Three sheep and a pig recorded with a vessel and two types of cloth"
        }
    ]
}],
["HT22", {
    "faces": [
        "HT22"
    ],
    "rank": 84,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "Grain (GRA+L2), *330+DA; list, no total; 2 entries.",
    "typology": {
        "Montecchi 2010": "E/Ea",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2019 (index/abstract only)",
            "pages": "index/abstract only, no page",
            "via": "",
            "firstHand": true,
            "text": "Total or fair copy (class Ea), among the few non-provisional documents"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "p. 16",
            "via": "",
            "firstHand": true,
            "text": "Total tablet: proof that a record could take up several tablets"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class E (barley), series Ea: barley in large quantities (Villa); possibly summaries; content: Barley, *643; findspot: Villa room 11; scribe 2 (?); very close pair with HT 15 (§ 4)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "A single section with one or two very large entries (230-1254 units): total tablets, similar to the harvest tablets of Knossos"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 147",
            "via": "",
            "firstHand": true,
            "text": "The grain entries of these total tablets are comparable to the harvest tablets of Knossos (series E, F); some perhaps measure land"
        }
    ]
}],
["MA10", {
    "faces": [
        "MA10a",
        "MA10b",
        "MA10c",
        "MA10d"
    ],
    "rank": 85,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "*413+SU, *412+E, *659, *405+Ω, *402+A, 2 more signs; list, no total; 9 entries; 2 of 2 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "pp. 29-30",
            "via": "",
            "firstHand": true,
            "text": "Vessels with the fraction signs E, F and W on the belly: perhaps their capacity"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2013",
            "pages": "pp. 16-17, 22",
            "via": "",
            "firstHand": true,
            "text": "Bar of hieroglyphic type written in Linear A (MM III), a record of probably metal vessels with syllabograms (SU, A, TI) and fractions inside the ideograms: E in three jugs *412, F in two *412 and in *414, W (the only attestation in the corpus) in *405. The fractions inside the vessels indicate capacity; capacities calculated with units of 17.4, 28.8 or 32 L"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "pp. 21-22",
            "via": "",
            "firstHand": true,
            "text": "Linear A bar (MM III) with five types of probably metal tableware, counted from 1 to 4; the fractions inside the ideograms give the capacity relative to the largest vessel of each type, not to an absolute unit. In 10b.1 *405 contains a fraction unique in Linear A, more common in Hieroglyphic"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Bar larger than the Hieroglyphic ones; the fractions in the vessels more probably indicate weight (metal vessels) than capacity"
        }
    ]
}],
["HT93", {
    "faces": [
        "HT93a",
        "HT93b"
    ],
    "rank": 86,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "*343, persons (VIR+[?]); KI-RO; 15 entries; 3 of 16 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "E/Eb",
        "Schoep 2002 (via Younger)": "II",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Four lists; KA indicates the containers as a whole"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class E (barley), series Eb: syllabic groups with varying quantities of barley, GRA and GRA+PA; content: Barley (*406VAS and *343?); findspot: C.d.L. room 7; scribe 5; very close pair with HT 102 (§ 4)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type II in the typology of Schoep 2002 (specialised commodities)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 7 (1904 excavations) (Militello, via Younger 2023)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2024 (Academia PDF, Introduction)",
            "pages": "§ 14",
            "via": "",
            "firstHand": true,
            "text": "Total ]165H against entries adding up to 161 3/4 F H: 3F are missing (if F = 1/8), from an entry lost in a.9 or b.1. In the HTtexts entry (2024 PDF, note to b.1) the discrepancy is instead given as 4 1/4 F: Younger's two figures do not agree"
        }
    ]
}],
["HT45", {
    "faces": [
        "HT45a",
        "HT45b"
    ],
    "rank": 87,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "*305, *318; list, no total; 11 entries.",
    "typology": {
        "Montecchi 2010": "U/Ua",
        "Schoep 2002 (via Younger)": "Ib",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2013",
            "pages": "p. 12",
            "via": "",
            "firstHand": true,
            "text": "DD attested (b.1): together with DDDD on HT 115, supports D = 1/6"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "To be compared with HT 93"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class U (unidentified logograms), series Ua: fragments with *305; content: Recto: *305? Verso: *305, *509, *81/KU; findspot: Villa room 59; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ib in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["PH(?)31", {
    "faces": [
        "PH(?)31a",
        "PH(?)31b"
    ],
    "rank": 88,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "*21M, *22F, *21F, *22M; KU-RO total; 12 entries; KU-RO CAPm+KU 1 vs sum 1 (exact; damaged entries); KU-RO *21M 5 vs sum 1 (-4; damaged entries; automatic scope, gap not discussed in the indexed sources); KU-RO *21F 3 (column not itemised; total damaged); 3 of 10 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "C",
        "Schoep 2002 (via Younger)": "II",
        "Hogan 2025": ""
    },
    "totals": [
        {
            "face": "PH(?)31a",
            "marker": "KU-RO",
            "column": "CAPm+KU",
            "stated": "1",
            "sum": "1",
            "status": {
                "Younger": "exact",
                "Corazza2021": "exact",
                "Schrijver2014": "exact",
                "Montecchi2013": "exact"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        },
        {
            "face": "PH(?)31a",
            "marker": "KU-RO",
            "column": "*21M",
            "stated": "5",
            "sum": "1",
            "status": {
                "Younger": "mismatch",
                "Corazza2021": "mismatch",
                "Schrijver2014": "mismatch",
                "Montecchi2013": "mismatch"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        },
        {
            "face": "PH(?)31a",
            "marker": "KU-RO",
            "column": "*21F",
            "stated": "3",
            "sum": "",
            "status": {
                "Younger": "no-column",
                "Corazza2021": "no-column",
                "Schrijver2014": "no-column",
                "Montecchi2013": "no-column"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        }
    ],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "p. 6",
            "via": "",
            "firstHand": true,
            "text": "For Militello (then in press) a list of animals to be slaughtered for a banquet"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Probably from Hagia Triada (Schoep 2002, p. 121 n. 114); KU-RO adds up the animals on both sides, so side b is the recto; SUS+SI perhaps OVISm+SI; reconstructs the totals (CAPm 2, CAPf 8); names repeated on HT tablets"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class C (livestock); findspot: –; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type II in the typology of Schoep 2002 (specialised commodities)"
        }
    ]
}],
["HT41", {
    "faces": [
        "HT41a",
        "HT41b"
    ],
    "rank": 89,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "*305, *304; list, no total; 4 entries; 1 of 3 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "U",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2013",
            "pages": "p. 12",
            "via": "",
            "firstHand": true,
            "text": "DD attested (a.4): together with DDDD on HT 115, supports D = 1/6"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class U (unidentified logograms); content: *304 (and other not recognizable commodities?); findspot: Villa room 59; scribe 15"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Word+fraction entries: they cannot be personnel; on HT 30 and 41 the word probably indicates a commodity; on HT 98 the recto perhaps records wine like the verso; on HT 8 perhaps again A302+67"
        }
    ]
}],
["HTWc3017", {
    "faces": [
        "HTWc3017"
    ],
    "rank": 90,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "A303 (CYP+D), *304+PA; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "p. 83",
            "via": "",
            "firstHand": true,
            "text": "QA-KU-RE DI followed by *306: *306 as an indication of gender"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "DI and *306 may both be logograms, not necessarily DI-*306"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "The 5 units of *625 correspond to the 5 units of *303 on HT 94: SA-RA2 on HT 94a.3 would be Hagia Triada itself (Younger's proposal)"
        }
    ]
}],
["MAWc<5>", {
    "faces": [
        "MAWc<5>"
    ],
    "rank": 91,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "Grain (GRA+E); list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "p. 35",
            "via": "",
            "firstHand": true,
            "text": "Roundel with a single impression and *120+E 4: for Schoep 2002 evidence for E = 1/4 (4 × E = 1 impression); for Montecchi the inscription gives the quantity of each transaction (4 E measures of barley)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "p. 26",
            "via": "",
            "firstHand": true,
            "text": "Fractions appear on roundels when counting impressions is no longer enough (fractional quantities)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "GRA+E 4: perhaps a shipment of one unit of grain in four containers of 1/4, under a single responsible person (one impression)"
        }
    ]
}],
["PH8", {
    "faces": [
        "PH8a",
        "PH8b"
    ],
    "rank": 92,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "*416+L2, persons (VIR+[?]), *304, *418+L2, *316, 1 more sign; list, no total; 5 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "p. 30",
            "via": "",
            "firstHand": true,
            "text": "Situla and perhaps bull's-head rhyton with the fraction L2: capacity or, more probably, weight (metal vessels?)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2013",
            "pages": "p. 18",
            "via": "",
            "firstHand": true,
            "text": "*417VAS (metal bucket or basket, also on KH Wc 2006 and 2007) and bull's head *418 (perhaps a rhyton) with L2 below: capacity or weight; weaker evidence than MA 10 because it is a fragment of a mixed record and the fractions stand below, not inside"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "*417VAS a two-handled basket like those of Xeste 3; fractions perhaps the weight of metal vessels"
        }
    ]
}],
["HT61", {
    "faces": [
        "HT61"
    ],
    "rank": 93,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "Grain (GRA+KU); list, no total; 1 entry; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "E",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class E (barley); content: Barley (possibly along with other commodities not preserved); findspot: Villa room 59; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Villa, storeroom 59 (Militello, via Younger 2023)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Tablets with grain AB 120 only (single commodity); perhaps also HT 95"
        }
    ]
}],
["HT112", {
    "faces": [
        "HT112a",
        "HT112b"
    ],
    "rank": 94,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "*21F, A303 (CYP); list, no total; 1 entry; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "G",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class G (wheat (*303)); content: Wheat (possibly along with other commodities not preserved); findspot: C.d.L. room 7; scribe 9"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, room 7 (1904 excavations) (Militello, via Younger 2023)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 141",
            "via": "",
            "firstHand": true,
            "text": "Here AB 21 (HT 112) and AB 23 (HT 23, 26, 127) do not seem to indicate animals"
        }
    ]
}],
["HT140", {
    "faces": [
        "HT140"
    ],
    "rank": 95,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "Oil (OLE+KI, OLE+U); list, no total; 11 entries; 1 of 6 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "F",
        "Schoep 2002 (via Younger)": "II",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Two alternating columns OLE+U and KA; proposes to separate [•]-SI-*118 from KA; KA-PA a transaction term totalling 6 1/2"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class F (oil); content: Olive oil, *77/KA; findspot: C.d.L.; scribe 12"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type II in the typology of Schoep 2002 (specialised commodities)"
        }
    ]
}],
["KH61", {
    "faces": [
        "KH61"
    ],
    "rank": 96,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "Oil (OLE+TA), A303 (CYP), grain (GRA); list, no total; 5 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "p. 1",
            "via": "",
            "firstHand": true,
            "text": "*78 (qe in LB) replaced by *80 (ma) in l. 2, as in ZA 11a.2: a confusion of sound or only of shape (circle against triangle); a warning to be careful in using LB values"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 142",
            "via": "",
            "firstHand": true,
            "text": "The only cases at Khania with A303 and GRA together; A303 in equal or greater quantity"
        }
    ]
}],
["KH81", {
    "faces": [
        "KH81"
    ],
    "rank": 97,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "No commodity logogram; list, no total; 2 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "l. 2: one of the few attestations of 1000 (cf. MA 9)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 143",
            "via": "",
            "firstHand": true,
            "text": "Animals in single units: KH 6 a goat and a bull, KH 81 perhaps a goat, KH 87 a bull"
        }
    ]
}],
["HT3", {
    "faces": [
        "HT3"
    ],
    "rank": 98,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "No commodity logogram; list, no total; 7 entries; 5 of 6 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "V/Vb",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class V (lists of syllabic groups without logograms), series Vb: whole numbers only; content: List of syllabic groups and single syllabograms; findspot: Villa rooms 4/49/12; scribe –"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Only word+number entries without logograms: lists of personnel (LB parallels in the series of persons)"
        }
    ]
}],
["HT4", {
    "faces": [
        "HT4"
    ],
    "rank": 99,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "No commodity logogram; list, no total; 2 entries; 4 of 4 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "V/Vb",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class V (lists of syllabic groups without logograms), series Vb: whole numbers only; content: List of syllabic groups; findspot: Villa rooms 4/49/12; scribe –"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Only word+number entries without logograms: lists of personnel (LB parallels in the series of persons)"
        }
    ]
}],
["HT5", {
    "faces": [
        "HT5"
    ],
    "rank": 100,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "*307; list, no total; 2 entries; 2 of 2 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "V/Vb",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class V (lists of syllabic groups without logograms), series Vb: whole numbers only; content: List of syllabic groups; findspot: Villa rooms 4/49/12; scribe 1 (?)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Only word+number entries without logograms: lists of personnel (LB parallels in the series of persons)"
        }
    ]
}],
["HT52", {
    "faces": [
        "HT52a",
        "HT52b"
    ],
    "rank": 101,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "Grain (GRA); TE; 2 entries; 1 of 2 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "E/Ea",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class E (barley), series Ea: barley in large quantities (Villa); possibly summaries; content: Barley; findspot: Villa room 72; scribe –"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 147",
            "via": "",
            "firstHand": true,
            "text": "The grain entries of these total tablets are comparable to the harvest tablets of Knossos (series E, F); some perhaps measure land"
        }
    ]
}],
["HT64", {
    "faces": [
        "HT64"
    ],
    "rank": 102,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "*21M; list, no total; 3 entries; 2 of 2 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "C",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class C (livestock); content: He-goat? (very fragmentary); findspot: Villa room 72; scribe –"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 141",
            "via": "",
            "firstHand": true,
            "text": "The goat sign identified provisionally"
        }
    ]
}],
["HT67", {
    "faces": [
        "HT67"
    ],
    "rank": 103,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "NI; KU-RO total, TE; 0 entries; KU-RO 420 (entries lost); KU-RO TE 400 (column not itemised; total damaged).",
    "typology": {
        "Montecchi 2010": "N/Na",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [
        {
            "face": "HT67",
            "marker": "KU-RO",
            "column": "none",
            "stated": "420",
            "sum": "0",
            "status": {
                "Younger": "no-entries",
                "Corazza2021": "no-entries",
                "Schrijver2014": "no-entries",
                "Montecchi2013": "no-entries"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        },
        {
            "face": "HT67",
            "marker": "KU-RO",
            "column": "TE",
            "stated": "400",
            "sum": "",
            "status": {
                "Younger": "no-column",
                "Corazza2021": "no-column",
                "Schrijver2014": "no-column",
                "Montecchi2013": "no-column"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        }
    ],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class N (figs), series Na: figs at the head and a list of words (perhaps suppliers); content: Figs; findspot: Villa room 59; scribe –"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 140",
            "via": "",
            "firstHand": true,
            "text": "Total tablets with figs in large quantities (92 and 400 units)"
        }
    ]
}],
["HT70", {
    "faces": [
        "HT70"
    ],
    "rank": 104,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "NI; TE; 3 entries; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "N/Na",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class N (figs), series Na: figs at the head and a list of words (perhaps suppliers); content: Figs; findspot: Villa room 59; scribe –"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 140",
            "via": "",
            "firstHand": true,
            "text": "Figs (AB 30) in the heading of a section of word+number entries"
        }
    ]
}],
["HT98", {
    "faces": [
        "HT98a",
        "HT98b"
    ],
    "rank": 105,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "Wine (VIN); list, no total; 9 entries.",
    "typology": {
        "Montecchi 2010": "P",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class P (wine); content: Recto: syllabic groups followed by fractional quantities. Verso: wine; findspot: C.d.L. room 7; scribe –"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 139",
            "via": "",
            "firstHand": true,
            "text": "Word+fraction entries: they cannot be personnel; on HT 30 and 41 the word probably indicates a commodity; on HT 98 the recto perhaps records wine like the verso; on HT 8 perhaps again A302+67"
        }
    ]
}],
["KHWc2006", {
    "faces": [
        "KHWc2006"
    ],
    "rank": 106,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "No commodity logogram; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2013",
            "pages": "p. 18",
            "via": "",
            "firstHand": true,
            "text": "Roundel with the ideogram *417VAS (bucket or basket)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "*417VAS is a basket like those of the saffron gatherers of Xeste 3 (Akrotiri)"
        }
    ]
}],
["KN1", {
    "faces": [
        "KN1a",
        "KN1b"
    ],
    "rank": 107,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "No commodity logogram; list, no total; 2 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017b",
            "pages": "p. 8",
            "via": "",
            "firstHand": true,
            "text": "The only tablet from the Temple Repositories deposit (MM III or LM IA), with 7 roundels and about 80 sealings"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "List of deficits (?); the 105 written with ten tens and five units"
        }
    ]
}],
["TY2", {
    "faces": [
        "TY2"
    ],
    "rank": 108,
    "independentAuthors": 2,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "*309, persons (VIR+[?]), *309B; list, no total; 11 entries; 4 of 10 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017b",
            "pages": "p. 2",
            "via": "",
            "firstHand": true,
            "text": "Thousands of an unclear commodity"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "The numbers add up to 1497"
        }
    ]
}],
["HT33", {
    "faces": [
        "HT33"
    ],
    "rank": 109,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "*401+*304, *305, *341+PI; list, no total; 7 entries.",
    "typology": {
        "Montecchi 2010": "M/Mb",
        "Schoep 2002 (via Younger)": "Ib",
        "Hogan 2025": "HT33: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2013",
            "pages": "p. 15",
            "via": "",
            "firstHand": true,
            "text": "Compound fraction L2 L4 (l. 2), used by Cash & Cash to derive the L series in fortieths (L = 9/40, L2 = 3/20...): for Montecchi not proven"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "p. 21",
            "via": "",
            "firstHand": true,
            "text": "*401VAS+*304: a measuring vessel for *304"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "p. 4",
            "via": "",
            "firstHand": true,
            "text": "Series Mb (Villa): probably a record of contributions (compared with LB M and U)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Mb: heterogeneous commodities in small quantities (Villa); content: *305, *322+39, *401VAS +*304, *508, *509, *526 *537, *552; findspot: Villa room 59; scribe 1; very close pair with HT 32 (§ 4)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ib in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["TY3", {
    "faces": [
        "TY3a",
        "TY3b"
    ],
    "rank": 110,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "Oil (OLE+KI, OLE+U, OLE+QIf, OLE+MI, OLE+KI+U, OLE+KI+ME, OLE, OLE+TU, OLE+NE), olives (OLIV); list, no total; 20 entries; 5 of 9 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": "TY3b: Transfer List; TY3a: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Preserved numbers 173 JJJ E D; layout compared with MI 2 (Brice)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2024 (Academia PDF, Introduction)",
            "pages": "§ 6d",
            "via": "",
            "firstHand": true,
            "text": "KI-RI-SI (b.1) as a verbal variant of KI-RO (debt)"
        }
    ]
}],
["HT7", {
    "faces": [
        "HT7a",
        "HT7b"
    ],
    "rank": 111,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "Persons (VIR+[?]); list, no total; 7 entries.",
    "typology": {
        "Montecchi 2010": "B/Ba",
        "Schoep 2002 (via Younger)": "III",
        "Hogan 2025": "HT7b: Single Named Commodity Inter-Entity Transfer List; HT7a: Single Named Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class B (personnel), series Ba: VIR/MUL at the head and a list of names (Villa); content: Personnel; findspot: Villa room 59; scribe 11"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type III in the typology of Schoep 2002 (single commodity: persons)"
        }
    ]
}],
["HT21", {
    "faces": [
        "HT21"
    ],
    "rank": 112,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "Grain (GRA), oil (OLE+U, OLE+E), *304, olives (OLIV); TE; 5 entries.",
    "typology": {
        "Montecchi 2010": "M/Ma",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": "HT21: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "p. 15",
            "via": "",
            "firstHand": true,
            "text": "OLE+E (l. 3): with other attestations, a basis for the hypothesis that E is a type of olive oil"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Ma: barley, oil, *304, olives or figs, wine in a fixed order (Villa); content: Barley, olive oil, *304, olives; findspot: Villa room 59; scribe –; very close pair with HT 14 (§ 4)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["HT32", {
    "faces": [
        "HT32"
    ],
    "rank": 113,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "*307, *308, oil (OLE+NE); list, no total; 9 entries.",
    "typology": {
        "Montecchi 2010": "M/Mb",
        "Schoep 2002 (via Younger)": "Ib",
        "Hogan 2025": "HT32: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "p. 4",
            "via": "",
            "firstHand": true,
            "text": "Series Mb (Villa): probably a record of contributions (compared with LB M and U)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Mb: heterogeneous commodities in small quantities (Villa); content: Olive oil, *308, *508, *510, *550, *07/DI; findspot: Villa room 59; scribe 1; very close pair with HT 33 (§ 4)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ib in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["HT35", {
    "faces": [
        "HT35"
    ],
    "rank": 114,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "*326, A303 (CYP), oil (OLE+RI, OLE+TA), *308, wine (VIN); list, no total; 7 entries.",
    "typology": {
        "Montecchi 2010": "M/Mb",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": "HT35: Multiple-Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "pp. 4-5, 15",
            "via": "",
            "firstHand": true,
            "text": "Series Mb (Villa): contributions; for Schoep 2002 religious offerings; E next to oil (l. 3)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Mb: heterogeneous commodities in small quantities (Villa); content: Wheat, figs, wine, olive oil, *308, *510, *550; findspot: Villa room 59; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["HT58", {
    "faces": [
        "HT58"
    ],
    "rank": 115,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "Persons (VIR+[?]), oil (OLE+U, OLE+MI, OLE+E), olives (OLIV); list, no total; 3 entries; 1 of 2 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "F/Fb",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": "HT58: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "p. 15",
            "via": "",
            "firstHand": true,
            "text": "OLE+E (l. 3): with other attestations, a basis for the hypothesis that E is a type of olive oil"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class F (oil), series Fb: syllabic groups with variants of OLE; content: Olive oil, olives; findspot: Villa room 59; scribe 8"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["ZA5", {
    "faces": [
        "ZA5a",
        "ZA5b"
    ],
    "rank": 116,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "No commodity logogram; list, no total; 5 entries; 1 of 8 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "III",
        "Hogan 2025": "ZA5a: Single Named Commodity Inter-Entity Transfer List; ZA5b: Single Named Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type III in the typology of Schoep 2002 (single commodity)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 144",
            "via": "",
            "firstHand": true,
            "text": "Five entries under VIN+58, total 37J"
        }
    ]
}],
["HT63", {
    "faces": [
        "HT63"
    ],
    "rank": 117,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "*305; TE; 3 entries; 1 of 2 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "U/Ua",
        "Schoep 2002 (via Younger)": "III",
        "Hogan 2025": "HT63: Entity List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class U (unidentified logograms), series Ua: fragments with *305; content: *305, *79 (?); findspot: Villa room 59; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type III in the typology of Schoep 2002 (single commodity)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Villa, storeroom 59 (Militello, via Younger 2023)"
        }
    ]
}],
["HT16", {
    "faces": [
        "HT16"
    ],
    "rank": 118,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "No commodity logogram; list, no total; 4 entries.",
    "typology": {
        "Montecchi 2010": "L/La",
        "Schoep 2002 (via Younger)": "Ic",
        "Hogan 2025": "HT16: Multiple-Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class L (textiles), series La: textiles: F, TELA, *188+KU in fractional quantities; content: Mix: cloth, *188‘KU’, *74/ZE; findspot: Villa room 59; scribe 10; very close pair with HT 20 (§ 4)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ic in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["HT18", {
    "faces": [
        "HT18"
    ],
    "rank": 119,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "Grain (GRA+QE, GRA), oil (OLE+KI), *304, NI; list, no total; 5 entries.",
    "typology": {
        "Montecchi 2010": "M/Ma",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": "HT18: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Ma: barley, oil, *304, olives or figs, wine in a fixed order (Villa); content: Barley, olive oil, *304, figs; findspot: Villa room 59; scribe 9"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["HT101", {
    "faces": [
        "HT101"
    ],
    "rank": 120,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "Grain (GRA+QE, GRA), oil (OLE+U, OLE+MI, OLE+KI, OLE), *304, olives (OLIV); list, no total; 12 entries; 1 of 3 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "M/Mc",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": "HT101: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Mc: agricultural commodities in a regular order (Casa del Lebete); perhaps collected from two administrative cycles; content: Barley, olive oil, *304, olives; findspot: C.d.L. room 7; scribe 2"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["HT106", {
    "faces": [
        "HT106"
    ],
    "rank": 121,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "A303 (CYP); list, no total; 5 entries.",
    "typology": {
        "Montecchi 2010": "G",
        "Schoep 2002 (via Younger)": "Ib",
        "Hogan 2025": "HT106: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class G (wheat (*303)); content: Wheat, *41/SI; findspot: C.d.L. room 7; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ib in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["HT126", {
    "faces": [
        "HT126a",
        "HT126b"
    ],
    "rank": 122,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "*318, *305, *21F; list, no total; 8 entries; 2 of 4 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "M/Md",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": "HT126a: Single Unnamed Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Md: fragments with *305 and OVISf; content: Recto: *318. Verso: *305, *87/TWE, sheep, *69/TU; findspot: C.d.L.; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, exact spot unknown (Militello, via Younger 2023)"
        }
    ]
}],
["HT146", {
    "faces": [
        "HT146"
    ],
    "rank": 123,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "No commodity logogram; list, no total; 4 entries.",
    "typology": {
        "Montecchi 2010": "V/Vd",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": "HT146: Entity List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class V (lists of syllabic groups without logograms), series Vd: fixed ratios between numbers: taxation?; content: Syllabic groups and a single syllabogram (each followed by 30 units and very fragmentary); findspot: C.d.L.?; scribe 9 (?)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, exact spot unknown (Militello, via Younger 2023)"
        }
    ]
}],
["KH9", {
    "faces": [
        "KH9"
    ],
    "rank": 124,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "Persons (VIR+*307), NI, A303 (CYP+D, CYP), wine (VIN); list, no total; 6 entries; 1 of 3 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": "KH9: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 2.7, p. 19 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "One of only two examples of the fraction X (with HT 91); value unknown"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["ZA9", {
    "faces": [
        "ZA9"
    ],
    "rank": 125,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "*22F; list, no total; 5 entries; 4 of 5 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ib",
        "Hogan 2025": "ZA9: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ib in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "pp. 144; 149",
            "via": "",
            "firstHand": true,
            "text": "Sheep-only tablets; the last entry of ZA 22 records 100 female sheep; ZA 9 has three entries of 21+41"
        }
    ]
}],
["ZA14", {
    "faces": [
        "ZA14"
    ],
    "rank": 126,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "No commodity logogram; list, no total; 7 entries; 1 of 8 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "IV",
        "Hogan 2025": "ZA14: Entity List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type IV in the typology of Schoep 2002 (persons (?))"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 143, n. 36",
            "via": "",
            "firstHand": true,
            "text": "Only word+number entries (perhaps personnel), totals 61 and 156+ (or 130 on ZA 20)"
        }
    ]
}],
["ARKH5", {
    "faces": [
        "ARKH5"
    ],
    "rank": 127,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "Grain (GRA); list, no total; 3 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": "ARKH5: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Three names in A- with similar quantities; l. 1 without a logogram would count persons, then VINb"
        }
    ]
}],
["HT109", {
    "faces": [
        "HT109"
    ],
    "rank": 128,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "No commodity logogram; KU-RO total; 3 entries; KU-RO 129 vs sum 8 (-121; damaged entries; automatic scope, gap not discussed in the indexed sources).",
    "typology": {
        "Montecchi 2010": "X",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [
        {
            "face": "HT109",
            "marker": "KU-RO",
            "column": "none",
            "stated": "129",
            "sum": "8",
            "status": {
                "Younger": "mismatch",
                "Corazza2021": "mismatch",
                "Schrijver2014": "mismatch",
                "Montecchi2013": "mismatch"
            },
            "gurdzhi2026": "agree (same verdict, same numbers)"
        }
    ],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class X (unclassifiable, fragment); findspot: C.d.L., room 7; scribe 7"
        },
        {
            "author": "Gurdzhi",
            "ref": "Gurdzhi 2026",
            "pages": "arithmetic_results.txt (repository deemkeen/linear-a-arithmetic)",
            "via": "",
            "firstHand": true,
            "text": "Column-aware check of HT109 (main column): sum 8 vs written total 129, mismatch [damaged]."
        }
    ]
}],
["KH5", {
    "faces": [
        "KH5"
    ],
    "rank": 129,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "A303 (CYP+E, CYP), VINb+WI, NI; list, no total; 4 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": "KH5: Multiple-Commodity Multiple-Entity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "pp. 32-33 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "Figs at 1/32 and 1/48"
        }
    ]
}],
["KNZb35", {
    "faces": [
        "KNZb35"
    ],
    "rank": 130,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "Oil (OLE), NI; list, no total; 2 entries; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": "KNZb35: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "pp. 45-46",
            "via": "",
            "firstHand": true,
            "text": "100 units of oil and 2 of figs on a pithos of about 516 L: the inscription concerns several vessels (perhaps 6 large oil pithoi and a small one of figs)"
        }
    ]
}],
["ZA7", {
    "faces": [
        "ZA7a",
        "ZA7b"
    ],
    "rank": 131,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 2,
    "accountingSummary": "No commodity logogram; list, no total; 3 entries; 2 of 4 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": "ZA7a: Entity List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 143",
            "via": "",
            "firstHand": true,
            "text": "Recto word+number (totals 7, 10, 106) and verso with one section of commodities"
        }
    ]
}],
["HT82", {
    "faces": [
        "HT82"
    ],
    "rank": 132,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "Grain (GRA+QIf), *304+[ ]; list, no total; 2 entries.",
    "typology": {
        "Montecchi 2010": "E",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "p. 23",
            "via": "",
            "firstHand": true,
            "text": "*401VAS+*304: a measuring vessel for *304"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "pp. 22-23",
            "via": "",
            "firstHand": true,
            "text": "*401VAS+*304 followed by the fraction E (l. 2), never by whole numbers: it is the vessel used to measure *304, not a counted cup of *304"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class E (barley); content: Barley, *304; findspot: Villa room 59; scribe 3"
        }
    ]
}],
["HT60", {
    "faces": [
        "HT60"
    ],
    "rank": 133,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "Oil (OLE+RI), wine (VIN); list, no total; 4 entries.",
    "typology": {
        "Montecchi 2010": "M/Mb",
        "Schoep 2002 (via Younger)": "Ib",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "pp. 4-5",
            "via": "",
            "firstHand": true,
            "text": "Series Mb (Villa): contributions; for Schoep 2002 religious offerings"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Mb: heterogeneous commodities in small quantities (Villa); content: Olive oil, *549, wine, *38/E, *508, *510; findspot: Villa room 59; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ib in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Villa, storeroom 59 (Militello, via Younger 2023)"
        }
    ]
}],
["HT50", {
    "faces": [
        "HT50a",
        "HT50b"
    ],
    "rank": 134,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "Grain (GRA), oil (OLE+KI, OLE+MI, OLE+E, OLE+DI), *304, olives (OLIV); list, no total; 8 entries.",
    "typology": {
        "Montecchi 2010": "M/Ma",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2012",
            "pages": "p. 15",
            "via": "",
            "firstHand": true,
            "text": "OLE+E (a.3): with other attestations, a basis for the hypothesis that E is a type of olive oil"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Ma: barley, oil, *304, olives or figs, wine in a fixed order (Villa); content: Barley, olive oil, *304, olives; findspot: Villa; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH6", {
    "faces": [
        "KH6"
    ],
    "rank": 135,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "A303 (CYP+D, CYP), *347, *21M, *334, *306; list, no total; 11 entries; 4 of 6 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 142",
            "via": "",
            "firstHand": true,
            "text": "A303 and variants in every section, the other commodities (personnel included) much less; A303+D = J occurs at least 12 times, perhaps a fixed ration"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 143",
            "via": "",
            "firstHand": true,
            "text": "Animals in single units: KH 6 a goat and a bull, KH 81 perhaps a goat, KH 87 a bull"
        }
    ]
}],
["KH12", {
    "faces": [
        "KH12"
    ],
    "rank": 136,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "A303 (CYP), *308, *335, *516, *401+*304, 1 more sign; list, no total; 8 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "p. 21",
            "via": "",
            "firstHand": true,
            "text": "*401VAS+*304: a measuring vessel for *304, followed only by fractions"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "pp. 22-23",
            "via": "",
            "firstHand": true,
            "text": "*401VAS+*304 followed by D (l. 3): a measuring vessel for *304; *401VAS+RU (l. 4) shows that the same vessel measured other similar commodities, indicated by the abbreviation of their name"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH26", {
    "faces": [
        "KH26"
    ],
    "rank": 137,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "Persons (VIR+[?]), NI; list, no total; 2 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "pp. 32-33 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "Figs at 1/32 and 1/48"
        },
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 4, p. 32 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "60-99 persons with 2EL4 of figs: if L4 = 1/48 the fig rations at Khania differ from HT; if L4 = 1/40 they are the same"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KN2", {
    "faces": [
        "KN2"
    ],
    "rank": 138,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; list, no total; 3 entries; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2013",
            "pages": "p. 23",
            "via": "",
            "firstHand": true,
            "text": "One of only four tablets on which *118 is a weight ideogram (l. 2, followed by numbers); the others are HT 12.4 (MARU, wool), HT 24b (SIME, JAKA) and HT 38.3 (KAA). In the other 24 texts *118 is a syllabogram, usually word-final"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "p. 13",
            "via": "",
            "firstHand": true,
            "text": "Fragment from the palace of Knossos (MM III): three entries with whole numbers, the second is *118 with no commodity before it; it may be a commodity with its weight unit or the count of three balances"
        }
    ]
}],
["KNZb<27>", {
    "faces": [
        "KNZb<27>"
    ],
    "rank": 139,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "Wine (VIN); list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "p. 45",
            "via": "",
            "firstHand": true,
            "text": "Reading VIN 117 (Olivier 1992): about 3,370 L with the Mycenaean unit, i.e. a load in many vessels, not the contents of the 34 L jar"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2013",
            "pages": "pp. 19-21",
            "via": "",
            "firstHand": true,
            "text": "Pithos imported from Naxos, MM IIIB (Christakis 2011); volume about 32 L, like the largest ovoid pithos at Akrotiri: a possible value of the liquid unit"
        }
    ]
}],
["PH3", {
    "faces": [
        "PH3a",
        "PH3b"
    ],
    "rank": 140,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "*556, *557, *563, *560; list, no total; 9 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2013",
            "pages": "p. 12",
            "via": "",
            "firstHand": true,
            "text": "DD attested (a.2-3): together with DDDD on HT 115, supports D = 1/6"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "pp. 14-15, 19",
            "via": "",
            "firstHand": true,
            "text": "MA+RU followed by the fraction DD (a.2-3), MM III: if DD = 1/3, this is the 1:3 ratio between LANA and M in Linear B; the Mycenaeans would have turned the fraction DD into the weight unit M (about 0.30 kg)"
        }
    ]
}],
["PH6", {
    "faces": [
        "PH6"
    ],
    "rank": 141,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Only words without numbers (cf. KH 79+89); three words begin with I-, perhaps a prefix 'to/towards' (cf. I-DA-MA-TE)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "A-RI acts as a label for the three words in I- (ll. 1, 3, 4); since it repeats at the end of an entry, I-DA-PA3-I-S(?) ends in -S: the only Linear A word with a known final consonant (for Younger)"
        }
    ]
}],
["PH13", {
    "faces": [
        "PH13a",
        "PH13b",
        "PH13c"
    ],
    "rank": 142,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "*356; list, no total; 2 entries; 2 of 2 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Double fraction E E (occurs only on PH 12); *356 unique"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Change from 2019: the double fraction E E occurs on PH 12 and also on PH 22 (where he proposes E E instead of GORILA's J J), not only on PH 12"
        }
    ]
}],
["PHWc41", {
    "faces": [
        "PHWc41"
    ],
    "rank": 143,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "Wine (VIN); list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2009",
            "pages": "p. 35",
            "via": "",
            "firstHand": true,
            "text": "VIN 1 J and two seal impressions: two transactions of 1 J of wine each (Perna 1991)"
        },
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "p. 26",
            "via": "",
            "firstHand": true,
            "text": "Fractions appear on roundels when counting impressions is no longer enough (fractional quantities)"
        }
    ]
}],
["HT139", {
    "faces": [
        "HT139"
    ],
    "rank": 144,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "Grain (GRA), oil (OLE); list, no total; 2 entries; 2 of 2 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "M/Mc",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Mc: agricultural commodities in a regular order (Casa del Lebete); perhaps collected from two administrative cycles; content: Barley, olive oil; findspot: C.d.L.; scribe 2"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, exact spot unknown (Militello, via Younger 2023)"
        }
    ]
}],
["HT37", {
    "faces": [
        "HT37"
    ],
    "rank": 145,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; KI-RO; 5 entries; 1 of 4 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "U",
        "Schoep 2002 (via Younger)": "IV",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class U (unidentified logograms); content: *551; findspot: Villa room 59; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type IV in the typology of Schoep 2002 (persons (?))"
        }
    ]
}],
["HT62+73", {
    "faces": [
        "HT62+73"
    ],
    "rank": 146,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "Wine (VIN), grain (GRA), persons (VIR+[?]); TE; 9 entries; 4 of 5 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "M",
        "Schoep 2002 (via Younger)": "III",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities); findspot: Villa room 72; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type III in the typology of Schoep 2002 (single commodity)"
        }
    ]
}],
["HT135", {
    "faces": [
        "HT135a",
        "HT135b"
    ],
    "rank": 147,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; list, no total; 4 entries; 5 of 5 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "V/Vb",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class V (lists of syllabic groups without logograms), series Vb: whole numbers only; content: List of syllabic groups (very fragmentary); findspot: C.d.L.; scribe 9"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, exact spot unknown (Militello, via Younger 2023)"
        }
    ]
}],
["HT137", {
    "faces": [
        "HT137"
    ],
    "rank": 148,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "Grain (GRA), oil (OLE+MI, OLE); list, no total; 3 entries.",
    "typology": {
        "Montecchi 2010": "M/Mc",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class M (mixed commodities), series Mc: agricultural commodities in a regular order (Casa del Lebete); perhaps collected from two administrative cycles; content: Barley, olive oil; findspot: C.d.L.; scribe 4"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["HT141", {
    "faces": [
        "HT141"
    ],
    "rank": 149,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; list, no total; 1 entry; 2 of 2 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "X",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class X (unclassifiable, fragment); findspot: C.d.L.?; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, exact spot unknown (Militello, via Younger 2023)"
        }
    ]
}],
["HT142", {
    "faces": [
        "HT142"
    ],
    "rank": 150,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "X",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class X (unclassifiable, fragment); findspot: C.d.L.?; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, exact spot unknown (Militello, via Younger 2023)"
        }
    ]
}],
["HT144", {
    "faces": [
        "HT144"
    ],
    "rank": 151,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "U/Uo",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class U (unidentified logograms), series Uo: only the abbreviation O; content: *61/O; findspot: C.d.L. (?); scribe 5 (?)"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, exact spot unknown (Militello, via Younger 2023)"
        }
    ]
}],
["HT147", {
    "faces": [
        "HT147"
    ],
    "rank": 152,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "NI; list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "X",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class X (unclassifiable, fragment); findspot: C.d.L.?; scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, exact spot unknown (Militello, via Younger 2023)"
        }
    ]
}],
["HT154", {
    "faces": [
        "HT154a",
        "HT154b",
        "HT154c",
        "HT154e"
    ],
    "rank": 153,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "Olives (OLIV), grain (GRA), NI; list, no total; 4 entries; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Fragments HT 154 A-N: almost all class X (unclassifiable); 154B class E (barley); perhaps OVISf on the main fragment; findspot: C.d.L. (?); scribe –"
        },
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "HTtexts, entry",
            "via": "Militello",
            "firstHand": false,
            "text": "Findspot: Casa del Lebete, exact spot unknown (Militello, via Younger 2023)"
        }
    ]
}],
["KH21", {
    "faces": [
        "KH21"
    ],
    "rank": 154,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "A303 (CYP), NI; list, no total; 2 entries; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "After *306 a circle with inner signs: a collective for a group (20 or 30), not 100 as in GORILA"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH24", {
    "faces": [
        "KH24"
    ],
    "rank": 155,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2013",
            "pages": "p. 15",
            "via": "",
            "firstHand": true,
            "text": "Compound fraction L L2 (l. 2), used by Cash & Cash for the L series in fortieths: for Montecchi not proven"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH27", {
    "faces": [
        "KH27"
    ],
    "rank": 156,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "NI, grain (GRA+PA); list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "pp. 142; 145",
            "via": "",
            "firstHand": true,
            "text": "A303 erased and rewritten as GRA (AB 120)"
        }
    ]
}],
["KH31", {
    "faces": [
        "KH31"
    ],
    "rank": 157,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "*401+[ ], *401+RO; list, no total; 2 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "p. 23",
            "via": "",
            "firstHand": true,
            "text": "*401VAS+RA (l. 2): the same measuring vessel as for *304 used for another commodity"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH54", {
    "faces": [
        "KH54"
    ],
    "rank": 158,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "A303 (CYP+E), grain (GRA); list, no total; 2 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 142",
            "via": "",
            "firstHand": true,
            "text": "The only cases at Khania with A303 and GRA together; A303 in equal or greater quantity"
        }
    ]
}],
["KH57", {
    "faces": [
        "KH57"
    ],
    "rank": 159,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "A303 (CYP); list, no total; 2 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 143",
            "via": "",
            "firstHand": true,
            "text": "The sign AB 20 is perhaps a variant of A304"
        }
    ]
}],
["KH63", {
    "faces": [
        "KH63"
    ],
    "rank": 160,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "*401+RU; list, no total; 2 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "p. 23",
            "via": "",
            "firstHand": true,
            "text": "*401VAS+RU (l. 2): the same measuring vessel as for *304 used for another commodity"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH79+89", {
    "faces": [
        "KH79+89"
    ],
    "rank": 161,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; no entries with numbers; 4 of 4 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "A solemn document: written large, not filling the tablet, words without numbers (cf. PH 6), a two-word phrase outside the heading"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH83", {
    "faces": [
        "KH83"
    ],
    "rank": 162,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "*401+RU; list, no total; 1 entry; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "p. 23",
            "via": "",
            "firstHand": true,
            "text": "*401VAS+RU (l. 2): the same measuring vessel as for *304 used for another commodity"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH84", {
    "faces": [
        "KH84"
    ],
    "rank": 163,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "A303 (CYP), *306, *401+RU; list, no total; 2 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "p. 23",
            "via": "",
            "firstHand": true,
            "text": "*401VAS+RU (l. 3): the same measuring vessel as for *304 used for another commodity"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH86", {
    "faces": [
        "KH86"
    ],
    "rank": 164,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "A303 (CYP); list, no total; 3 entries; 2 of 2 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 2.5, p. 16 e n. 17 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "BB and the anomalous order ABB: outside HT and PH, 1/3 is written BB, with B = 1/6"
        },
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH87", {
    "faces": [
        "KH87"
    ],
    "rank": 165,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "*306, *23M; list, no total; 3 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 143",
            "via": "",
            "firstHand": true,
            "text": "Animals in single units: KH 6 a goat and a bull, KH 81 perhaps a goat, KH 87 a bull"
        }
    ]
}],
["ZA18", {
    "faces": [
        "ZA18a",
        "ZA18b"
    ],
    "rank": 166,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "Grain (GRA+PA, GRA), oil (OLE+KI), olives (OLIV); list, no total; 5 entries; 1 of 2 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "pp. 143-144",
            "via": "",
            "firstHand": true,
            "text": "GRA+03 and OLIV on mixed-commodity tablets of the palace; ZA 6 also has *304 and two wines for 50 units"
        }
    ]
}],
["ZA22", {
    "faces": [
        "ZA22"
    ],
    "rank": 167,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "*22F, *22M; list, no total; 3 entries; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ib",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ib in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "pp. 144; 149",
            "via": "",
            "firstHand": true,
            "text": "Sheep-only tablets; the last entry of ZA 22 records 100 female sheep; ZA 9 has three entries of 21+41"
        }
    ]
}],
["GO2r", {
    "faces": [
        "GO2r"
    ],
    "rank": 168,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; list, no total; 3 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "SI perhaps fattened animals (cf. PH 31; Schoep 2002, p. 102); SI-DA-RO (hapax) perhaps Cape Sidero, if the name is pre-Greek"
        }
    ]
}],
["GOWc1", {
    "faces": [
        "GOWc1a",
        "GOWc1b"
    ],
    "rank": 169,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "*23M; list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Reports Hallager: the 5 after the logogram matches the number of impressions, so on roundels impressions = commodities (cf. HT Wc 3024)"
        }
    ]
}],
["GOWc3", {
    "faces": [
        "GOWc3"
    ],
    "rank": 170,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "*809; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Circle with two dots as a collective for 20 (like Hieroglyphic *074-*075 on bar #053 from Knossos); the horizontal strokes make clear that they are tens"
        }
    ]
}],
["HT46", {
    "faces": [
        "HT46a",
        "HT46b"
    ],
    "rank": 171,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; KU-RO total; 2 entries; KU-RO 43 1/2 vs sum 1 (-42 1/2; damaged entries; total damaged; automatic scope, gap not discussed in the indexed sources); 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "X",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [
        {
            "face": "HT46a",
            "marker": "KU-RO",
            "column": "none",
            "stated": "87/2",
            "sum": "1",
            "status": {
                "Younger": "mismatch",
                "Corazza2021": "mismatch",
                "Schrijver2014": "mismatch",
                "Montecchi2013": "mismatch"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        }
    ],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class X (unclassifiable, fragment); findspot: Villa room 11; scribe –"
        }
    ]
}],
["HT47", {
    "faces": [
        "HT47a",
        "HT47b"
    ],
    "rank": 172,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; list, no total; 4 entries; 3 of 4 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "U",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class U (unidentified logograms); content: *547 (69+02/TU+RO); findspot: Villa room 72; scribe –"
        }
    ]
}],
["HT49", {
    "faces": [
        "HT49a",
        "HT49b"
    ],
    "rank": 173,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "*370, *312; list, no total; 13 entries; 5 of 9 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "V/Vb",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class V (lists of syllabic groups without logograms), series Vb: whole numbers only; content: List of syllabic groups and single syllabograms; findspot: Villa room 72; scribe –"
        }
    ]
}],
["HT51", {
    "faces": [
        "HT51a",
        "HT51b"
    ],
    "rank": 174,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "NI; TE; 4 entries; 3 of 3 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "N/Na",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class N (figs), series Na: figs at the head and a list of words (perhaps suppliers); content: Figs; findspot: Villa room 59; scribe –"
        }
    ]
}],
["HT53", {
    "faces": [
        "HT53a",
        "HT53b"
    ],
    "rank": 175,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "Oil (OLE); list, no total; 3 entries; 2 of 2 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "F",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class F (oil); content: Olive oil (possibly along with other commodities not preserved); findspot: Villa room 72; scribe –"
        }
    ]
}],
["HT54", {
    "faces": [
        "HT54a",
        "HT54b"
    ],
    "rank": 176,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; list, no total; 1 entry; 2 of 2 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "X",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class X (unclassifiable, fragment); findspot: Villa, room 72; scribe –"
        }
    ]
}],
["HT55", {
    "faces": [
        "HT55a",
        "HT55b"
    ],
    "rank": 177,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; KI-RO, TE; 6 entries; 1 of 3 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "V/Va",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class V (lists of syllabic groups without logograms), series Va: only the number 1: lists of persons?; content: List of syllabic groups (very fragmentary); findspot: Villa room 59; scribe –"
        }
    ]
}],
["HT56", {
    "faces": [
        "HT56a",
        "HT56b"
    ],
    "rank": 178,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "Oil (OLE+KI); list, no total; 2 entries.",
    "typology": {
        "Montecchi 2010": "F/Fa",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class F (oil), series Fa: OLE+KI on one side and *188 on the other; content: Recto: *188. Verso: olive oil; findspot: Villa room 59; scribe –"
        }
    ]
}],
["HT57", {
    "faces": [
        "HT57a",
        "HT57b"
    ],
    "rank": 179,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "*305; list, no total; 3 entries; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "U/Ua",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class U (unidentified logograms), series Ua: fragments with *305; content: Verso: *305; findspot: Villa room 59; scribe –"
        }
    ]
}],
["HT65", {
    "faces": [
        "HT65"
    ],
    "rank": 180,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "*330+SA; list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "U",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class U (unidentified logograms); content: *644; findspot: Villa room 59; scribe –"
        }
    ]
}],
["HT66", {
    "faces": [
        "HT66"
    ],
    "rank": 181,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "Persons (VIR+[?]); list, no total; 2 entries; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "B/Ba",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class B (personnel), series Ba: VIR/MUL at the head and a list of names (Villa); content: Personnel; findspot: Villa room 59; scribe –"
        }
    ]
}],
["HT68", {
    "faces": [
        "HT68"
    ],
    "rank": 182,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "Persons (VIR+[?]); list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "B/Ba",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class B (personnel), series Ba: VIR/MUL at the head and a list of names (Villa); content: Personnel; findspot: Villa room 59; scribe –"
        }
    ]
}],
["HT69", {
    "faces": [
        "HT69"
    ],
    "rank": 183,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; list, no total; 4 entries; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "V/Vb",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class V (lists of syllabic groups without logograms), series Vb: whole numbers only; content: List of syllabic groups and single syllabograms; findspot: Villa room 72; scribe –"
        }
    ]
}],
["HT72", {
    "faces": [
        "HT72"
    ],
    "rank": 184,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; no entries with numbers; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "X",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class X (unclassifiable, fragment); findspot: Villa, room 59; scribe –"
        }
    ]
}],
["HT74", {
    "faces": [
        "HT74"
    ],
    "rank": 185,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; KU-RO total; 0 entries; KU-RO 20 (entries lost).",
    "typology": {
        "Montecchi 2010": "X",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [
        {
            "face": "HT74",
            "marker": "KU-RO",
            "column": "none",
            "stated": "20",
            "sum": "0",
            "status": {
                "Younger": "no-entries",
                "Corazza2021": "no-entries",
                "Schrijver2014": "no-entries",
                "Montecchi2013": "no-entries"
            },
            "gurdzhi2026": "not checked by Gurdzhi 2026"
        }
    ],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class X (unclassifiable, fragment); findspot: Villa, room 59; scribe –"
        }
    ]
}],
["HT75", {
    "faces": [
        "HT75"
    ],
    "rank": 186,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; no entries with numbers; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "X",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class X (unclassifiable, fragment); findspot: Villa, room 59; scribe –"
        }
    ]
}],
["HT78", {
    "faces": [
        "HT78"
    ],
    "rank": 187,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; no entries with numbers; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "X",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class X (unclassifiable, fragment); findspot: Villa, room 59; scribe –"
        }
    ]
}],
["HT79+83", {
    "faces": [
        "HT79+83"
    ],
    "rank": 188,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "*305; list, no total; 3 entries; 3 of 3 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "X",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class X (unclassifiable, fragment); findspot: Villa, room 59; scribe –"
        }
    ]
}],
["HT80", {
    "faces": [
        "HT80"
    ],
    "rank": 189,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; no entries with numbers; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "X",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class X (unclassifiable, fragment); findspot: Villa, room 59; scribe 14"
        }
    ]
}],
["HT81", {
    "faces": [
        "HT81"
    ],
    "rank": 190,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; list, no total; 2 entries; 1 of 2 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "U",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class U (unidentified logograms); content: *550; findspot: Villa room 59; scribe –"
        }
    ]
}],
["HT84", {
    "faces": [
        "HT84"
    ],
    "rank": 191,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "Persons (VIR+[?]); no entries with numbers; 2 of 2 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "B/Ba",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class B (personnel), series Ba: VIR/MUL at the head and a list of names (Villa); content: Personnel; findspot: Villa room 59; scribe –"
        }
    ]
}],
["HT107", {
    "faces": [
        "HT107"
    ],
    "rank": 192,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "*332; TE; 3 entries.",
    "typology": {
        "Montecchi 2010": "F",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class F (oil); content: Olive oil?; findspot: C.d.L. room 7; scribe –"
        }
    ]
}],
["HT111", {
    "faces": [
        "HT111a",
        "HT111b"
    ],
    "rank": 193,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "NI; list, no total; 6 entries; 3 of 4 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "X",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class X (unclassifiable, fragment); findspot: C.d.L., room 7; scribe –"
        }
    ]
}],
["HT113", {
    "faces": [
        "HT113"
    ],
    "rank": 194,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; list, no total; 2 entries; 2 of 2 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "U/Uo",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class U (unidentified logograms), series Uo: only the abbreviation O; content: *61/O; findspot: C.d.L. room 7; scribe –"
        }
    ]
}],
["HT136", {
    "faces": [
        "HT136a",
        "HT136b"
    ],
    "rank": 195,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "*22F; list, no total; 2 entries.",
    "typology": {
        "Montecchi 2010": "C",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2010",
            "pages": "pp. 16-20, 24-35 (tables 1-2)",
            "via": "",
            "firstHand": true,
            "text": "Class C (livestock); content: Sheep (very fragmentary); findspot: C.d.L.; scribe –"
        }
    ]
}],
["HTWa1021bis", {
    "faces": [
        "HTWa1021bis"
    ],
    "rank": 196,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "*304+PA, A303 (CYP+D); list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Nodule with *304+PA and *303+D and three impressions (AT 20, 47, 112)"
        }
    ]
}],
["HTWc3004", {
    "faces": [
        "HTWc3004"
    ],
    "rank": 197,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "TA-NI-KA (only on this one and 3005) compared with eastern toponyms (KI-TA-NI-TE, O-TA-NI-ZA-SE); rejects Nagy's 2019 reading SU-NI-KA (it would be a hapax and a Hieroglyphic 'monogram')"
        }
    ]
}],
["HTWc3005", {
    "faces": [
        "HTWc3005"
    ],
    "rank": 198,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "As HT Wc 3004: TA-NI-KA; criticism of Nagy 2019"
        }
    ]
}],
["HTWc3009", {
    "faces": [
        "HTWc3009"
    ],
    "rank": 199,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "*333 also occurs on HT Wc 3010 and MO Zf 1"
        }
    ]
}],
["HTWc3010", {
    "faces": [
        "HTWc3010"
    ],
    "rank": 200,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "*333 also occurs on HT Wc 3009 and MO Zf 1"
        }
    ]
}],
["HTWc3015", {
    "faces": [
        "HTWc3015"
    ],
    "rank": 201,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "A303 (CYP); no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Reports GORILA V: possible erased *303+D"
        }
    ]
}],
["HTWc3023", {
    "faces": [
        "HTWc3023"
    ],
    "rank": 202,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "p. 27",
            "via": "",
            "firstHand": true,
            "text": "Roundel without inscription: the impression system also worked without writing"
        }
    ]
}],
["HTWc3024", {
    "faces": [
        "HTWc3024"
    ],
    "rank": 203,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "*22F; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "p. 27",
            "via": "",
            "firstHand": true,
            "text": "Roundel with SHEEP 6 written: against Weingarten 2017, who held that the seal holders could not read numbers"
        }
    ]
}],
["HTZg163", {
    "faces": [
        "HTZg163"
    ],
    "rank": 204,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "HTtexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Stone weight of 8.40 g marked F: if 1/8, a unit of 67.2 g, close to the 61 g of Petruso 1992"
        }
    ]
}],
["KH1", {
    "faces": [
        "KH1"
    ],
    "rank": 205,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "Grain (GRA+F), NI; list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 142",
            "via": "",
            "firstHand": true,
            "text": "Total tablet with 70 units of GRA"
        }
    ]
}],
["KH4", {
    "faces": [
        "KH4"
    ],
    "rank": 206,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "*306, A303 (CYP); list, no total; 2 entries; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Uchitel",
            "ref": "Uchitel 2002-03",
            "pages": "p. 83",
            "via": "",
            "firstHand": true,
            "text": "*306 with *303, a context similar to HT 94a"
        }
    ]
}],
["KH10", {
    "faces": [
        "KH10"
    ],
    "rank": 207,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "Grain (GRA); list, no total; 3 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 142",
            "via": "",
            "firstHand": true,
            "text": "Two entries with much GRA, total 100 units"
        }
    ]
}],
["KH43", {
    "faces": [
        "KH43"
    ],
    "rank": 208,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; list, no total; 1 entry; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "p. 14",
            "via": "",
            "firstHand": true,
            "text": "MA+RU followed by RE (l. 1): a smaller weight unit or a quality of wool"
        }
    ]
}],
["KH91", {
    "faces": [
        "KH91"
    ],
    "rank": 209,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "Grain (GRA), wine (VIN), *316, NI, *401+RU, 1 more sign; list, no total; 5 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "p. 23",
            "via": "",
            "firstHand": true,
            "text": "*401VAS+RU and *401VAS+RA (l. 4): the same measuring vessel used for other commodities"
        }
    ]
}],
["KH100", {
    "faces": [
        "KH100"
    ],
    "rank": 210,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "Wine (VIN); list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "*352 occurs only on KH Wc 2100 and resembles Linear B MUL; *306 perhaps A2"
        }
    ]
}],
["KHWa1001", {
    "faces": [
        "KHWa1001"
    ],
    "rank": 211,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "*316+KI; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "The same inscription on two sealings read in two ways by GORILA (A-KI-DA-RO or ligatures with *317); for Younger the sign is A in a \"sculptural\" form, not *317"
        }
    ]
}],
["KHWc2100", {
    "faces": [
        "KHWc2100"
    ],
    "rank": 212,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "*352 resembles Linear B MUL (occurs on KH 100)"
        }
    ]
}],
["KHWc2117", {
    "faces": [
        "KHWc2117"
    ],
    "rank": 213,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "Persons (VIR+[?]); no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Two inscriptions in two different styles; with KN Wc 48, one of the only roundels with an isolated sign on both faces (Hallager & Weingarten 1992)"
        }
    ]
}],
["MA1", {
    "faces": [
        "MA1a",
        "MA1b",
        "MA1c"
    ],
    "rank": 214,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Three-sided bar to be read by rotating it; resembles a Hieroglyphic document"
        }
    ]
}],
["MA9", {
    "faces": [
        "MA9"
    ],
    "rank": 215,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "l. 2: one of the few attestations of 1000 (cf. KH 81)"
        }
    ]
}],
["MI2", {
    "faces": [
        "MI2"
    ],
    "rank": 216,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "*401+RO; no entries with numbers; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "p. 23",
            "via": "",
            "firstHand": true,
            "text": "*401VAS+RA (l. 3): the same measuring vessel as for *304 used for another commodity"
        }
    ]
}],
["PH2", {
    "faces": [
        "PH2"
    ],
    "rank": 217,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; list, no total; 4 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "One of the few documents not written continuously: three of the four entries on lines of their own"
        }
    ]
}],
["PH7", {
    "faces": [
        "PH7a",
        "PH7b"
    ],
    "rank": 218,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; list, no total; 3 entries; 5 of 5 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 2.6, p. 17 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "Fraction L without strokes only in archaic texts from Phaistos (PH 7, 12)"
        }
    ]
}],
["PH9", {
    "faces": [
        "PH9a",
        "PH9b"
    ],
    "rank": 219,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; list, no total; 2 entries; 1 of 2 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Schrijver",
            "ref": "Schrijver 2014",
            "pages": "§ 2.7, p. 19 (preprint)",
            "via": "",
            "firstHand": true,
            "text": "Fraction Y (P-shaped) only here and on PH 26; value unknown"
        }
    ]
}],
["PH11", {
    "faces": [
        "PH11"
    ],
    "rank": 220,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017a",
            "pages": "pp. 25-26",
            "via": "",
            "firstHand": true,
            "text": "First palace of Phaistos (MM IIB): five sections of horizontal and vertical strokes (units and tens, never reduced to hundreds): one-to-one counting still in use when writing already existed"
        }
    ]
}],
["PH22", {
    "faces": [
        "PH22a",
        "PH22b"
    ],
    "rank": 221,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "GORILA reads the fraction [J J; with J = 1/2 this makes little sense, E E (1/4 1/4) fits better (cf. PH 12 and 13)"
        }
    ]
}],
["PHWa32", {
    "faces": [
        "PHWa32"
    ],
    "rank": 222,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017b",
            "pages": "p. 11",
            "via": "",
            "firstHand": true,
            "text": "MM IIIA nodule with su-ki-ri-ta (a toponym also in LB); traces of papyrus (Fiandra 1994); perhaps a label for goods from or for that village"
        }
    ]
}],
["PHWa52", {
    "faces": [
        "PHWa52"
    ],
    "rank": 223,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "Wine (VIN); no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017b",
            "pages": "p. 11",
            "via": "",
            "firstHand": true,
            "text": "Hanging nodule, MM II, with the wine logogram: probably the label of a jar (like the VIN inscriptions on pithoi)"
        }
    ]
}],
["PK1", {
    "faces": [
        "PK1"
    ],
    "rank": 224,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; list, no total; 13 entries; 1 of 13 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Ruled while writing, not beforehand as in LB; list perhaps in \"alphabetical\" or geographical order (MA-KA-I-TA on the Zakros-Palaikastro border)"
        }
    ]
}],
["PYRWc4", {
    "faces": [
        "PYRWc4"
    ],
    "rank": 225,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; no entries with numbers; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "A sign similar to a double *141 (AURUM) of Linear B, perhaps its forerunner (Hallager 1996)"
        }
    ]
}],
["SYZa2", {
    "faces": [
        "SYZa2"
    ],
    "rank": 226,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Shortened libation formula with administrative information: *122 OLIV after JA-SU-MA-TU, parallel to OLE after U-NA-KA-NA-SI"
        }
    ]
}],
["ZA21", {
    "faces": [
        "ZA21a",
        "ZA21b"
    ],
    "rank": 227,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; TE; 6 entries; 6 of 6 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "]*118-MI[-NA: see KN Za 19 (MI-NA as the word for the talent)"
        }
    ]
}],
["ZA26", {
    "faces": [
        "ZA26a",
        "ZA26b"
    ],
    "rank": 228,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "*22F; list, no total; 2 entries; 2 of 3 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "pp. 144; 149",
            "via": "",
            "firstHand": true,
            "text": "Sheep-only tablets; the last entry of ZA 22 records 100 female sheep; ZA 9 has three entries of 21+41"
        }
    ]
}],
["ZAWa36", {
    "faces": [
        "ZAWa36"
    ],
    "rank": 229,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Montecchi",
            "ref": "Montecchi 2017b",
            "pages": "p. 9",
            "via": "",
            "firstHand": true,
            "text": "Same clay and same seal as three HT nodules: evidence that hanging nodules travelled between sites (or a storage error, which cannot be ruled out)"
        }
    ]
}],
["ZAZg34", {
    "faces": [
        "ZAZg34"
    ],
    "rank": 230,
    "independentAuthors": 1,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2023 (web, last version)",
            "pages": "misctexts, entry",
            "via": "",
            "firstHand": true,
            "text": "Stone weight with six dots: corrects Raison & Pope (TELA 60) to a double axe without a handle plus the number 60, perhaps the submultiple A711/X (about 500 g)"
        }
    ]
}],
["ARKH3", {
    "faces": [
        "ARKH3a",
        "ARKH3b"
    ],
    "rank": 231,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "Grain (GRA), olives (OLIV), *317, *312, oil (OLE), 1 more sign; TE; 14 entries; 4 of 4 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": "ARKH3b: Transfer List; ARKH3a: Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["ARKH2", {
    "faces": [
        "ARKH2"
    ],
    "rank": 232,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; KU-RA; 4 entries; 1 of 5 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "IV",
        "Hogan 2025": "ARKH2: Single Named Commodity Inter-Entity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type IV in the typology of Schoep 2002 (persons (?))"
        }
    ]
}],
["KH88", {
    "faces": [
        "KH88"
    ],
    "rank": 233,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "NI; list, no total; 2 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "III",
        "Hogan 2025": "KH88: Single-Commodity Transfer List"
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type III in the typology of Schoep 2002 (single commodity)"
        }
    ]
}],
["PE2", {
    "faces": [
        "PE2"
    ],
    "rank": 234,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 1,
    "accountingSummary": "No commodity logogram; list, no total; 7 entries; 1 of 6 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "",
        "Hogan 2025": "PE2: Entity List"
    },
    "totals": [],
    "contested": [],
    "claims": []
}],
["KH14", {
    "faces": [
        "KH14"
    ],
    "rank": 235,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "A303 (CYP), *336, NI, persons (VIR+*307); list, no total; 6 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 143",
            "via": "Godart",
            "firstHand": false,
            "text": "Logogram A336 with an animal head, perhaps a dog (Godart & Tzedakis), with A303 as the main commodity"
        }
    ]
}],
["KH82", {
    "faces": [
        "KH82"
    ],
    "rank": 236,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "Oil (OLE+RI), *315, *336; list, no total; 2 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        },
        {
            "author": "Palmer",
            "ref": "Palmer 1995",
            "pages": "p. 143",
            "via": "Godart",
            "firstHand": false,
            "text": "Logogram A336 with an animal head, perhaps a dog (Godart & Tzedakis), with A303 as the main commodity"
        }
    ]
}],
["KH8", {
    "faces": [
        "KH8"
    ],
    "rank": 237,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "A303 (CYP+D, CYP), grain (GRA), *304, persons (VIR+[?]), NI, 1 more sign; list, no total; 9 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH13", {
    "faces": [
        "KH13"
    ],
    "rank": 238,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "No commodity logogram; list, no total; 4 entries; 3 of 3 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH15", {
    "faces": [
        "KH15"
    ],
    "rank": 239,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "A303 (CYP), NI; list, no total; 3 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH16", {
    "faces": [
        "KH16"
    ],
    "rank": 240,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "A303 (CYP, CYP+D); list, no total; 3 entries; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH17", {
    "faces": [
        "KH17"
    ],
    "rank": 241,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "NI; list, no total; 2 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH18", {
    "faces": [
        "KH18"
    ],
    "rank": 242,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "*401+[ ]; list, no total; 4 entries; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH19", {
    "faces": [
        "KH19"
    ],
    "rank": 243,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "Oil (OLE+TA); list, no total; 2 entries; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH20", {
    "faces": [
        "KH20"
    ],
    "rank": 244,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "A303 (CYP+E), NI; list, no total; 3 entries; 1 of 2 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH22", {
    "faces": [
        "KH22"
    ],
    "rank": 245,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "A303 (CYP+E, CYP); list, no total; 2 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH23", {
    "faces": [
        "KH23"
    ],
    "rank": 246,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "A303 (CYP); no entries with numbers; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH25", {
    "faces": [
        "KH25"
    ],
    "rank": 247,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "Persons (VIR+[?]); list, no total; 2 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH28", {
    "faces": [
        "KH28"
    ],
    "rank": 248,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "Grain (GRA+F); no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH29", {
    "faces": [
        "KH29"
    ],
    "rank": 249,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "A303 (CYP); list, no total; 3 entries; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH30", {
    "faces": [
        "KH30"
    ],
    "rank": 250,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "NI; list, no total; 2 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH32", {
    "faces": [
        "KH32"
    ],
    "rank": 251,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "No commodity logogram; list, no total; 1 entry; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH33", {
    "faces": [
        "KH33"
    ],
    "rank": 252,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "A303 (CYP+D); list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH34", {
    "faces": [
        "KH34"
    ],
    "rank": 253,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "A303 (CYP+E), NI; list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH35", {
    "faces": [
        "KH35"
    ],
    "rank": 254,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "A303 (CYP); list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH36", {
    "faces": [
        "KH36"
    ],
    "rank": 255,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "No commodity logogram; list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH37", {
    "faces": [
        "KH37"
    ],
    "rank": 256,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "*304+[ ]; list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH38", {
    "faces": [
        "KH38"
    ],
    "rank": 257,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "A303 (CYP+D); list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH39", {
    "faces": [
        "KH39"
    ],
    "rank": 258,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "Oil (OLE+TA); no entries with numbers; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH40", {
    "faces": [
        "KH40"
    ],
    "rank": 259,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "No commodity logogram; no entries with numbers; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH42", {
    "faces": [
        "KH42"
    ],
    "rank": 260,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "*307+*301[; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH44", {
    "faces": [
        "KH44"
    ],
    "rank": 261,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "*335; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH45", {
    "faces": [
        "KH45"
    ],
    "rank": 262,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "No commodity logogram; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH46", {
    "faces": [
        "KH46"
    ],
    "rank": 263,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "Wine (VIN); list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH47", {
    "faces": [
        "KH47"
    ],
    "rank": 264,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "*306; list, no total; 1 entry; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH49", {
    "faces": [
        "KH49"
    ],
    "rank": 265,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "No commodity logogram; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH50", {
    "faces": [
        "KH50"
    ],
    "rank": 266,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "No commodity logogram; list, no total; 3 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH51", {
    "faces": [
        "KH51"
    ],
    "rank": 267,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "No commodity logogram; list, no total; 1 entry; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH52", {
    "faces": [
        "KH52"
    ],
    "rank": 268,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "No commodity logogram; no entries with numbers; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH53", {
    "faces": [
        "KH53"
    ],
    "rank": 269,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "No commodity logogram; no entries with numbers; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH55", {
    "faces": [
        "KH55"
    ],
    "rank": 270,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "Oil (OLE+TA), NI; list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH56", {
    "faces": [
        "KH56"
    ],
    "rank": 271,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "No commodity logogram; list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH58", {
    "faces": [
        "KH58"
    ],
    "rank": 272,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "A303 (CYP, CYP+E), NI; list, no total; 4 entries; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH59", {
    "faces": [
        "KH59"
    ],
    "rank": 273,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "No commodity logogram; list, no total; 3 entries; 1 of 1 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "IV",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type IV in the typology of Schoep 2002 (persons (?))"
        }
    ]
}],
["KH60", {
    "faces": [
        "KH60"
    ],
    "rank": 274,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "No commodity logogram; list, no total; 3 entries; 2 of 2 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH62", {
    "faces": [
        "KH62"
    ],
    "rank": 275,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "No commodity logogram; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH64", {
    "faces": [
        "KH64"
    ],
    "rank": 276,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "No commodity logogram; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH65", {
    "faces": [
        "KH65"
    ],
    "rank": 277,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "NI; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH66", {
    "faces": [
        "KH66"
    ],
    "rank": 278,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "No commodity logogram; list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH67", {
    "faces": [
        "KH67"
    ],
    "rank": 279,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "No commodity logogram; list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH68+71", {
    "faces": [
        "KH68+71"
    ],
    "rank": 280,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "*401+[ ]; list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH69", {
    "faces": [
        "KH69"
    ],
    "rank": 281,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "No commodity logogram; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH70", {
    "faces": [
        "KH70"
    ],
    "rank": 282,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "No commodity logogram; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH72", {
    "faces": [
        "KH72"
    ],
    "rank": 283,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "No commodity logogram; no entries with numbers.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH73", {
    "faces": [
        "KH73"
    ],
    "rank": 284,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "NI, *304+PA; list, no total; 4 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH74", {
    "faces": [
        "KH74"
    ],
    "rank": 285,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "No commodity logogram; no entries with numbers; 2 of 2 syllabic words broken.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH75", {
    "faces": [
        "KH75"
    ],
    "rank": 286,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "A303 (CYP), NI; list, no total; 3 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH76", {
    "faces": [
        "KH76"
    ],
    "rank": 287,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "A303 (CYP); list, no total; 2 entries.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH77", {
    "faces": [
        "KH77"
    ],
    "rank": 288,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "A303 (CYP); list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH78", {
    "faces": [
        "KH78"
    ],
    "rank": 289,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "No commodity logogram; list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}],
["KH80", {
    "faces": [
        "KH80"
    ],
    "rank": 290,
    "independentAuthors": 0,
    "independentAuthorsWithMachineLayers": 0,
    "accountingSummary": "Oil (OLE); list, no total; 1 entry.",
    "typology": {
        "Montecchi 2010": "",
        "Schoep 2002 (via Younger)": "Ia",
        "Hogan 2025": ""
    },
    "totals": [],
    "contested": [],
    "claims": [
        {
            "author": "Younger",
            "ref": "Younger 2019 (web)",
            "pages": "web, entry",
            "via": "Schoep 2002",
            "firstHand": false,
            "text": "Type Ia in the typology of Schoep 2002 (mixed commodities)"
        }
    ]
}]
]);
