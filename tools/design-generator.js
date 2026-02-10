#!/usr/bin/env node

/**
 * Perfboard Design Generator
 *
 * A Node.js module for programmatically generating perfboard circuit designs.
 * AI agents can use this to create .perfboard.json files that can be opened
 * in the perfboard designer app.
 */

const fs = require('fs');
const path = require('path');

// ===== EMBEDDED COMPONENT DEFINITIONS =====
// Copied from js/components/definitions.js

const COMPONENT_TYPES = {
    'resistor': {
        id: 'resistor',
        name: 'Resistor',
        category: 'Passive',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 3, row: 0, label: '2' }
        ],
        body: { type: 'rect', width: 3, height: 0.6 },
        color: '#D2B48C'
    },
    'resistor-small': {
        id: 'resistor-small',
        name: 'Resistor (Small)',
        category: 'Passive',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 2, row: 0, label: '2' }
        ],
        body: { type: 'rect', width: 2, height: 0.6 },
        color: '#D2B48C'
    },
    'capacitor-ceramic': {
        id: 'capacitor-ceramic',
        name: 'Ceramic Capacitor',
        category: 'Passive',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 1, row: 0, label: '2' }
        ],
        body: { type: 'rect', width: 1, height: 0.8 },
        color: '#FFE4B5'
    },
    'capacitor-electrolytic': {
        id: 'capacitor-electrolytic',
        name: 'Electrolytic Capacitor',
        category: 'Passive',
        pins: [
            { col: 0, row: 0, label: '+' },
            { col: 1, row: 0, label: '-' }
        ],
        body: { type: 'circle', radius: 0.7 },
        color: '#4682B4'
    },
    'diode': {
        id: 'diode',
        name: 'Diode',
        category: 'Semiconductors',
        pins: [
            { col: 0, row: 0, label: 'A' },
            { col: 2, row: 0, label: 'K' }
        ],
        body: { type: 'rect', width: 2, height: 0.6 },
        color: '#000000'
    },
    'led': {
        id: 'led',
        name: 'LED',
        category: 'Semiconductors',
        pins: [
            { col: 0, row: 0, label: '+' },
            { col: 1, row: 0, label: '-' }
        ],
        body: { type: 'circle', radius: 0.5 },
        color: '#FF6B6B'
    },
    'transistor-to92': {
        id: 'transistor-to92',
        name: 'Transistor (TO-92)',
        category: 'Semiconductors',
        pins: [
            { col: 0, row: 0, label: 'E' },
            { col: 1, row: 0, label: 'B' },
            { col: 2, row: 0, label: 'C' }
        ],
        body: { type: 'rect', width: 2, height: 0.8 },
        color: '#2C3E50'
    },
    'dip-8': {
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
        body: { type: 'dip', width: 3, height: 3 },
        color: '#34495E'
    },
    'dip-14': {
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
        body: { type: 'dip', width: 3, height: 6 },
        color: '#34495E'
    },
    'dip-16': {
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
        body: { type: 'dip', width: 3, height: 7 },
        color: '#34495E'
    },
    'dip-20': {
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
        body: { type: 'dip', width: 3, height: 9 },
        color: '#34495E'
    },
    'dip-28': {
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
        body: { type: 'dip', width: 3, height: 13 },
        color: '#34495E'
    },
    'header-1x2': {
        id: 'header-1x2',
        name: 'Header 1x2',
        category: 'Connectors',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 0, row: 1, label: '2' }
        ],
        body: { type: 'rect', width: 0.6, height: 1 },
        color: '#000000'
    },
    'header-1x3': {
        id: 'header-1x3',
        name: 'Header 1x3',
        category: 'Connectors',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 0, row: 1, label: '2' },
            { col: 0, row: 2, label: '3' }
        ],
        body: { type: 'rect', width: 0.6, height: 2 },
        color: '#000000'
    },
    'header-1x4': {
        id: 'header-1x4',
        name: 'Header 1x4',
        category: 'Connectors',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 0, row: 1, label: '2' },
            { col: 0, row: 2, label: '3' },
            { col: 0, row: 3, label: '4' }
        ],
        body: { type: 'rect', width: 0.6, height: 3 },
        color: '#000000'
    },
    'header-1x5': {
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
        body: { type: 'rect', width: 0.6, height: 4 },
        color: '#000000'
    },
    'header-1x6': {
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
        body: { type: 'rect', width: 0.6, height: 5 },
        color: '#000000'
    },
    'header-1x8': {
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
        body: { type: 'rect', width: 0.6, height: 7 },
        color: '#000000'
    },
    'header-1x10': {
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
        body: { type: 'rect', width: 0.6, height: 9 },
        color: '#000000'
    },
    'header-2x2': {
        id: 'header-2x2',
        name: 'Header 2x2',
        category: 'Connectors',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 0, row: 1, label: '2' },
            { col: 1, row: 0, label: '3' },
            { col: 1, row: 1, label: '4' }
        ],
        body: { type: 'rect', width: 1, height: 1 },
        color: '#000000'
    },
    'header-2x3': {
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
        body: { type: 'rect', width: 1, height: 2 },
        color: '#000000'
    },
    'header-2x4': {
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
        body: { type: 'rect', width: 1, height: 3 },
        color: '#000000'
    },
    'header-2x5': {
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
        body: { type: 'rect', width: 1, height: 4 },
        color: '#000000'
    },
    'screw-terminal-2': {
        id: 'screw-terminal-2',
        name: 'Screw Terminal 2-pin',
        category: 'Connectors',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 2, row: 0, label: '2' }
        ],
        body: { type: 'rect', width: 2, height: 1 },
        color: '#228B22'
    },
    'screw-terminal-3': {
        id: 'screw-terminal-3',
        name: 'Screw Terminal 3-pin',
        category: 'Connectors',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 2, row: 0, label: '2' },
            { col: 4, row: 0, label: '3' }
        ],
        body: { type: 'rect', width: 4, height: 1 },
        color: '#228B22'
    },
    'screw-terminal-4': {
        id: 'screw-terminal-4',
        name: 'Screw Terminal 4-pin',
        category: 'Connectors',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 2, row: 0, label: '2' },
            { col: 4, row: 0, label: '3' },
            { col: 6, row: 0, label: '4' }
        ],
        body: { type: 'rect', width: 6, height: 1 },
        color: '#228B22'
    },
    'screw-terminal-5': {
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
        body: { type: 'rect', width: 8, height: 1 },
        color: '#228B22'
    },
    'potentiometer': {
        id: 'potentiometer',
        name: 'Potentiometer',
        category: 'Misc',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 1, row: 0, label: '2' },
            { col: 2, row: 0, label: '3' }
        ],
        body: { type: 'rect', width: 2, height: 1 },
        color: '#8B4513'
    },
    'button': {
        id: 'button',
        name: 'Push Button',
        category: 'Misc',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 1, row: 0, label: '2' },
            { col: 0, row: 1, label: '3' },
            { col: 1, row: 1, label: '4' }
        ],
        body: { type: 'rect', width: 1, height: 1 },
        color: '#95A5A6'
    },
    'crystal': {
        id: 'crystal',
        name: 'Crystal',
        category: 'Misc',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 2, row: 0, label: '2' }
        ],
        body: { type: 'rect', width: 2, height: 0.8 },
        color: '#C0C0C0'
    },
    'switch-spst': {
        id: 'switch-spst',
        name: 'Switch SPST',
        category: 'Misc',
        pins: [
            { col: 0, row: 0, label: '1' },
            { col: 2, row: 0, label: '2' }
        ],
        body: { type: 'rect', width: 2, height: 0.8 },
        color: '#34495E'
    },
    'esp32-s3-devkitc': {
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
        body: { type: 'dip', width: 5, height: 21 },
        color: '#2C3E50'
    }
};

// ===== WIRE COLOR CONSTANTS =====
const WIRE_COLORS = {
    RED: '#FF0000',
    BLUE: '#0000FF',
    GREEN: '#00FF00',
    YELLOW: '#FFFF00',
    BLACK: '#000000',
    ORANGE: '#FFA500',
    WHITE: '#FFFFFF',
    PURPLE: '#800080'
};

// ===== AUTO-LABEL PREFIX MAP =====
const AUTO_LABEL_PREFIXES = {
    'resistor': 'R',
    'resistor-small': 'R',
    'led': 'LED',
    'diode': 'D',
    'transistor-to92': 'Q',
    'dip-8': 'U',
    'dip-14': 'U',
    'dip-16': 'U',
    'dip-20': 'U',
    'dip-28': 'U',
    'capacitor-ceramic': 'C',
    'capacitor-electrolytic': 'C',
    'header-1x2': 'J',
    'header-1x3': 'J',
    'header-1x4': 'J',
    'header-1x5': 'J',
    'header-1x6': 'J',
    'header-1x8': 'J',
    'header-1x10': 'J',
    'header-2x2': 'J',
    'header-2x3': 'J',
    'header-2x4': 'J',
    'header-2x5': 'J',
    'screw-terminal-2': 'J',
    'screw-terminal-3': 'J',
    'screw-terminal-4': 'J',
    'screw-terminal-5': 'J',
    'potentiometer': 'RV',
    'button': 'SW',
    'switch-spst': 'SW',
    'crystal': 'Y',
    'esp32-s3-devkitc': 'MCU'
};

// ===== DESIGN GENERATOR CLASS =====

class DesignGenerator {
    constructor(name = 'Untitled', cols = 60, rows = 40) {
        this.name = name;
        this.cols = cols;
        this.rows = rows;
        this.components = [];
        this.wires = [];
        this.nextComponentId = 1;
        this.nextWireId = 1;
        this.labelCounters = {}; // Track label counters by prefix
    }

    /**
     * Add a component to the design
     * @param {string} typeId - Component type ID (e.g., 'resistor', 'led', 'dip-8')
     * @param {number} col - Column position (pin 1 anchor)
     * @param {number} row - Row position (pin 1 anchor)
     * @param {object} opts - Options: {rotation, label, value}
     * @returns {object} Component reference
     */
    addComponent(typeId, col, row, opts = {}) {
        const type = COMPONENT_TYPES[typeId];
        if (!type) {
            throw new Error(`Unknown component type: ${typeId}`);
        }

        const rotation = opts.rotation || 0;
        if (![0, 90, 180, 270].includes(rotation)) {
            throw new Error(`Invalid rotation: ${rotation}. Must be 0, 90, 180, or 270.`);
        }

        const component = {
            id: `component-${this.nextComponentId++}`,
            typeId,
            col,
            row,
            rotation,
            label: opts.label || this._autoLabel(typeId),
            value: opts.value || ''
        };

        this.components.push(component);
        return component;
    }

    /**
     * Get the absolute position of a specific pin on a component
     * @param {object} compRef - Component reference returned by addComponent
     * @param {string} pinLabel - Pin label (e.g., '1', '2', '+', '-', 'A', 'K')
     * @returns {object} {col, row} absolute position
     */
    getPin(compRef, pinLabel) {
        const type = COMPONENT_TYPES[compRef.typeId];
        if (!type) {
            throw new Error(`Unknown component type: ${compRef.typeId}`);
        }

        const pin = type.pins.find(p => p.label === pinLabel);
        if (!pin) {
            throw new Error(`Pin ${pinLabel} not found on component ${compRef.typeId}`);
        }

        const rotated = this._rotateOffset(pin.col, pin.row, compRef.rotation);
        return {
            col: compRef.col + rotated.col,
            row: compRef.row + rotated.row
        };
    }

    /**
     * Get all pin positions for a component
     * @param {object} compRef - Component reference
     * @returns {array} Array of {col, row, label}
     */
    getPins(compRef) {
        const type = COMPONENT_TYPES[compRef.typeId];
        if (!type) {
            throw new Error(`Unknown component type: ${compRef.typeId}`);
        }

        return type.pins.map(pin => {
            const rotated = this._rotateOffset(pin.col, pin.row, compRef.rotation);
            return {
                col: compRef.col + rotated.col,
                row: compRef.row + rotated.row,
                label: pin.label
            };
        });
    }

    /**
     * Add a raw polyline wire
     * @param {array} points - Array of {col, row} points
     * @param {string} color - Wire color (hex code or WIRE_COLORS constant)
     * @returns {object} Wire reference
     */
    addWire(points, color = WIRE_COLORS.BLUE) {
        if (!points || points.length < 2) {
            throw new Error('Wire must have at least 2 points');
        }

        const wire = {
            id: `wire-${this.nextWireId++}`,
            points: points.map(p => ({ col: p.col, row: p.row })),
            color
        };

        this.wires.push(wire);
        return wire;
    }

    /**
     * Connect two component pins with L-shaped routing
     * @param {object} comp1 - First component reference
     * @param {string} pin1 - First pin label
     * @param {object} comp2 - Second component reference
     * @param {string} pin2 - Second pin label
     * @param {string} color - Wire color
     * @returns {object} Wire reference
     */
    connectPins(comp1, pin1, comp2, pin2, color = WIRE_COLORS.BLUE) {
        const start = this.getPin(comp1, pin1);
        const end = this.getPin(comp2, pin2);

        let points;
        if (start.col === end.col || start.row === end.row) {
            // Straight line
            points = [start, end];
        } else {
            // L-shaped routing: horizontal-first
            points = [
                start,
                { col: end.col, row: start.row },
                end
            ];
        }

        return this.addWire(points, color);
    }

    /**
     * Connect a component pin to an arbitrary grid point
     * @param {object} comp - Component reference
     * @param {string} pin - Pin label
     * @param {number} col - Target column
     * @param {number} row - Target row
     * @param {string} color - Wire color
     * @returns {object} Wire reference
     */
    connectPinToPoint(comp, pin, col, row, color = WIRE_COLORS.BLUE) {
        const start = this.getPin(comp, pin);
        const end = { col, row };

        let points;
        if (start.col === end.col || start.row === end.row) {
            points = [start, end];
        } else {
            points = [
                start,
                { col: end.col, row: start.row },
                end
            ];
        }

        return this.addWire(points, color);
    }

    /**
     * Add a vertical power rail
     * @param {number} col - Column position
     * @param {number} rowStart - Starting row
     * @param {number} rowEnd - Ending row
     * @param {string} color - Wire color (default: red)
     * @returns {object} Wire reference
     */
    addPowerRail(col, rowStart, rowEnd, color = WIRE_COLORS.RED) {
        return this.addWire([
            { col, row: rowStart },
            { col, row: rowEnd }
        ], color);
    }

    /**
     * Add a vertical ground rail
     * @param {number} col - Column position
     * @param {number} rowStart - Starting row
     * @param {number} rowEnd - Ending row
     * @returns {object} Wire reference
     */
    addGroundRail(col, rowStart, rowEnd) {
        return this.addPowerRail(col, rowStart, rowEnd, WIRE_COLORS.BLACK);
    }

    /**
     * Add a horizontal bus wire
     * @param {number} colStart - Starting column
     * @param {number} colEnd - Ending column
     * @param {number} row - Row position
     * @param {string} color - Wire color
     * @returns {object} Wire reference
     */
    addBus(colStart, colEnd, row, color = WIRE_COLORS.BLUE) {
        return this.addWire([
            { col: colStart, row },
            { col: colEnd, row }
        ], color);
    }

    /**
     * Connect a component pin horizontally to a vertical rail
     * @param {object} comp - Component reference
     * @param {string} pin - Pin label
     * @param {number} railCol - Rail column position
     * @param {string} color - Wire color
     * @returns {object} Wire reference
     */
    connectToRail(comp, pin, railCol, color = WIRE_COLORS.RED) {
        const pinPos = this.getPin(comp, pin);
        return this.addWire([
            pinPos,
            { col: railCol, row: pinPos.row }
        ], color);
    }

    /**
     * Connect multiple pins in a daisy-chain
     * @param {array} pairs - Array of [comp, pin] pairs
     * @param {string} color - Wire color
     * @returns {array} Array of wire references
     */
    connectMultiplePins(pairs, color = WIRE_COLORS.BLUE) {
        if (pairs.length < 2) {
            throw new Error('Need at least 2 pins to connect');
        }

        const wires = [];
        for (let i = 0; i < pairs.length - 1; i++) {
            const [comp1, pin1] = pairs[i];
            const [comp2, pin2] = pairs[i + 1];
            wires.push(this.connectPins(comp1, pin1, comp2, pin2, color));
        }
        return wires;
    }

    /**
     * Get a placed component by its label
     * @param {string} label - Component label (e.g., 'R1', 'LED1')
     * @returns {object|null} Component reference or null
     */
    getComponentByLabel(label) {
        return this.components.find(c => c.label === label) || null;
    }

    /**
     * Validate the design
     * @returns {object} {valid, errors[], warnings[]}
     */
    validate() {
        const errors = [];
        const warnings = [];

        // Check component bounds
        for (const comp of this.components) {
            const pins = this.getPins(comp);
            for (const pin of pins) {
                if (pin.col < 0 || pin.col >= this.cols) {
                    errors.push(`Component ${comp.label} pin ${pin.label} is out of bounds (col: ${pin.col})`);
                }
                if (pin.row < 0 || pin.row >= this.rows) {
                    errors.push(`Component ${comp.label} pin ${pin.label} is out of bounds (row: ${pin.row})`);
                }
            }
        }

        // Check wire bounds
        for (const wire of this.wires) {
            for (const point of wire.points) {
                if (point.col < 0 || point.col >= this.cols) {
                    warnings.push(`Wire ${wire.id} has point out of bounds (col: ${point.col})`);
                }
                if (point.row < 0 || point.row >= this.rows) {
                    warnings.push(`Wire ${wire.id} has point out of bounds (row: ${point.row})`);
                }
            }
        }

        // Check for overlapping component pins
        const pinMap = new Map();
        for (const comp of this.components) {
            const pins = this.getPins(comp);
            for (const pin of pins) {
                const key = `${pin.col},${pin.row}`;
                if (pinMap.has(key)) {
                    warnings.push(`Pin overlap at (${pin.col}, ${pin.row}): ${pinMap.get(key)} and ${comp.label}`);
                } else {
                    pinMap.set(key, comp.label);
                }
            }
        }

        return {
            valid: errors.length === 0,
            errors,
            warnings
        };
    }

    /**
     * List all available component types
     * @returns {array} Array of {id, name, category, pins}
     */
    static listComponentTypes() {
        return Object.values(COMPONENT_TYPES).map(type => ({
            id: type.id,
            name: type.name,
            category: type.category,
            pins: type.pins.map(p => p.label)
        }));
    }

    /**
     * Convert design to JSON format compatible with perfboard designer
     * @returns {object} Design data
     */
    toJSON() {
        return {
            version: 1,
            name: this.name,
            cols: this.cols,
            rows: this.rows,
            components: this.components,
            wires: this.wires
        };
    }

    /**
     * Save design to a file
     * @param {string} filename - Output filename
     */
    save(filename) {
        const data = this.toJSON();
        const json = JSON.stringify(data, null, 2);
        fs.writeFileSync(filename, json, 'utf8');
        console.log(`Saved design to ${filename}`);
    }

    // ===== PRIVATE METHODS =====

    _rotateOffset(colOffset, rowOffset, rotation) {
        switch (rotation) {
            case 90:
                return { col: -rowOffset, row: colOffset };
            case 180:
                return { col: -colOffset, row: -rowOffset };
            case 270:
                return { col: rowOffset, row: -colOffset };
            default: // 0
                return { col: colOffset, row: rowOffset };
        }
    }

    _autoLabel(typeId) {
        const prefix = AUTO_LABEL_PREFIXES[typeId] || 'C';
        if (!this.labelCounters[prefix]) {
            this.labelCounters[prefix] = 0;
        }
        this.labelCounters[prefix]++;
        return `${prefix}${this.labelCounters[prefix]}`;
    }
}

// ===== CLI MODE =====

function showHelp() {
    console.log(`
Perfboard Design Generator

Usage:
  node design-generator.js list-components    List all available component types
  node design-generator.js example            Generate an example LED circuit
  node design-generator.js validate <file>    Validate a .perfboard.json file

Module Usage:
  const { DesignGenerator, WIRE_COLORS } = require('./design-generator.js');

  const design = new DesignGenerator('My Circuit', 60, 40);
  const led = design.addComponent('led', 10, 10);
  const resistor = design.addComponent('resistor', 10, 15);
  design.connectPins(led, '-', resistor, '1', WIRE_COLORS.BLUE);
  design.save('my-circuit.perfboard.json');
`);
}

function listComponents() {
    console.log('\nAvailable Component Types:\n');
    const types = DesignGenerator.listComponentTypes();

    const byCategory = {};
    for (const type of types) {
        if (!byCategory[type.category]) {
            byCategory[type.category] = [];
        }
        byCategory[type.category].push(type);
    }

    for (const [category, components] of Object.entries(byCategory)) {
        console.log(`\n=== ${category} ===`);
        for (const comp of components) {
            console.log(`  ${comp.id.padEnd(25)} ${comp.name.padEnd(30)} Pins: ${comp.pins.join(', ')}`);
        }
    }
    console.log('');
}

function generateExample() {
    const design = new DesignGenerator('LED Circuit Example', 30, 20);

    // Add power and ground rails
    design.addPowerRail(2, 0, 19, WIRE_COLORS.RED);
    design.addGroundRail(27, 0, 19, WIRE_COLORS.BLACK);

    // Add components
    const led = design.addComponent('led', 10, 5, { value: 'Red LED' });
    const resistor = design.addComponent('resistor', 10, 10, { value: '220Ω', rotation: 90 });
    const button = design.addComponent('button', 15, 8);

    // Connect LED cathode to resistor
    design.connectPins(led, '-', resistor, '1', WIRE_COLORS.BLUE);

    // Connect resistor to ground rail
    design.connectToRail(resistor, '2', 27, WIRE_COLORS.BLACK);

    // Connect LED anode to button
    design.connectPins(led, '+', button, '1', WIRE_COLORS.RED);

    // Connect button to power rail
    design.connectToRail(button, '2', 2, WIRE_COLORS.RED);

    const filename = 'example-led-circuit.perfboard.json';
    design.save(filename);

    const validation = design.validate();
    console.log(`\nValidation: ${validation.valid ? 'PASSED' : 'FAILED'}`);
    if (validation.errors.length > 0) {
        console.log('Errors:', validation.errors);
    }
    if (validation.warnings.length > 0) {
        console.log('Warnings:', validation.warnings);
    }
}

function validateFile(filename) {
    try {
        const data = JSON.parse(fs.readFileSync(filename, 'utf8'));

        console.log(`\nValidating ${filename}...`);
        console.log(`  Name: ${data.name}`);
        console.log(`  Size: ${data.cols}x${data.rows}`);
        console.log(`  Components: ${data.components ? data.components.length : 0}`);
        console.log(`  Wires: ${data.wires ? data.wires.length : 0}`);

        // Basic format validation
        const errors = [];
        const warnings = [];

        if (!data.version) warnings.push('Missing version field');
        if (!data.cols || !data.rows) errors.push('Missing board dimensions');
        if (!data.components) warnings.push('No components array');
        if (!data.wires) warnings.push('No wires array');

        // Validate components
        if (data.components) {
            for (const comp of data.components) {
                if (!COMPONENT_TYPES[comp.typeId]) {
                    errors.push(`Unknown component type: ${comp.typeId}`);
                }
            }
        }

        console.log(`\nValidation: ${errors.length === 0 ? 'PASSED' : 'FAILED'}`);
        if (errors.length > 0) {
            console.log('Errors:', errors);
        }
        if (warnings.length > 0) {
            console.log('Warnings:', warnings);
        }
    } catch (e) {
        console.error(`Error reading file: ${e.message}`);
        process.exit(1);
    }
}

// CLI entry point
if (require.main === module) {
    const args = process.argv.slice(2);
    const command = args[0];

    switch (command) {
        case 'list-components':
            listComponents();
            break;
        case 'example':
            generateExample();
            break;
        case 'validate':
            if (!args[1]) {
                console.error('Error: Please provide a filename to validate');
                process.exit(1);
            }
            validateFile(args[1]);
            break;
        case 'help':
        case '--help':
        case '-h':
            showHelp();
            break;
        default:
            console.error('Unknown command. Use "help" for usage information.');
            process.exit(1);
    }
}

// Export for use as a module
module.exports = {
    DesignGenerator,
    COMPONENT_TYPES,
    WIRE_COLORS
};
