# Tunisian License Plate Formats: Structure, Variations, Specifications, and Post-2010 Evolution

## Executive Summary

Tunisia’s vehicle registration plates follow a consistent and distinctive scheme that is both functionally simple and visually recognizable. The standard civilian format—“XXX تونس XXXX” (three digits, the Arabic word for Tunisia, then four digits)—has remained stable for decades. The scheme uses white characters on a black background for private vehicles, a color choice that is rare internationally and makes Tunisian plates immediately identifiable in mixed traffic environments. The three-digit series advances numerically as vehicle volumes require, and each series is associated with a year in the sense of issuance cadence, though a series can persist across more than one year if it does not exhaust its 10,000-number capacity. This continuity has allowed the system to accommodate roughly 50,000 new vehicles annually without structural change. [^1]

Alongside the standard civilian plates, Tunisia operates multiple specialized series. Government and ministerial vehicles use red-on-white plates with a ministry identifier on the left and a numeric sequence on the right. Military plates are white-on-black and carry a small Tunisian flag on the left. Diplomatic plates are black-on-white and feature codes for the Corps Diplomatique (CD) and Mission Diplomatique (MD), with ambassadorial vehicles marked CMD. Temporary/foreign resident plates historically used “RS” alongside Arabic script “ن ت,” and dealer test plates appear in black-on-yellow. Rental cars have been documented with white-on-blue plates, a variety that remains visible in imagery and collector sources. [^1][^6][^7][^8][^9][^10][^11][^12]

From a physical specifications standpoint, most vehicles carry two plates. The front plate measures 450 × 100 mm, and the rear plate measures 520 × 110 mm. A two-line rear alternative (275 × 200 mm) is also provided for contexts where space or mounting constraints favor a shorter, taller layout. Motorcycles require only a rear plate at 170 × 120 mm. Police tolerate the use of oversized fronts (rear-sized) when necessary. The material is aluminium, and the overall visual style is embossed with high-contrast legends. [^1][^18]

Post-2010, the series progression has accelerated modestly in line with vehicle volumes, and the visibility of specialized categories has increased in public-facing imagery and datasets. Academic work has documented Tunisian plates across multiple norms and color variants (e.g., standard, flag-bearing, blue background), which is useful for recognition system design. While the core format is stable, some semantics around temporary plates (e.g., the meaning and exact usage of RS) show variability in secondary sources, underscoring the importance of cautious interpretation. [^1][^16]

Practically, the format’s simplicity (numeric-only civilians, standard positions for Arabic “تونس”) facilitates both human and machine recognition. For engineering teams implementing Automatic License Plate Recognition (ALPR), the stability of the layout, the strong contrast of white-on-black, and the clear separation between series and serial are advantageous. Where complexity arises is in the breadth of specialized series (government, diplomatic, military, dealer test, rental, temporary/foreign resident), each with its own color, coding, and sometimes placement rules. Well-designed classification pipelines should therefore treat these as distinct classes with tailored preprocessing and character set handling. [^13]

## Methodology and Source Reliability

This report synthesizes a combination of authoritative reference pages, official portals (including archived versions), academic literature, and visual sources.

The baseline format and category definitions are anchored in an authoritative reference page maintained on a major encyclopedia site, complemented by an official page from the Technical Agency for Land Transport (Agence Technique des Transports Terrestres, ATTT). The official page is referenced through an archived copy to mitigate link-rot risk. Visual validation and physical context are strengthened by the presence of Tunisian plate categories and exemplar images on Wikimedia Commons, which provide empirical examples across multiple series and special types. Where color variants and multi-norm plates are concerned, academic datasets and peer-reviewed papers are used to corroborate the existence and characteristics of these variations. [^1][^3][^4][^13][^17]

We treat the ATTT page as the formal anchor for dimensional and structural claims. We treat the encyclopedia article as the primary catalog of format types and series chronology. We treat academic datasets and papers as evidence of real-world variability and practical recognition considerations. Collectors’ pages (e.g., License Plate Mania, Olav’s Plates, Plate Shack) are used to cross-check conventions and fill gaps not covered in formal references; however, due to their non-official status and occasional inconsistencies, we apply caution and prioritize corroborated details. [^1][^4][^5][^7][^13]

To illustrate our confidence by topic, the following matrix summarizes the source mix and reliability assessment.

Table 1: Source Reliability Matrix

| Topic                                            | Primary Source                           | Secondary/Corroboration                      | Reliability Notes                                                                                 |
|--------------------------------------------------|------------------------------------------|----------------------------------------------|---------------------------------------------------------------------------------------------------|
| Standard civilian format (XXX تونس XXXX)        | ATTT (archived) + encyclopedia article   | Wikimedia Commons imagery                    | High confidence; format stable and visually consistent across decades. [^1][^3][^4]               |
| Physical dimensions (front/rear; motorcycles)    | ATTT (archived)                          | Encyclopedia article                          | High confidence; exact mm sizes documented by ATTT and cross-cited. [^1][^3]                     |
| Specialized plates (government, military, diplomatic, temporary, dealer, rental) | Encyclopedia article                     | Wikimedia Commons; collectors’ pages; academic dataset | High confidence for categories; minor semantic inconsistencies for RS noted. [^1][^4][^7][^10][^13] |
| Post-2010 series progression                     | Encyclopedia article                     | —                                            | High confidence; list of observed series by year. [^1]                                           |
| Font style (embossed) and material               | Encyclopedia article                     | Commercial vendors; Wikimedia imagery         | Medium–high; vendors replicate embossed look; material aluminium widely cited. [^1][^21][^4]     |
| Two-line rear plate option                       | Encyclopedia article                     | —                                            | High confidence; explicit alternative dimension documented. [^1]                                  |

Note on information gaps: No current official fontspec (typeface family, stroke spacing) is publicly available; most inferences are visual. Similarly, the exhaustive mapping of ministry codes for government plates, and the detailed regulatory status of blue rental plates across time, are not formally documented in official texts accessible in this review. Where such gaps exist, we identify them and state the level of certainty applied. [^1][^3][^7]

## Standard Tunisian Plate Format (Civilian)

The standard civilian plate format is “XXX تونس XXXX,” where the three leading digits designate the series, and the final four digits are the sequential number within that series. The Arabic word “تونس” (Tunisia) appears centrally, and the entire legend is presented in white on a black background. The arrangement has remained stable for many years and is designed for easy visual parsing both by human observers and automated systems. [^1]

Capacity logic is straightforward: each numeric series runs from 0000 to 9999. A new series is introduced when the previous one reaches its limit, and the issuance cadence is synchronized with annual new vehicle registrations. Observed volumes average roughly 50,000 new vehicles per year, implying that a typical year may consume more than one series if growth is strong, and conversely, a weak year may carry a series into the next calendar year. This behavior is reflected in the observed series chronology post-2010. [^1]

For field identification, the presence of the central Arabic “تونس” between two numeric blocks is the single most reliable visual cue. The three-digit series on the left typically advances annually in step with vehicle demand, and the four-digit serial on the right iszeropadded to four digits (e.g., 0001) as required. In routine traffic enforcement, the series can provide a coarse indicator of issuance year, while the four-digit number identifies the unique vehicle within that series. [^1]

To make this concrete, the following table presents a schematic of the civilian format.

Table 2: Civilian Plate Format Schematic

| Series (XXX) | Arabic “تونس” | Serial (XXXX) | Color Scheme | Example Visual |
|--------------|---------------|---------------|--------------|----------------|
| 000–999      | Centered      | 0000–9999     | White on black | “123 تونس 4567” |

For added clarity, an actual plate image from the standard civilian series is shown below.

![Standard civilian plate: white-on-black with central 'تونس' (series and serial layout).](https://commons.wikimedia.org/wiki/File:159TU8950_license_plate.jpg)

The significance of this layout is twofold: the series–serial split makes administrative control and indexing straightforward, and the strong contrast (white-on-black) improves legibility in varied lighting conditions while remaining distinctive in the regional context. [^1]

## Physical Specifications: Dimensions, Materials, and Tolerances

Tunisia specifies plate sizes by vehicle class and plate position. For most vehicles, two plates are required—one at the front and one at the rear—with the following dimensions:

- Front plate: 450 mm (length) × 100 mm (width).
- Rear plate: 520 mm (length) × 110 mm (width).
- Two-line rear alternative: 275 mm (length) × 200 mm (width), used where mounting constraints favor a shorter, wider format.

Motorcycles require only a rear plate, measuring 170 × 120 mm. The standard material is aluminium, and the visual style is embossed, yielding raised characters that improve readability and durability. Police tolerate front plates that exceed the specified 450 × 100 mm (e.g., rear-sized fronts) when practical considerations require it, which is a useful operational note for fleet managers and safety inspectors. [^1][^18]

Table 3: Standard Dimensions by Plate Position

| Vehicle Class     | Plate Position | Length (mm) | Width (mm) | Notes                                              |
|-------------------|----------------|-------------|------------|----------------------------------------------------|
| Most vehicles     | Front          | 450         | 100        | Embossed aluminium; white-on-black civilian series. |
| Most vehicles     | Rear           | 520         | 110        | Standard rear size; high-contrast legends.         |
| Most vehicles     | Rear (two-line)| 275         | 200        | Alternative layout; shorter, taller format.        |
| Motorcycles       | Rear only      | 170         | 120        | Single plate at rear.                              |
| Any vehicle       | Front (oversized) | 520      | 110        | Tolerated when front plate uses rear dimensions.   |

These dimensions are consistently documented in official and reference sources and align with commercial replicas sold for display purposes (e.g., 520 × 110 mm rear plates). While commercial “show plates” are not road-legal and often vary in finish and mounting options, their sizing consistency offers a practical cross-check for dimension claims used in design and imaging workflows. [^1][^21]

## Specialized Plate Types and Regional/Functional Variations

Beyond the civilian series, Tunisia maintains several specialized categories that serve distinct institutional or operational roles. These plates are differentiated by color, format, and auxiliary markings. For engineering and enforcement, correctly classifying these categories is essential, as their visual features and coding rules differ materially from the civilian standard.

![Diplomatic Corps (CD) plate example.](https://commons.wikimedia.org/wiki/File:Diplomatic_CD_license_plate_-_Tunisia.jpg)

![Foreign-resident/temporary RS-style plate sample.](https://commons.wikimedia.org/wiki/File:Tunisia_license_plate_for_foreigners.jpg)

![Rental vehicle plate with blue background.](https://commons.wikimedia.org/wiki/File:Tunisia_License_plate_for_rental_vehicles.jpg)

![Ministerial/government plate with red-on-white scheme.](https://commons.wikimedia.org/wiki/File:Tunisian_20_Ministerial_license_plate.jpg)

![Military plate (white-on-black) with flag mark.](https://commons.wikimedia.org/wiki/File:Military_plate_Tunisia.jpg)

Table 4: Specialized Plate Types Overview

| Plate Type                          | Format Pattern                             | Colors                  | Notes                                                                                          |
|-------------------------------------|--------------------------------------------|-------------------------|------------------------------------------------------------------------------------------------|
| Government/Ministerial              | XX - XXXXXX                                | Red on white            | Left two digits = ministry identifier (e.g., 03 Justice, 15 Transport); right block = intra-ministry serial. [^1] |
| Military                            | XXXXX                                      | White on black          | Small Tunisian flag at left; numeric-only format. [^1][^17]                                     |
| Diplomatic – Corps Diplomatique     | XX CD س د XX                               | Black on white          | “CD” with Arabic equivalent; country/mission code on left; sequential digits on right. [^1][^7] |
| Diplomatic – Mission Diplomatique   | XX MD ب د XX                               | Black on white          | “MD” with Arabic equivalent; similar structure to CD. [^1]                                     |
| Diplomatic – Chef de Mission (CMD)  | XX CMD ر ب د XX                            | Black on white          | Ambassadors’ vehicles; right side often “01.” [^1]                                             |
| Temporary/Foreign Resident (RS)     | XXXXX ن ت                                  | White on black          | RS plus Arabic “ن ت”; semantics vary across sources; usage pertains to temporary status. [^1][^10] |
| Dealer Test                         | XXXXX ع ع                                  | Black on yellow         | For vehicles in testing by dealers; Arabic “ع ع” markers. [^1]                                 |
| Rental                              | XXX تونس XXXX                              | White on blue           | Same numeric format as civilian but distinct color background; historical usage documented. [^1][^9] |

While the civilian scheme uses only numerals and Arabic script “تونس,” specialized categories often include Latin abbreviations (CD, MD, CMD) and sometimes additional Arabic annotations. The color coding—red-on-white for ministries, black-on-white for diplomatic, black-on-yellow for dealer test, and blue backgrounds for rental—creates immediate visual differentiation. The following subsections summarize key categories.

### Government/Ministerial Plates

Ministerial plates employ red legends on a white background. The left two digits identify the ministry; the right block is the ministry’s serial for the vehicle. Referenced examples include 03 for the Ministry of Justice and 15 for the Ministry of Transport. As the complete mapping of all ministry codes is not publicly consolidated in the accessible official documentation, practitioners should treat the catalog of ministry identifiers as partially known and avoid hard-coded assumptions beyond confirmed examples. [^1][^6]

### Military Plates

Military plates are white-on-black and numeric-only, featuring a small Tunisian flag on the left. The format differs from civilian plates by omitting the Arabic “تونس” and the series–serial split; instead, the entire plate functions as a single numeric identifier within the military series. [^1][^17]

### Diplomatic Plates (CD/MD/CMD)

Diplomatic plates are black-on-white and combine Latin codes with Arabic annotations. CD indicates the Corps Diplomatique, MD indicates Mission Diplomatique, and CMD is reserved for ambassadors (Chef de Mission Diplomatique). The left side carries the country or mission code, and the right side carries the sequential identifier; imagery shows ambassadorial plates often ending with “01.” Collectors’ pages and visual sources corroborate the structure and usage of these markers. [^1][^7][^8]

### Temporary/Foreign Resident Plates (RS)

Temporary or foreign resident plates have been referenced as “RS” alongside Arabic script “ن ت.” Across collector sources, RS has been described as Régime Suspensif, Regime Special, or similar constructs, and the exact meaning can vary. Given this inconsistency, teams should treat the “RS” label and the associated Arabic annotation as indicative of temporary status or foreign residency rather than relying on a single definitive expansion. The essential recognition cue is the combination of Latin “RS,” Arabic “ن ت,” and the white-on-black background. [^1][^10]

### Rental Plates

Rental plates share the civilian numeric format (“XXX تونس XXXX”) but use white-on-blue coloration. This variant has been widely documented in imagery and collector catalogs and remains an important category for vehicle fleet management and ALPR training. Historical usage is clear; however, modern regulatory status and continued issuance are less explicitly documented in official texts, so practitioners should avoid assumptions about uniformity across all rental fleets. [^1][^9]

## Character Sets and Script Usage

Tunisian civilian plates rely on Arabic numerals (0–9) and the Arabic script word “تونس,” presented in a single-line layout. Specialized categories introduce Latin letters in controlled contexts: CD, MD, and CMD appear on diplomatic plates, often accompanied by Arabic equivalents. The presence of mixed scripts and occasional Arabic-only annotations (e.g., “ع ع” on dealer test plates, “ن ت” on temporary plates) necessitates ALPR pipelines that can handle multiple character sets and positional cues, including right-to-left script components. [^1][^13]

From a segmentation perspective, the central Arabic word acts as a fixed anchor between the numeric series and the serial. For civilian plates, the absence of Latin letters simplifies character classification to numerals once the region containing “تونس” is detected and separated. For diplomatic plates, the presence of Latin tokens (CD, MD, CMD) requires a different classification path, often best handled by dedicated model heads trained on these specific sequences. Academic datasets that include multi-norm Tunisian plates (e.g., standard, flag, blue background) provide realistic training distributions to accommodate script variability and color-based divergence. [^13][^16]

## Font Styles, Material, and Visual Characteristics

Tunisian plates are produced in embossed aluminium, yielding raised characters that improve legibility and edge contrast for both human inspection and machine vision. The civilian series uses white-on-black coloration, producing a high-contrast signal that is robust across lighting conditions. While the precise typeface specifications (font family, stroke width, spacing) are not publicly documented in the sources reviewed, the embossed appearance and high-contrast scheme are consistent across decades of imagery and are replicated in commercial “show plates,” which often provide dimensional proxies (e.g., 520 × 110 mm rear plates) useful for design and recognition testing. [^1][^21]

For enforcement and inspection, embossed legends provide tactile verification and contribute to durability in outdoor environments. For ALPR, the raised edges and strong color contrast facilitate edge-based detection and segmentation. Designers of imaging systems should note the near-universal presence of the central Arabic word in civilian plates, which can serve as a natural segmentation anchor during preprocessing. [^1][^21]

## Recent Updates and Observed Series Evolution (Post-2010)

The evolution of series since 2010 reflects a steady issuance pace aligned to vehicle registration volumes. The observed series list documents multiple series per year in peak periods and single series in years with lower volumes or strong series carryover. This pattern aligns with the annual average of approximately 50,000 new vehicles and the 10,000-number capacity of each series. [^1]

Table 5: Observed Series Chronology by Year (2011–2024)

| Year | Observed Series (numeric)                   |
|------|---------------------------------------------|
| 2011 | 159                                         |
| 2013 | 165, 164, 163, 162, 161                     |
| 2014 | 176, 175, 174, 173, 172, 171, 170, 169, 168 |
| 2015 | 178                                         |
| 2016 | 191                                         |
| 2017 | 200, 199, 198, 197, 196, 195, 194           |
| 2018 | 206, 205, 204, 203                          |
| 2019 | 213, 212, 211, 210, 190                     |
| 2020 | 217, 216, 215                               |
| 2021 | 226, 225, 224, 223, 222, 221                |
| 2022 | 230, 229, 228, 227, 226                     |
| 2023 | 239                                         |
| 2024 | 244, 243                                    |

Two additional observations are notable. First, the series numbered 200 (2017) underscores the scale of issuance over time. Second, the recurrence of certain series across adjacent years (e.g., 190 appearing in 2019) reflects the logistical reality that a series can continue beyond a single year when demand is lower or when administrative allocations are phased. These dynamics are consistent with a system that relies on numeric capacity rather than alphabetic rotation or regional coding. [^1]

## Recognition and Classification Considerations (ALPR/LPR Implications)

Designing ALPR/LPR systems for Tunisian plates requires handling both uniformity and diversity. The civilian series is structurally simple: a three-digit series, a central Arabic anchor, and a four-digit serial. This simplicity is advantageous for detection and segmentation. Specialized categories introduce meaningful variation in color and script, which must be accounted for in model architecture and training data. [^13][^16]

Preprocessing should begin with color-based cues to triage plate candidates. The civilian white-on-black plates benefit from edge detection tuned to high-contrast boundaries, while red-on-white ministerial and black-on-white diplomatic plates require color-space strategies that preserve discriminative features across hue channels. The existence of blue rental plates and the occasional presence of flag embellishments in some series further motivate multi-norm training sets that include diverse backgrounds. [^1][^16]

Character segmentation for civilian plates can leverage the fixed central position of “تونس” to split left and right numeric blocks. For diplomatic plates, the presence of Latin codes (CD, MD, CMD) demands sequence recognition that accommodates both Latin and Arabic components. Systems should explicitly model these as distinct classes rather than forcing a single numeric-only pipeline to interpret mixed-script tokens. Academic work on Tunisian LPR emphasizes robustness under suboptimal imaging conditions and demonstrates high recognition rates when feature extraction and classification are tuned to local plate characteristics. [^13]

Dataset curation is central to reliable performance. Tunisian-specific corpora that document multi-norm variants (standard, flag-bearing, blue background) ensure adequate representation of real-world variation. Incorporating images across multiple angles, lighting conditions, and wear states reduces the risk of overfitting to pristine exemplars and improves generalization. This approach aligns with published datasets and peer-reviewed work focused on Tunisian plates. [^16][^13]

Finally, systems should maintain a conservative stance on assumptions about ministry codes and temporary plate semantics, particularly where RS is concerned. While ministry identifiers such as 03 and 15 are confirmed, a comprehensive catalog is not publicly consolidated in accessible official sources, and collector descriptions of RS vary. Practitioners should design classification schemas that accommodate uncertainty and allow for future updates without breaking core functionality. [^1][^7][^10]

## Appendices: Examples, Glossary, and Quick Reference

To aid field teams and engineers, this appendix consolidates visual and structural references in a single view.

The table below collates examples across categories, highlighting color, script, and pattern cues.

Table 6: Example Plates Gallery and Characteristics

| Category            | Example Image                                               | Pattern                            | Color              | Key Markers                                                                 |
|---------------------|-------------------------------------------------------------|------------------------------------|--------------------|------------------------------------------------------------------------------|
| Civilian (standard) | See image embedded in Section: Standard Tunisian Plate      | XXX تونس XXXX                     | White on black     | Central “تونس”; three-digit series; four-digit serial. [^1]                 |
| Ministerial         | See image embedded in Specialized Plate Types               | XX - XXXXXX                        | Red on white       | Ministry code (e.g., 03, 15); intra-ministry serial. [^1][^6]               |
| Military            | See image embedded in Specialized Plate Types               | XXXXX                              | White on black     | Tunisian flag at left; numeric-only. [^1][^17]                               |
| Diplomatic (CD)     | See image embedded in Specialized Plate Types               | XX CD س د XX                       | Black on white     | “CD” with Arabic equivalent; country/mission code; sequential digits. [^1][^7][^8] |
| Diplomatic (MD)     | General diplomatic format                                   | XX MD ب د XX                       | Black on white     | “MD” with Arabic equivalent; similar structure to CD. [^1]                   |
| Diplomatic (CMD)    | General diplomatic format                                   | XX CMD ر ب د XX                    | Black on white     | Ambassadorial plates; often right-side “01.” [^1]                            |
| Temporary (RS)      | See image embedded in Specialized Plate Types               | XXXXX ن ت                          | White on black     | “RS” + Arabic “ن ت”; temporary/foreign resident status. [^1][^10]            |
| Dealer test         | General specialized category                                | XXXXX ع ع                          | Black on yellow    | Arabic “ع ع”; dealer testing context. [^1]                                   |
| Rental              | See image embedded in Specialized Plate Types               | XXX تونس XXXX                      | White on blue      | Same numeric structure as civilian; blue background. [^1][^9]                |

Glossary of terms:
- “تونس”: Arabic word for Tunisia, used centrally in civilian plates to indicate country of registration.
- RS: Temporary/foreign resident marker as referenced across sources; exact expansion varies and should be treated as a status indicator rather than a fixed acronym.
- CD/MD/CMD: Latin codes for diplomatic categories—Corps Diplomatique, Mission Diplomatique, and Chef de Mission Diplomatique (ambassadorial).
- Ministerial code: Two-digit identifier on red-on-white government plates indicating the ministry of the vehicle’s归属.

Quick reference dimensions:
- Front (most vehicles): 450 × 100 mm.
- Rear (most vehicles): 520 × 110 mm.
- Rear (two-line alternative): 275 × 200 mm.
- Motorcycle (rear only): 170 × 120 mm.
- Material: Aluminium; embossed characters.
- Tolerances: Oversized fronts (rear dimensions) are tolerated by police. [^1][^18]

---

## References

[^1]: Vehicle registration plates of Tunisia. https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_Tunisia  
[^2]: Vehicle registration plates of Tunisia (IPFS mirror). https://en.wikipedia-on-ipfs.org/wiki/Vehicle_registration_plates_of_Tunisia  
[^3]: ATTT: Plaque d’immatriculation (official, archived). https://web.archive.org/web/20250217201318/https://www.attt.com.tn/page.php?code_menu=58  
[^4]: Wikimedia Commons: Category: License plates of Tunisia. https://commons.wikimedia.org/wiki/Category:License_plates_of_Tunisia  
[^5]: License Plates of the World: Tunisia. http://www.worldlicenseplates.com/world/AF_TUNI.html  
[^6]: Wikimedia: Tunisian 20 Ministerial license plate. https://commons.wikimedia.org/wiki/File:Tunisian_20_Ministerial_license_plate.jpg  
[^7]: License Plate Mania: Tunisia. https://licenseplatemania.com/landenpaginas/tunesie.htm  
[^8]: Wikimedia: Diplomatic CD license plate – Tunisia. https://commons.wikimedia.org/wiki/File:Diplomatic_CD_license_plate_-_Tunisia.jpg  
[^9]: Wikimedia: Tunisia License plate for rental vehicles. https://commons.wikimedia.org/wiki/File:Tunisia_License_plate_for_rental_vehicles.jpg  
[^10]: Wikimedia: Tunisia license plate for foreigners. https://commons.wikimedia.org/wiki/File:Tunisian_license_plate_for_foreigners.jpg  
[^11]: Plate Shack: Tunisia Y2K (diplomatic formats). http://www.plateshack.com/y2k/Tunisia/tunisiay2k.htm  
[^12]: Olav’s Plates: Tunisia submissions. https://www.olavsplates.com/tunisia_submissions.html  
[^13]: ResearchGate: Tunisian License Plate Number Recognition (2015). https://www.researchgate.net/publication/291013211_Tunisian_License_Plate_Number_Recognition  
[^14]: HAL: A Dataset for Tunisian License Plate Detection and Recognition. https://hal.sorbonne-universite.fr/hal-03910186/file/%5B2%5D_PGTLP__A_Dataset_for_Tunisian_License_Plate_Detection_and_Recognition%20%281%29.pdf  
[^15]: HAL: A two-stage deep neural network for multi-norm license plate recognition (includes Tunisia). https://hal.science/hal-03484517/document  
[^16]: World License Plates in Photos: Tunisia, rental (blue plates). https://worldplates.blogspot.com/2011/12/tunisia-blue.html?m=1  
[^17]: Plonk It: Tunisia (identification notes including military flag). https://www.plonkit.net/tunisia  
[^18]: License plate (standard dimensions context). https://en.wikipedia.org/wiki/Vehicle_registration_plate  
[^19]: License-Plates-Shop: Tunisia embossed plate (show plate; dimensions). https://www.license-plates-shop.com/tunisia-/368-tunisia-license-plate-embossed-with-custom-number-or-text.html