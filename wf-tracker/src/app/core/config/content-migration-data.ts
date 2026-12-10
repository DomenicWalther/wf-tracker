/** Confirmed audit renames. Legacy source keys remain in backups for rollback. */
export const CONTENT_KEY_ALIASES: readonly (readonly [string, string])[] = [
  [
    "gear:LandSlide",
    "gear:Landslide Fists"
  ],
  [
    "mod:Sonic Fracture",
    "mod:Sonic Siphon"
  ],
  [
    "gear:EEV-5 Jupiter",
    "gear:EFV-5 Jupiter"
  ],
  [
    "mod:Resonating Quake",
    "mod:Gaseous Quake"
  ],
  [
    "gear:Landslide Prime",
    "gear:Landslide Fists Prime"
  ],
  [
    "gear:Balefire Charge",
    "gear:Balefire Charger"
  ],
  [
    "rj:comp:Zekti:Apoc MK III",
    "rj:comp:Zetki:Apoc MK III"
  ],
  [
    "rj:comp:Zekti:Vort MK III",
    "rj:comp:Zetki:Vort MK III"
  ],
  [
    "cos:Atmos Day Of The Dead",
    "cos:Atomos Day Of The Dead"
  ],
  [
    "rj:comp:Zekti:Talyn MK III",
    "rj:comp:Zetki:Talyn MK III"
  ],
  [
    "rj:comp:Zekti:Laith MK III",
    "rj:comp:Zetki:Laith MK III"
  ],
  [
    "rj:comp:Zekti:Photor MK III",
    "rj:comp:Zetki:Photor MK III"
  ],
  [
    "rj:comp:Zekti:Glazio MK III",
    "rj:comp:Zetki:Glazio MK III"
  ],
  [
    "rj:comp:Zekti:Pulsar MK III",
    "rj:comp:Zetki:Pulsar MK III"
  ],
  [
    "cos:Calaverite Sentinel Wing",
    "cos:Calaverita Sentinel Wing"
  ],
  [
    "rj:comp:Zekti:Reactor MK III",
    "rj:comp:Zetki:Reactor MK III"
  ],
  [
    "cos:Calaverite Sentinel Mask",
    "cos:Calaverita Sentinel Mask"
  ],
  [
    "rj:comp:Zekti:Engines MK III",
    "rj:comp:Zetki:Engines MK III"
  ],
  [
    "rj:comp:Zekti:Plating MK III",
    "rj:comp:Zetki:Plating MK III"
  ],
  [
    "rj:comp:Zekti:Cryophon MK III",
    "rj:comp:Zetki:Cryophon MK III"
  ],
  [
    "rj:comp:Zekti:Carcinnox MK III",
    "rj:comp:Zetki:Carcinnox MK III"
  ],
  [
    "rj:comp:Zekti:Shield Array MK III",
    "rj:comp:Zetki:Shield Array MK III"
  ],
  [
    "rj:comp:Vidar:Engines MK III:Gain 50% boost speed while shield depleted",
    "rj:comp:Vidar:Engines MK III:Gain 100% boost speed while shield depleted"
  ],
  [
    "rj:comp:Lavan:Engines MK III:Gain 20% Top Speed while shields are depleted",
    "rj:comp:Lavan:Engines MK III:Gain 50% Top Speed while shields are depleted"
  ],
  [
    "rj:comp:Zetki:Engines MK III:Tenno gain 20% weapon damage onboard Railjack",
    "rj:comp:Zetki:Engines MK III:Tenno gain 50% weapon damage onboard Railjack"
  ],
  [
    "rj:comp:Zetki:Shield Array MK III:Gain 25% Railjack damage while shield depleted",
    "rj:comp:Zetki:Shield Array MK III:Gain 100% Railjack damage while shield depleted"
  ],
  [
    "rj:comp:Vidar:Engines MK III:Intruders on the Railjack will have their Armor reduced by 10%",
    "rj:comp:Vidar:Engines MK III:Intruders on the Railjack will have their Armor reduced by 50%"
  ],
  [
    "rj:comp:Vidar:Reactor MK III:Tenno gain 50% Speed Boost for 5s when deploying their Archwing",
    "rj:comp:Vidar:Reactor MK III:Tenno gain 50% Speed Boost for 20s when deploying their Archwing"
  ],
  [
    "rj:comp:Lavan:Engines MK III:Tenno gain 500 overshields after being launched from the Slingshot",
    "rj:comp:Lavan:Engines MK III:Tenno gain 1200 overshields after being launched from the Slingshot"
  ],
  [
    "rj:comp:Vidar:Shield Array MK III:Every 10s, shields apply an Electrical proc to all enemies within 50m",
    "rj:comp:Vidar:Shield Array MK III:Every 10s, shields apply an Electrical proc to all enemies within 100m"
  ],
  [
    "rj:comp:Lavan:Shield Array MK III:Gain 1000% of Energy consumed using Battle Mods is converted to Shields",
    "rj:comp:Lavan:Shield Array MK III:Gain 1500% of Energy consumed using Battle Mods is converted to Shields"
  ],
  [
    "rj:comp:Lavan:Reactor MK III:Tenno gain 50% Damage increase for 5s after being launched from the Slingshot",
    "rj:comp:Lavan:Reactor MK III:Tenno gain 50% Damage increase for 20s after being launched from the Slingshot"
  ]
];

/** Before the December refresh: new relics must not inherit an older code's check. */
export const LEGACY_RELICS: Readonly<Record<string, readonly string[]>> = {
  "Lith": "A1 A2 A3 A4 A5 A6 A7 A8 A9 A10 B1 B2 B3 B4 B5 B6 B7 B8 B9 B10 B11 C1 C2 C3 C4 C5 C6 C7 C8 C9 C10 C11 C12 C13 D1 D2 D3 D4 D5 D6 D7 E1 E2 F1 F2 F3 G1 G2 G3 G4 G5 G6 G7 G8 G9 G10 G11 G12 G13 G14 H1 H2 H3 H4 H5 H6 H7 H8 H9 H10 I1 K1 K2 K3 K4 K5 K6 K7 K8 K9 K10 K11 K12 L1 L2 L3 L4 L5 L6 M1 M2 M3 M4 M5 M6 M7 M8 M9 N1 N2 N3 N4 N5 N6 N7 N8 N9 N10 N11 N12 N13 N14 N15 N16 N17 N18 O1 O2 O3 O4 P1 P2 P3 P4 P5 P6 P7 P8 P9 Q1 Q2 R1 R2 R3 R4 R5 S1 S2 S3 S4 S5 S6 S7 S8 S9 S10 S11 S12 S13 S14 S15 S16 S17 T1 T2 T3 T4 T5 T6 T7 T8 T9 T10 T11 T12 T13 V1 V2 V3 V4 V5 V6 V7 V8 V9 V10 W1 W2 W3 W4 X1 Y1 Z1 Z2 Z3 Z4".split(' '),
  "Meso": "A1 A2 A3 A4 A5 A6 A7 A8 A9 B1 B2 B3 B4 B5 B6 B7 B8 B9 B10 C1 C2 C3 C4 C5 C6 C7 C8 C9 C10 D1 D2 D3 D4 D5 D6 D7 E1 E2 E3 E4 E5 E6 F1 F2 F3 F4 F5 G1 G2 G3 G4 G5 G6 G7 G8 G9 G10 H1 H2 H3 H4 H5 H6 H7 H8 I1 I2 K1 K2 K3 K4 K5 K6 K7 L1 L2 L3 M1 M2 M3 M4 M5 N1 N2 N3 N4 N5 N6 N7 N8 N9 N10 N11 N12 N13 N14 N15 N16 N17 O1 O2 O3 O4 O5 O6 P1 P2 P3 P4 P5 P6 P7 P8 P9 P10 P11 P12 P13 P14 P15 P16 P17 R1 R2 R3 R4 R5 R6 S1 S2 S3 S4 S5 S6 S7 S8 S9 S10 S11 S12 S13 S14 S15 T1 T2 T3 T4 T5 T6 T7 T8 V1 V2 V3 V4 V5 V6 V7 V8 V9 V10 V11 V12 V13 V14 W1 W2 W3 W4 W5 X1 Y1 Z1 Z2 Z3 Z4 Z5".split(' '),
  "Neo": "A1 A2 A3 A4 A5 A6 A7 A8 A9 A10 A11 A12 A13 A14 A15 B1 B2 B3 B4 B5 B6 B7 B8 B9 C1 C2 C3 C4 C5 C6 C7 D1 D2 D3 D4 D5 D6 D7 D8 D9 D10 E1 E2 E3 E4 F1 F2 F3 G1 G2 G3 G4 G5 G6 G7 G8 G9 H1 H2 H3 H4 I1 I2 I3 K1 K2 K3 K4 K5 K6 K7 K8 K9 L1 L2 L3 L4 M1 M2 M3 M4 M5 N1 N2 N3 N4 N5 N6 N7 N8 N9 N10 N11 N12 N13 N14 N15 N16 N17 N18 N19 N20 N21 N22 N23 O1 O2 O3 P1 P2 P3 P4 P5 P6 P7 P8 P9 Q1 R1 R2 R3 R4 R5 S1 S2 S3 S5 S6 S7 S8 S9 S10 S11 S12 S13 S14 S15 S16 S17 S18 S19 T1 T2 T3 T4 T5 T6 T7 T8 T9 T10 V1 V2 V3 V4 V5 V6 V7 V8 V9 V10 W1 W2 X1 Z1 Z2 Z3 Z4 Z5 Z6 Z7 Z8 Z9 Z10 Z11".split(' '),
  "Axi": "A1 A2 A3 A4 A5 A6 A7 A8 A9 A10 A11 A12 A13 A14 A15 A16 A17 A18 A19 A20 B1 B2 B3 B4 B5 B6 B7 B8 B9 C1 C2 C3 C4 C5 C6 C7 C8 C9 C10 D1 D2 D3 D4 D5 E1 E2 F1 F2 F3 G1 G2 G3 G4 G5 G6 G7 G8 G9 G10 G11 G12 G13 G14 H1 H2 H3 H4 H5 H6 H7 H8 I I1 I2 I3 II III IV K1 K2 K3 K4 K5 K6 K7 K8 K9 K10 K11 K12 L1 L2 L3 L4 L5 L6 M1 M2 M3 M4 M5 M6 N1 N2 N3 N4 N5 N6 N7 N8 N9 N10 N11 N12 N13 O1 O2 O3 O4 O5 O6 P1 P2 P3 P4 P5 P6 P7 P8 P9 R1 R2 R3 R4 S1 S2 S3 S4 S5 S6 S7 S8 S9 S10 S11 S12 S13 S14 S15 S16 S17 S18 S19 T1 T2 T3 T4 T5 T6 T7 T8 T9 T10 T11 T12 T13 V1 V2 V3 V4 V5 V6 V7 V8 V9 V10 V11 V12 V13 Vanguard C1 Vanguard E1 Vanguard M1 Vanguard P1 W1 W2 W3 W4 Y1 Y2 Z1 Z2".split(' '),
};
