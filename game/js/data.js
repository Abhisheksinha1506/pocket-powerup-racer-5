'use strict';
const DATA = {
  "powerups": {
    "Nitro": {
      "color": "#39e07a",
      "desc": "speed boost above top speed; invulnerable"
    },
    "Barge": {
      "color": "#ff5533",
      "desc": "short-range AoE ring, knocks cars sideways"
    },
    "Shunt": {
      "color": "#ff2244",
      "desc": "homing projectile, flips target"
    },
    "Shock": {
      "color": "#3399ff",
      "desc": "dome AoE ahead of race leader, slows"
    },
    "Mine": {
      "color": "#ffaa22",
      "desc": "dropped hazard, explodes on contact"
    },
    "Bolt": {
      "color": "#aaddff",
      "desc": "straight-line projectile x3"
    },
    "Repair": {
      "color": "#55ff88",
      "desc": "restores 3 health bars"
    },
    "Shield": {
      "color": "#ffffff",
      "desc": "10s invulnerable, double mass"
    }
  },
  "classes": {
    "C": {
      "name": "Class C",
      "speed": 1.0,
      "health": 5,
      "mass": 1.0
    },
    "B": {
      "name": "Class B",
      "speed": 1.12,
      "health": 6,
      "mass": 1.1
    },
    "A": {
      "name": "Class A",
      "speed": 1.25,
      "health": 7,
      "mass": 1.2
    },
    "S": {
      "name": "Supercar",
      "speed": 1.4,
      "health": 8,
      "mass": 1.3
    }
  },
  "cars": [
    {
      "name": "Corvane M9 Tuned",
      "cls": "A",
      "color": "#3366cc"
    },
    {
      "name": "Corvane M9 Drift",
      "cls": "B",
      "color": "#cc3333"
    },
    {
      "name": "Tarn Orbit RS Race",
      "cls": "B",
      "color": "#44aa55"
    },
    {
      "name": "Bison Charger-8",
      "cls": "S",
      "color": "#ddaa22"
    },
    {
      "name": "Desire",
      "cls": "C",
      "color": "#aa44cc"
    },
    {
      "name": "Brawler",
      "cls": "B",
      "color": "#8888ff"
    }
  ],
  "events": [
    {
      "name": "CITY BREACH OPENER",
      "track": "Barcelona City Breach Wet",
      "diff": "Beginner",
      "laps": 2,
      "cars": 10,
      "goal": "Finish Race"
    },
    {
      "name": "CARGO RUN",
      "track": "LA Docks Cargo Run",
      "diff": "Easy",
      "laps": 3,
      "cars": 12,
      "goal": "Beat the No.1 seed"
    },
    {
      "name": "RUSSIAN STEPS",
      "track": "SF Russian Hill Russian Steps",
      "diff": "Easy",
      "laps": 3,
      "cars": 12,
      "goal": "Finish top 4"
    },
    {
      "name": "SPEEDWAY TRIAL",
      "track": "Barcelona Oval Speedway",
      "diff": "Medium",
      "laps": 3,
      "cars": 12,
      "goal": "Finish top 3"
    },
    {
      "name": "URBAN BELT REMATCH",
      "track": "Hackney Urban Belt",
      "diff": "Medium",
      "laps": 3,
      "cars": 12,
      "goal": "Beat Merrick"
    },
    {
      "name": "CABLE CAR CHASE",
      "track": "SF Russian Hill Cable Car Chase",
      "diff": "Medium",
      "laps": 3,
      "cars": 12,
      "goal": "Win Race"
    },
    {
      "name": "BELT REVERSE",
      "track": "Hackney Urban Belt Reverse",
      "diff": "Medium",
      "laps": 3,
      "cars": 12,
      "goal": "Finish top 3"
    },
    {
      "name": "BADLANDS TRAVERSE",
      "track": "Amboy Badlands Traverse",
      "diff": "Hard",
      "laps": 3,
      "cars": 12,
      "goal": "Finish top 4"
    },
    {
      "name": "ROUTE 66 SHOWDOWN",
      "track": "Amboy Route 66",
      "diff": "Hard",
      "laps": 3,
      "cars": 12,
      "goal": "Win Race"
    },
    {
      "name": "BELT GRAND PRIX",
      "track": "Hackney Urban Belt",
      "diff": "Hard",
      "laps": 3,
      "cars": 12,
      "goal": "Win Race"
    },
    {
      "name": "CHALLENGE: GET FANS",
      "track": "Amboy Route 66",
      "diff": "Challenge",
      "laps": 2,
      "cars": 10,
      "goal": "Earn fans for medals"
    },
    {
      "name": "CHALLENGE: DRIFT KING",
      "track": "SF Russian Hill Cable Car Chase",
      "diff": "Challenge",
      "laps": 2,
      "cars": 10,
      "goal": "Drift for fans"
    },
    {
      "name": "CHALLENGE: NITRO OVERTAKE",
      "track": "Barcelona Oval Speedway",
      "diff": "Challenge",
      "laps": 2,
      "cars": 10,
      "goal": "Overtake with nitro"
    }
  ],
  "tracks": {
    "Barcelona City Breach Wet": [
      [
        120,
        620
      ],
      [
        200,
        300
      ],
      [
        420,
        160
      ],
      [
        680,
        220
      ],
      [
        820,
        420
      ],
      [
        700,
        600
      ],
      [
        460,
        660
      ],
      [
        240,
        580
      ],
      [
        140,
        540
      ]
    ],
    "LA Docks Cargo Run": [
      [
        160,
        620
      ],
      [
        140,
        340
      ],
      [
        360,
        200
      ],
      [
        640,
        180
      ],
      [
        820,
        340
      ],
      [
        780,
        560
      ],
      [
        560,
        660
      ],
      [
        320,
        640
      ],
      [
        200,
        600
      ]
    ],
    "SF Russian Hill Russian Steps": [
      [
        822.0,
        666.0
      ],
      [
        822.0,
        306.0
      ],
      [
        642.0,
        198.0
      ],
      [
        408.0,
        162.0
      ],
      [
        210.0,
        234.0
      ],
      [
        138.0,
        414.0
      ],
      [
        264.0,
        540.0
      ],
      [
        480.0,
        594.0
      ],
      [
        696.0,
        576.0
      ],
      [
        840.0,
        540.0
      ]
    ],
    "Barcelona Oval Speedway": [
      [
        140,
        640
      ],
      [
        140,
        360
      ],
      [
        320,
        200
      ],
      [
        600,
        180
      ],
      [
        800,
        320
      ],
      [
        780,
        540
      ],
      [
        560,
        640
      ],
      [
        320,
        660
      ],
      [
        160,
        600
      ]
    ],
    "Hackney Urban Belt": [
      [
        100,
        700
      ],
      [
        100,
        300
      ],
      [
        300,
        180
      ],
      [
        560,
        140
      ],
      [
        780,
        220
      ],
      [
        860,
        420
      ],
      [
        720,
        560
      ],
      [
        480,
        620
      ],
      [
        240,
        600
      ],
      [
        80,
        560
      ]
    ],
    "SF Russian Hill Cable Car Chase": [
      [
        840,
        650
      ],
      [
        800,
        380
      ],
      [
        620,
        240
      ],
      [
        340,
        220
      ],
      [
        140,
        360
      ],
      [
        120,
        560
      ],
      [
        360,
        660
      ],
      [
        660,
        680
      ],
      [
        820,
        640
      ]
    ],
    "Hackney Urban Belt Reverse": [
      [
        80,
        560
      ],
      [
        240,
        600
      ],
      [
        480,
        620
      ],
      [
        720,
        560
      ],
      [
        860,
        420
      ],
      [
        780,
        220
      ],
      [
        560,
        140
      ],
      [
        300,
        180
      ],
      [
        100,
        300
      ],
      [
        100,
        700
      ]
    ],
    "Amboy Badlands Traverse": [
      [
        66.00000000000006,
        705.0
      ],
      [
        66.00000000000006,
        429.0
      ],
      [
        273.0,
        222.0
      ],
      [
        572.0,
        176.0
      ],
      [
        825.0,
        314.0
      ],
      [
        917.0,
        544.0
      ],
      [
        664.0,
        705.0
      ],
      [
        342.0,
        728.0
      ],
      [
        135.0,
        682.0
      ]
    ],
    "Amboy Route 66": [
      [
        120,
        660
      ],
      [
        120,
        420
      ],
      [
        300,
        240
      ],
      [
        560,
        200
      ],
      [
        780,
        320
      ],
      [
        860,
        520
      ],
      [
        640,
        660
      ],
      [
        360,
        680
      ],
      [
        180,
        640
      ]
    ]
  },
  "physics": {
    "accel": 60,
    "brake": 140,
    "maxSpeed": 190,
    "reverse": 60,
    "turnRate": 2.6,
    "grip": 6.0,
    "offroadMul": 0.45,
    "nitroMul": 1.8,
    "nitroTime": 1.6,
    "shieldTime": 10,
    "mineLife": 12,
    "shuntLife": 8,
    "bargeRange": 46
  },
  "fans": {
    "hit": 6,
    "shunt": 6,
    "shock": 5,
    "nitroOvertake": 8,
    "finishBase": 50,
    "winBonus": 200,
    "goalBonus": 300
  },
  "lapsDefault": 2
};
if (typeof module !== 'undefined') module.exports = DATA;
