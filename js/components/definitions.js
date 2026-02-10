// Component type definitions
// Each type has: id, name, category, pins (relative to pin 1 at 0,0), body shape, color

export const componentDefinitions = [
    // ===== PASSIVE COMPONENTS =====
    {
        id: 'resistor',
        name: 'Resistor',
        category: 'Passive',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 3, row: 0, label: '2' }
        ],
        body: {
            type: 'rect',
            width: 3,
            height: 0.6
        },
        color: '#D2B48C'
    },
    {
        id: 'resistor-small',
        name: 'Resistor (Small)',
        category: 'Passive',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 2, row: 0, label: '2' }
        ],
        body: {
            type: 'rect',
            width: 2,
            height: 0.6
        },
        color: '#D2B48C'
    },
    {
        id: 'capacitor-ceramic',
        name: 'Ceramic Capacitor',
        category: 'Passive',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 1, row: 0, label: '2' }
        ],
        body: {
            type: 'rect',
            width: 1,
            height: 0.8
        },
        color: '#FFE4B5'
    },
    {
        id: 'capacitor-electrolytic',
        name: 'Electrolytic Capacitor',
        category: 'Passive',
        pins: [
            { col: 0, row: 0, label: '+' },
            { col: 1, row: 0, label: '-' }
        ],
        body: {
            type: 'circle',
            radius: 0.7
        },
        color: '#4682B4'
    },

    // ===== SEMICONDUCTORS =====
    {
        id: 'diode',
        name: 'Diode',
        category: 'Semiconductors',
        pins: [
            { col: 0, row: 0, label: 'A' },
            { col: 2, row: 0, label: 'K' }
        ],
        body: {
            type: 'rect',
            width: 2,
            height: 0.6
        },
        color: '#000000'
    },
    {
        id: 'led',
        name: 'LED',
        category: 'Semiconductors',
        pins: [
            { col: 0, row: 0, label: '+' },
            { col: 1, row: 0, label: '-' }
        ],
        body: {
            type: 'circle',
            radius: 0.5
        },
        color: '#FF6B6B'
    },
    {
        id: 'transistor-to92',
        name: 'Transistor (TO-92)',
        category: 'Semiconductors',
        pins: [
            { col: 0, row: 0, label: 'E' },
            { col: 1, row: 0, label: 'B' },
            { col: 2, row: 0, label: 'C' }
        ],
        body: {
            type: 'rect',
            width: 2,
            height: 0.8
        },
        color: '#2C3E50'
    },

    // ===== ICs =====
    {
        id: 'dip-8',
        name: 'DIP-8',
        category: 'ICs',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 0, row: 1, label: '2' },
            { col: 0, row: 2, label: '3' },
            { col: 0, row: 3, label: '4' },
            { col: 3, row: 3, label: '5' },
            { col: 3, row: 2, label: '6' },
            { col: 3, row: 1, label: '7' },
            { col: 3, row: 0, label: '8' }
        ],
        body: {
            type: 'dip',
            width: 3,
            height: 3
        },
        color: '#34495E'
    },
    {
        id: 'dip-14',
        name: 'DIP-14',
        category: 'ICs',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 0, row: 1, label: '2' },
            { col: 0, row: 2, label: '3' },
            { col: 0, row: 3, label: '4' },
            { col: 0, row: 4, label: '5' },
            { col: 0, row: 5, label: '6' },
            { col: 0, row: 6, label: '7' },
            { col: 3, row: 6, label: '8' },
            { col: 3, row: 5, label: '9' },
            { col: 3, row: 4, label: '10' },
            { col: 3, row: 3, label: '11' },
            { col: 3, row: 2, label: '12' },
            { col: 3, row: 1, label: '13' },
            { col: 3, row: 0, label: '14' }
        ],
        body: {
            type: 'dip',
            width: 3,
            height: 6
        },
        color: '#34495E'
    },
    {
        id: 'dip-16',
        name: 'DIP-16',
        category: 'ICs',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 0, row: 1, label: '2' },
            { col: 0, row: 2, label: '3' },
            { col: 0, row: 3, label: '4' },
            { col: 0, row: 4, label: '5' },
            { col: 0, row: 5, label: '6' },
            { col: 0, row: 6, label: '7' },
            { col: 0, row: 7, label: '8' },
            { col: 3, row: 7, label: '9' },
            { col: 3, row: 6, label: '10' },
            { col: 3, row: 5, label: '11' },
            { col: 3, row: 4, label: '12' },
            { col: 3, row: 3, label: '13' },
            { col: 3, row: 2, label: '14' },
            { col: 3, row: 1, label: '15' },
            { col: 3, row: 0, label: '16' }
        ],
        body: {
            type: 'dip',
            width: 3,
            height: 7
        },
        color: '#34495E'
    },
    {
        id: 'dip-20',
        name: 'DIP-20',
        category: 'ICs',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 0, row: 1, label: '2' },
            { col: 0, row: 2, label: '3' },
            { col: 0, row: 3, label: '4' },
            { col: 0, row: 4, label: '5' },
            { col: 0, row: 5, label: '6' },
            { col: 0, row: 6, label: '7' },
            { col: 0, row: 7, label: '8' },
            { col: 0, row: 8, label: '9' },
            { col: 0, row: 9, label: '10' },
            { col: 3, row: 9, label: '11' },
            { col: 3, row: 8, label: '12' },
            { col: 3, row: 7, label: '13' },
            { col: 3, row: 6, label: '14' },
            { col: 3, row: 5, label: '15' },
            { col: 3, row: 4, label: '16' },
            { col: 3, row: 3, label: '17' },
            { col: 3, row: 2, label: '18' },
            { col: 3, row: 1, label: '19' },
            { col: 3, row: 0, label: '20' }
        ],
        body: {
            type: 'dip',
            width: 3,
            height: 9
        },
        color: '#34495E'
    },
    {
        id: 'dip-28',
        name: 'DIP-28',
        category: 'ICs',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 0, row: 1, label: '2' },
            { col: 0, row: 2, label: '3' },
            { col: 0, row: 3, label: '4' },
            { col: 0, row: 4, label: '5' },
            { col: 0, row: 5, label: '6' },
            { col: 0, row: 6, label: '7' },
            { col: 0, row: 7, label: '8' },
            { col: 0, row: 8, label: '9' },
            { col: 0, row: 9, label: '10' },
            { col: 0, row: 10, label: '11' },
            { col: 0, row: 11, label: '12' },
            { col: 0, row: 12, label: '13' },
            { col: 0, row: 13, label: '14' },
            { col: 3, row: 13, label: '15' },
            { col: 3, row: 12, label: '16' },
            { col: 3, row: 11, label: '17' },
            { col: 3, row: 10, label: '18' },
            { col: 3, row: 9, label: '19' },
            { col: 3, row: 8, label: '20' },
            { col: 3, row: 7, label: '21' },
            { col: 3, row: 6, label: '22' },
            { col: 3, row: 5, label: '23' },
            { col: 3, row: 4, label: '24' },
            { col: 3, row: 3, label: '25' },
            { col: 3, row: 2, label: '26' },
            { col: 3, row: 1, label: '27' },
            { col: 3, row: 0, label: '28' }
        ],
        body: {
            type: 'dip',
            width: 3,
            height: 13
        },
        color: '#34495E'
    },

    // ===== CONNECTORS =====
    {
        id: 'header-1x2',
        name: 'Header 1x2',
        category: 'Connectors',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 0, row: 1, label: '2' }
        ],
        body: {
            type: 'rect',
            width: 0.6,
            height: 1
        },
        color: '#000000'
    },
    {
        id: 'header-1x3',
        name: 'Header 1x3',
        category: 'Connectors',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 0, row: 1, label: '2' },
            { col: 0, row: 2, label: '3' }
        ],
        body: {
            type: 'rect',
            width: 0.6,
            height: 2
        },
        color: '#000000'
    },
    {
        id: 'header-1x4',
        name: 'Header 1x4',
        category: 'Connectors',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 0, row: 1, label: '2' },
            { col: 0, row: 2, label: '3' },
            { col: 0, row: 3, label: '4' }
        ],
        body: {
            type: 'rect',
            width: 0.6,
            height: 3
        },
        color: '#000000'
    },
    {
        id: 'header-1x5',
        name: 'Header 1x5',
        category: 'Connectors',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 0, row: 1, label: '2' },
            { col: 0, row: 2, label: '3' },
            { col: 0, row: 3, label: '4' },
            { col: 0, row: 4, label: '5' }
        ],
        body: {
            type: 'rect',
            width: 0.6,
            height: 4
        },
        color: '#000000'
    },
    {
        id: 'header-1x6',
        name: 'Header 1x6',
        category: 'Connectors',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 0, row: 1, label: '2' },
            { col: 0, row: 2, label: '3' },
            { col: 0, row: 3, label: '4' },
            { col: 0, row: 4, label: '5' },
            { col: 0, row: 5, label: '6' }
        ],
        body: {
            type: 'rect',
            width: 0.6,
            height: 5
        },
        color: '#000000'
    },
    {
        id: 'header-1x8',
        name: 'Header 1x8',
        category: 'Connectors',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 0, row: 1, label: '2' },
            { col: 0, row: 2, label: '3' },
            { col: 0, row: 3, label: '4' },
            { col: 0, row: 4, label: '5' },
            { col: 0, row: 5, label: '6' },
            { col: 0, row: 6, label: '7' },
            { col: 0, row: 7, label: '8' }
        ],
        body: {
            type: 'rect',
            width: 0.6,
            height: 7
        },
        color: '#000000'
    },
    {
        id: 'header-1x10',
        name: 'Header 1x10',
        category: 'Connectors',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 0, row: 1, label: '2' },
            { col: 0, row: 2, label: '3' },
            { col: 0, row: 3, label: '4' },
            { col: 0, row: 4, label: '5' },
            { col: 0, row: 5, label: '6' },
            { col: 0, row: 6, label: '7' },
            { col: 0, row: 7, label: '8' },
            { col: 0, row: 8, label: '9' },
            { col: 0, row: 9, label: '10' }
        ],
        body: {
            type: 'rect',
            width: 0.6,
            height: 9
        },
        color: '#000000'
    },
    {
        id: 'header-2x2',
        name: 'Header 2x2',
        category: 'Connectors',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 0, row: 1, label: '2' },
            { col: 1, row: 0, label: '3' },
            { col: 1, row: 1, label: '4' }
        ],
        body: {
            type: 'rect',
            width: 1,
            height: 1
        },
        color: '#000000'
    },
    {
        id: 'header-2x3',
        name: 'Header 2x3',
        category: 'Connectors',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 0, row: 1, label: '2' },
            { col: 0, row: 2, label: '3' },
            { col: 1, row: 0, label: '4' },
            { col: 1, row: 1, label: '5' },
            { col: 1, row: 2, label: '6' }
        ],
        body: {
            type: 'rect',
            width: 1,
            height: 2
        },
        color: '#000000'
    },
    {
        id: 'header-2x4',
        name: 'Header 2x4',
        category: 'Connectors',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 0, row: 1, label: '2' },
            { col: 0, row: 2, label: '3' },
            { col: 0, row: 3, label: '4' },
            { col: 1, row: 0, label: '5' },
            { col: 1, row: 1, label: '6' },
            { col: 1, row: 2, label: '7' },
            { col: 1, row: 3, label: '8' }
        ],
        body: {
            type: 'rect',
            width: 1,
            height: 3
        },
        color: '#000000'
    },
    {
        id: 'header-2x5',
        name: 'Header 2x5',
        category: 'Connectors',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 0, row: 1, label: '2' },
            { col: 0, row: 2, label: '3' },
            { col: 0, row: 3, label: '4' },
            { col: 0, row: 4, label: '5' },
            { col: 1, row: 0, label: '6' },
            { col: 1, row: 1, label: '7' },
            { col: 1, row: 2, label: '8' },
            { col: 1, row: 3, label: '9' },
            { col: 1, row: 4, label: '10' }
        ],
        body: {
            type: 'rect',
            width: 1,
            height: 4
        },
        color: '#000000'
    },
    {
        id: 'screw-terminal-2',
        name: 'Screw Terminal 2-pin',
        category: 'Connectors',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 2, row: 0, label: '2' }
        ],
        body: {
            type: 'rect',
            width: 2,
            height: 1
        },
        color: '#228B22'
    },
    {
        id: 'screw-terminal-3',
        name: 'Screw Terminal 3-pin',
        category: 'Connectors',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 2, row: 0, label: '2' },
            { col: 4, row: 0, label: '3' }
        ],
        body: {
            type: 'rect',
            width: 4,
            height: 1
        },
        color: '#228B22'
    },
    {
        id: 'screw-terminal-4',
        name: 'Screw Terminal 4-pin',
        category: 'Connectors',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 2, row: 0, label: '2' },
            { col: 4, row: 0, label: '3' },
            { col: 6, row: 0, label: '4' }
        ],
        body: {
            type: 'rect',
            width: 6,
            height: 1
        },
        color: '#228B22'
    },
    {
        id: 'screw-terminal-5',
        name: 'Screw Terminal 5-pin',
        category: 'Connectors',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 2, row: 0, label: '2' },
            { col: 4, row: 0, label: '3' },
            { col: 6, row: 0, label: '4' },
            { col: 8, row: 0, label: '5' }
        ],
        body: {
            type: 'rect',
            width: 8,
            height: 1
        },
        color: '#228B22'
    },

    // ===== DEVELOPMENT BOARDS =====
    {
        id: 'esp32-s3-devkitc',
        name: 'ESP32-S3-DevKitC-1',
        category: 'Development Boards',
        pins: [
            // Left side (top to bottom)
            { col: 0, row: 0, label: '3V3' },
            { col: 0, row: 1, label: '3V3' },
            { col: 0, row: 2, label: 'RST' },
            { col: 0, row: 3, label: 'GPIO4' },
            { col: 0, row: 4, label: 'GPIO5' },
            { col: 0, row: 5, label: 'GPIO6' },
            { col: 0, row: 6, label: 'GPIO7' },
            { col: 0, row: 7, label: 'GPIO15' },
            { col: 0, row: 8, label: 'GPIO16' },
            { col: 0, row: 9, label: 'GPIO17' },
            { col: 0, row: 10, label: 'GPIO18' },
            { col: 0, row: 11, label: 'GPIO8' },
            { col: 0, row: 12, label: 'GPIO3' },
            { col: 0, row: 13, label: 'GPIO46' },
            { col: 0, row: 14, label: 'GPIO9' },
            { col: 0, row: 15, label: 'GPIO10' },
            { col: 0, row: 16, label: 'GPIO11' },
            { col: 0, row: 17, label: 'GPIO12' },
            { col: 0, row: 18, label: 'GPIO13' },
            { col: 0, row: 19, label: 'GPIO14' },
            { col: 0, row: 20, label: '5V0' },
            { col: 0, row: 21, label: 'GND' },
            // Right side (top to bottom)
            { col: 5, row: 0, label: 'GND' },
            { col: 5, row: 1, label: 'GPIO43' },
            { col: 5, row: 2, label: 'GPIO44' },
            { col: 5, row: 3, label: 'GPIO42' },
            { col: 5, row: 4, label: 'GPIO41' },
            { col: 5, row: 5, label: 'GPIO40' },
            { col: 5, row: 6, label: 'GPIO39' },
            { col: 5, row: 7, label: 'GPIO38' },
            { col: 5, row: 8, label: 'GPIO37' },
            { col: 5, row: 9, label: 'GPIO36' },
            { col: 5, row: 10, label: 'GPIO35' },
            { col: 5, row: 11, label: 'GPIO0' },
            { col: 5, row: 12, label: 'GPIO45' },
            { col: 5, row: 13, label: 'GPIO48' },
            { col: 5, row: 14, label: 'GPIO47' },
            { col: 5, row: 15, label: 'GPIO21' },
            { col: 5, row: 16, label: 'GPIO20' },
            { col: 5, row: 17, label: 'GPIO19' },
            { col: 5, row: 18, label: 'GND' },
            { col: 5, row: 19, label: 'GND' }
        ],
        body: {
            type: 'dip',
            width: 5,
            height: 21
        },
        color: '#2C3E50'
    },

    // ===== MISC =====
    {
        id: 'potentiometer',
        name: 'Potentiometer',
        category: 'Misc',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 1, row: 0, label: '2' },
            { col: 2, row: 0, label: '3' }
        ],
        body: {
            type: 'rect',
            width: 2,
            height: 1
        },
        color: '#8B4513'
    },
    {
        id: 'button',
        name: 'Push Button',
        category: 'Misc',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 1, row: 0, label: '2' },
            { col: 0, row: 1, label: '3' },
            { col: 1, row: 1, label: '4' }
        ],
        body: {
            type: 'rect',
            width: 1,
            height: 1
        },
        color: '#95A5A6'
    },
    {
        id: 'crystal',
        name: 'Crystal',
        category: 'Misc',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 2, row: 0, label: '2' }
        ],
        body: {
            type: 'rect',
            width: 2,
            height: 0.8
        },
        color: '#C0C0C0'
    },
    {
        id: 'switch-spst',
        name: 'Switch SPST',
        category: 'Misc',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 2, row: 0, label: '2' }
        ],
        body: {
            type: 'rect',
            width: 2,
            height: 0.8
        },
        color: '#34495E'
    }
];
