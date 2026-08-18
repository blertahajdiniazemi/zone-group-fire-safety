#!/usr/bin/env python3
"""
Generates the illustration set for Zone Group Fire & Safety.

Same technique as the Zone Real Estate artwork: a dark gradient ground,
a soft radial glow, a blurred bloom copy of the linework underneath a
crisp copy, a floor line, and a faded mirrored reflection. Only the
palette and the subjects change.

Run once:  python3 build_images.py
"""

import os

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "images")

BG_A, BG_B = "#251212", "#160D0D"
PRIMARY, SECONDARY = "#E55353", "#FF8A4C"

SCAFFOLD = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
<defs>
  <linearGradient id="bg{i}" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="{bga}"/>
    <stop offset="100%" stop-color="{bgb}"/>
  </linearGradient>
  <radialGradient id="glow{i}" cx="{gx}" cy="{gy}" r="60%">
    <stop offset="0%" stop-color="{primary}" stop-opacity="0.30"/>
    <stop offset="52%" stop-color="{secondary}" stop-opacity="0.11"/>
    <stop offset="100%" stop-color="{bgb}" stop-opacity="0"/>
  </radialGradient>
  <!-- userSpaceOnUse, not objectBoundingBox: a perfectly horizontal or
       vertical stroke has a zero-height bounding box, and an object-box
       gradient on a degenerate box makes the element disappear. This
       also gives the whole drawing one consistent light direction. -->
  <linearGradient id="line{i}" gradientUnits="userSpaceOnUse"
                  x1="120" y1="110" x2="690" y2="470">
    <stop offset="0%" stop-color="{primary}"/>
    <stop offset="100%" stop-color="{secondary}"/>
  </linearGradient>
  <linearGradient id="fade{i}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#fff" stop-opacity="0.34"/>
    <stop offset="100%" stop-color="#fff" stop-opacity="0"/>
  </linearGradient>
  <mask id="refmask{i}">
    <rect x="0" y="470" width="800" height="130" fill="url(#fade{i})"/>
  </mask>
  <filter id="soft{i}" x="-20%" y="-20%" width="140%" height="140%">
    <feGaussianBlur stdDeviation="7"/>
  </filter>
</defs>

<rect width="800" height="600" fill="url(#bg{i})"/>
<rect width="800" height="600" fill="url(#glow{i})"/>

<!-- soft bloom copy of the linework -->
<g stroke="url(#line{i})" fill="none" stroke-width="7" stroke-linejoin="round"
   stroke-linecap="round" filter="url(#soft{i})" opacity="0.42">
{art}
</g>

<!-- crisp linework -->
<g stroke="url(#line{i})" fill="none" stroke-width="2.6" stroke-linejoin="round"
   stroke-linecap="round">
{art}
</g>

<!-- floor line -->
<path d="M0 470 H800" stroke="{secondary}" stroke-width="1.6" fill="none" opacity="0.42"/>

<!-- faded reflection -->
<g mask="url(#refmask{i})">
  <g transform="translate(0 940) scale(1 -1)">
    <g stroke="url(#line{i})" fill="none" stroke-width="2.2" stroke-linejoin="round"
       stroke-linecap="round" opacity="0.8">
{art}
    </g>
  </g>
</g>
</svg>
"""


# ---------------------------------------------------------------------
# Subjects. Each is drawn inside roughly x 110–690, y 120–470, so the
# floor line and reflection land consistently across the set.
# ---------------------------------------------------------------------

DETEKTIM_ZJARRI = """
<path d="M110 148 H690"/>
<path d="M258 148 L268 180 H332 L342 148"/>
<ellipse cx="300" cy="180" rx="34" ry="8"/>
<ellipse cx="300" cy="180" rx="18" ry="4.5" stroke-width="1.4"/>
<circle cx="300" cy="180" r="3.6"/>
<path d="M268 188 L228 292" stroke-width="1.3" stroke-dasharray="6 9"/>
<path d="M332 188 L372 292" stroke-width="1.3" stroke-dasharray="6 9"/>
<path d="M228 292 Q300 312 372 292" stroke-width="1.3" stroke-dasharray="6 9"/>
<path d="M408 148 L416 174 H468 L476 148"/>
<ellipse cx="442" cy="174" rx="28" ry="7"/>
<circle cx="442" cy="174" r="3"/>
<path d="M300 148 V126 H600 V236" stroke-width="1.4"/>
<path d="M442 148 V126" stroke-width="1.4"/>
<rect x="556" y="236" width="88" height="104" rx="9"/>
<circle cx="600" cy="278" r="17"/>
<circle cx="600" cy="278" r="6" stroke-width="1.4"/>
<path d="M572 312 H628" stroke-width="1.4"/>
<path d="M600 340 V470" stroke-width="1.4" stroke-dasharray="7 10"/>
"""

DETEKTIM_TYMI = """
<path d="M110 138 H690"/>
<path d="M338 166 L344 138 H456 L462 166"/>
<ellipse cx="400" cy="172" rx="76" ry="20"/>
<ellipse cx="400" cy="172" rx="52" ry="13" stroke-width="1.6"/>
<ellipse cx="400" cy="172" rx="28" ry="7" stroke-width="1.4"/>
<circle cx="400" cy="172" r="4"/>
<path d="M336 178 A76 20 0 0 0 352 186" stroke-width="1.3"/>
<path d="M464 178 A76 20 0 0 1 448 186" stroke-width="1.3"/>
<ellipse cx="400" cy="256" rx="122" ry="30" stroke-width="1.3" stroke-dasharray="5 10"/>
<ellipse cx="400" cy="322" rx="176" ry="43" stroke-width="1.2" stroke-dasharray="5 10"/>
<path d="M352 400 C330 364 382 352 360 314 C344 286 380 274 368 244" stroke-width="1.8"/>
<path d="M448 414 C472 378 420 364 442 326 C458 298 422 286 434 254" stroke-width="1.8"/>
<path d="M400 430 C384 398 416 386 400 356" stroke-width="1.5" opacity="0.8"/>
"""

ALARM_ZJARRI = """
<path d="M150 120 V470"/>
<path d="M150 200 H236" stroke-width="1.3"/>
<rect x="290" y="196" width="128" height="128" rx="16"/>
<circle cx="354" cy="260" r="40"/>
<circle cx="354" cy="260" r="19" stroke-width="1.6"/>
<circle cx="354" cy="260" r="5"/>
<path d="M312 218 A60 60 0 0 0 312 302" stroke-width="1.3"/>
<path d="M396 218 A60 60 0 0 1 396 302" stroke-width="1.3"/>
<path d="M436 214 A72 72 0 0 1 436 306" stroke-width="1.6"/>
<path d="M464 190 A104 104 0 0 1 464 330" stroke-width="1.4"/>
<path d="M492 166 A136 136 0 0 1 492 354" stroke-width="1.2"/>
<rect x="316" y="132" width="76" height="42" rx="9"/>
<circle cx="354" cy="153" r="10" stroke-width="1.6"/>
<path d="M354 132 V110 M312 142 L292 126 M396 142 L416 126" stroke-width="1.4"/>
<path d="M354 174 V196" stroke-width="1.4"/>
<path d="M236 200 V470" stroke-width="1.3" stroke-dasharray="7 10"/>
"""

NDRICIM_EMERGJENT = """
<path d="M110 140 H690"/>
<rect x="258" y="146" width="140" height="32" rx="9"/>
<path d="M282 178 V190 M310 178 V190 M338 178 V190 M366 178 V190" stroke-width="1.4"/>
<circle cx="386" cy="162" r="4"/>
<path d="M264 182 L188 424" stroke-width="1.4" stroke-dasharray="7 10"/>
<path d="M392 182 L468 424" stroke-width="1.4" stroke-dasharray="7 10"/>
<path d="M300 182 L262 424" stroke-width="1.2" stroke-dasharray="4 12"/>
<path d="M356 182 L394 424" stroke-width="1.2" stroke-dasharray="4 12"/>
<path d="M188 424 H468" stroke-width="1.3" stroke-dasharray="7 10"/>
<path d="M560 140 V186" stroke-width="1.4"/>
<rect x="500" y="186" width="132" height="62" rx="9"/>
<circle cx="528" cy="204" r="5.5"/>
<path d="M525 213 L519 228 L512 240 M525 218 L536 227 L541 240 M519 228 L536 221" stroke-width="1.8"/>
<path d="M566 217 H606 M596 207 L608 217 L596 227" stroke-width="1.8"/>
<circle cx="622" cy="238" r="3.4"/>
"""

SINJALISTIKE_EVAKUIM = """
<rect x="132" y="196" width="152" height="92" rx="11"/>
<circle cx="176" cy="222" r="6"/>
<path d="M173 232 L166 250 L158 264 M173 238 L186 250 L192 266 M166 250 L186 242" stroke-width="1.8"/>
<path d="M218 242 H258 M248 232 L260 242 L248 252" stroke-width="1.8"/>
<path d="M208 288 V444" stroke-width="1.6"/>
<path d="M182 444 H234" stroke-width="1.6"/>
<rect x="324" y="196" width="152" height="92" rx="11"/>
<path d="M352 262 H378 V246 H404 V230 H430 V214 H452" stroke-width="1.8"/>
<path d="M400 288 V444" stroke-width="1.6"/>
<path d="M374 444 H426" stroke-width="1.6"/>
<rect x="516" y="196" width="152" height="92" rx="11"/>
<circle cx="592" cy="242" r="25" stroke-width="1.8"/>
<circle cx="592" cy="212" r="5"/>
<circle cx="592" cy="272" r="5"/>
<circle cx="562" cy="242" r="5"/>
<circle cx="622" cy="242" r="5"/>
<path d="M592 288 V444" stroke-width="1.6"/>
<path d="M566 444 H618" stroke-width="1.6"/>
"""

PAJISJE_ZJARRI = """
<rect x="238" y="232" width="80" height="176" rx="30"/>
<path d="M238 292 H318" stroke-width="1.4"/>
<path d="M238 344 H318" stroke-width="1.4"/>
<rect x="264" y="204" width="28" height="30" rx="6"/>
<path d="M256 204 H300" stroke-width="1.8"/>
<path d="M262 192 H294" stroke-width="1.8"/>
<circle cx="312" cy="198" r="10"/>
<path d="M300 210 C342 216 348 254 316 268" stroke-width="1.8"/>
<path d="M228 408 H328" stroke-width="1.8"/>
<rect x="416" y="196" width="192" height="212" rx="11"/>
<path d="M512 196 V408" stroke-width="1.6"/>
<rect x="436" y="220" width="58" height="86" rx="5" stroke-width="1.4"/>
<circle cx="500" cy="302" r="5"/>
<circle cx="560" cy="296" r="46"/>
<circle cx="560" cy="296" r="18" stroke-width="1.6"/>
<path d="M560 342 V408" stroke-width="1.4"/>
<rect x="470" y="152" width="84" height="32" rx="7" stroke-width="1.8"/>
<path d="M512 184 V196" stroke-width="1.4"/>
"""

INTEGRIM_SISTEMESH = """
<rect x="326" y="252" width="148" height="96" rx="13"/>
<path d="M350 282 H450" stroke-width="1.4"/>
<circle cx="358" cy="318" r="4"/>
<circle cx="380" cy="318" r="4"/>
<circle cx="402" cy="318" r="4"/>
<circle cx="424" cy="318" r="4"/>
<rect x="146" y="158" width="92" height="66" rx="10"/>
<path d="M170 190 H214 M192 174 V206" stroke-width="1.4"/>
<rect x="354" y="126" width="92" height="66" rx="10"/>
<path d="M378 158 H422" stroke-width="1.4"/>
<circle cx="400" cy="158" r="11" stroke-width="1.4"/>
<rect x="562" y="158" width="92" height="66" rx="10"/>
<path d="M584 208 V174 L608 190 V174 L632 190 V174" stroke-width="1.4"/>
<rect x="166" y="368" width="92" height="66" rx="10"/>
<circle cx="212" cy="401" r="16" stroke-width="1.4"/>
<path d="M212 391 V401 L220 407" stroke-width="1.4"/>
<rect x="542" y="368" width="92" height="66" rx="10"/>
<path d="M566 400 H610 M598 388 L612 400 L598 412" stroke-width="1.4"/>
<path d="M326 288 L280 224 H238" stroke-width="1.4" stroke-dasharray="6 8"/>
<path d="M400 252 V192" stroke-width="1.4" stroke-dasharray="6 8"/>
<path d="M474 288 L520 224 H562" stroke-width="1.4" stroke-dasharray="6 8"/>
<path d="M348 348 L300 396 H258" stroke-width="1.4" stroke-dasharray="6 8"/>
<path d="M452 348 L500 396 H542" stroke-width="1.4" stroke-dasharray="6 8"/>
"""

INSPEKTIM_TESTIM = """
<path d="M110 136 H690"/>
<path d="M242 162 L248 136 H332 L338 162"/>
<ellipse cx="290" cy="168" rx="52" ry="14"/>
<ellipse cx="290" cy="168" rx="26" ry="7" stroke-width="1.5"/>
<circle cx="290" cy="168" r="3.4"/>
<path d="M262 186 L276 200 L262 214 L248 200 Z" stroke-width="1.8"/>
<path d="M268 208 L376 424" stroke-width="2.4"/>
<path d="M368 410 L396 424 L376 442" stroke-width="1.6"/>
<rect x="452" y="182" width="180" height="230" rx="12"/>
<rect x="512" y="168" width="60" height="26" rx="7"/>
<path d="M508 240 H602" stroke-width="1.5"/>
<path d="M508 288 H602" stroke-width="1.5"/>
<path d="M508 336 H602" stroke-width="1.5"/>
<path d="M474 234 L482 242 L494 226" stroke-width="2"/>
<path d="M474 282 L482 290 L494 274" stroke-width="2"/>
<path d="M474 330 L482 338 L494 322" stroke-width="2"/>
<path d="M508 380 H560" stroke-width="1.5"/>
"""

MIREMBAJTJE_SERVIS = """
<rect x="176" y="164" width="234" height="260" rx="13"/>
<path d="M410 164 L520 204 V424 L410 424" stroke-width="1.8"/>
<path d="M410 204 H520" stroke-width="1.3" stroke-dasharray="5 8"/>
<rect x="206" y="192" width="128" height="74" rx="7"/>
<path d="M222 216 H318 M222 236 H286" stroke-width="1.3"/>
<circle cx="368" cy="204" r="5"/>
<circle cx="368" cy="228" r="5"/>
<circle cx="368" cy="252" r="5"/>
<rect x="206" y="292" width="180" height="106" rx="7"/>
<path d="M206 328 H386 M206 364 H386 M266 292 V398 M326 292 V398" stroke-width="1.3"/>
<rect x="540" y="272" width="124" height="158" rx="13"/>
<rect x="560" y="292" width="84" height="48" rx="6" stroke-width="1.4"/>
<circle cx="602" cy="386" r="24"/>
<path d="M602 386 L616 371" stroke-width="1.6"/>
<path d="M572 272 C560 232 596 226 604 190" stroke-width="1.8"/>
<path d="M632 272 C646 236 612 224 606 190" stroke-width="1.8"/>
<circle cx="605" cy="182" r="8" stroke-width="1.6"/>
"""

PANEL_DETEKTIM = """
<path d="M110 132 H690"/>
<path d="M212 158 L218 132 H286 L292 158"/>
<ellipse cx="252" cy="162" rx="42" ry="11"/>
<ellipse cx="252" cy="162" rx="21" ry="5.5" stroke-width="1.4"/>
<circle cx="252" cy="162" r="3"/>
<path d="M508 158 L514 132 H582 L588 158"/>
<ellipse cx="548" cy="162" rx="42" ry="11"/>
<ellipse cx="548" cy="162" rx="21" ry="5.5" stroke-width="1.4"/>
<circle cx="548" cy="162" r="3"/>
<path d="M252 132 V112 H548 V132" stroke-width="1.4"/>
<path d="M400 112 V196" stroke-width="1.4"/>
<rect x="296" y="196" width="208" height="188" rx="12"/>
<rect x="320" y="220" width="120" height="60" rx="6"/>
<path d="M336 242 H424 M336 260 H392" stroke-width="1.3"/>
<circle cx="472" cy="228" r="5"/>
<circle cx="472" cy="250" r="5"/>
<circle cx="472" cy="272" r="5"/>
<rect x="320" y="302" width="164" height="60" rx="6"/>
<path d="M320 332 H484 M374 302 V362 M430 302 V362" stroke-width="1.3"/>
<path d="M400 384 V470" stroke-width="1.4" stroke-dasharray="7 10"/>
<path d="M504 240 H600 V300" stroke-width="1.4" stroke-dasharray="6 8"/>
<rect x="566" y="300" width="68" height="82" rx="8"/>
<circle cx="600" cy="332" r="13"/>
<path d="M578 360 H622" stroke-width="1.4"/>
<path d="M296 240 H200 V300" stroke-width="1.4" stroke-dasharray="6 8"/>
<circle cx="200" cy="316" r="16"/>
<circle cx="200" cy="316" r="6" stroke-width="1.4"/>
"""

NDRICIM_EVAKUIM = """
<path d="M104 108 L296 246 V416 L104 484"/>
<path d="M696 108 L504 246 V416 L696 484"/>
<path d="M296 246 H504" stroke-width="1.6"/>
<path d="M296 416 H504" stroke-width="1.6"/>
<rect x="352" y="276" width="96" height="140" rx="5"/>
<circle cx="432" cy="348" r="4"/>
<rect x="366" y="236" width="68" height="30" rx="6"/>
<path d="M382 251 H418 M410 243 L420 251 L410 259" stroke-width="1.6"/>
<rect x="330" y="196" width="140" height="18" rx="5" stroke-width="1.8"/>
<rect x="278" y="158" width="76" height="16" rx="5" stroke-width="1.6"/>
<rect x="446" y="158" width="76" height="16" rx="5" stroke-width="1.6"/>
<rect x="212" y="112" width="66" height="14" rx="4" stroke-width="1.4"/>
<rect x="522" y="112" width="66" height="14" rx="4" stroke-width="1.4"/>
<path d="M400 484 V416" stroke-width="1.8" stroke-dasharray="9 11"/>
<path d="M386 452 L400 438 L414 452" stroke-width="1.6"/>
<path d="M296 340 L268 340" stroke-width="1.4"/>
<path d="M504 340 L532 340" stroke-width="1.4"/>
<circle cx="256" cy="340" r="4"/>
<circle cx="544" cy="340" r="4"/>
"""


IMAGES = [
    ("detektim-zjarri.svg",      DETEKTIM_ZJARRI,      "42%", "30%"),
    ("detektim-tymi.svg",        DETEKTIM_TYMI,        "50%", "32%"),
    ("alarm-zjarri.svg",         ALARM_ZJARRI,         "44%", "42%"),
    ("ndricim-emergjent.svg",    NDRICIM_EMERGJENT,    "40%", "30%"),
    ("sinjalistike-evakuim.svg", SINJALISTIKE_EVAKUIM, "50%", "40%"),
    ("pajisje-zjarri.svg",       PAJISJE_ZJARRI,       "46%", "48%"),
    ("integrim-sistemesh.svg",   INTEGRIM_SISTEMESH,   "50%", "50%"),
    ("inspektim-testim.svg",     INSPEKTIM_TESTIM,     "44%", "36%"),
    ("mirembajtje-servis.svg",   MIREMBAJTJE_SERVIS,   "46%", "48%"),
    ("panel-detektim.svg",       PANEL_DETEKTIM,       "50%", "38%"),
    ("ndricim-evakuim.svg",      NDRICIM_EVAKUIM,      "50%", "44%"),
]


def main():
    os.makedirs(OUT, exist_ok=True)
    for index, (name, art, gx, gy) in enumerate(IMAGES, start=1):
        svg = SCAFFOLD.format(
            i=index, art=art.strip("\n"),
            bga=BG_A, bgb=BG_B, primary=PRIMARY, secondary=SECONDARY,
            gx=gx, gy=gy,
        )
        with open(os.path.join(OUT, name), "w", encoding="utf-8") as handle:
            handle.write(svg)
        print("wrote", name)


if __name__ == "__main__":
    main()
