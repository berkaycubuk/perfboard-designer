#!/usr/bin/env node

/**
 * Example: ESP32-S3 with LED Circuit
 *
 * This example generates a simple circuit design
 * for an ESP32-S3 controlling an LED through a current-limiting resistor.
 */

import { DesignGenerator, WIRE_COLORS } from './design-generator.js';

const design = new DesignGenerator('ESP32-S3 LED Control', 50, 35);

console.log('Creating ESP32-S3 LED control circuit...\n');

// ============================
// MAIN COMPONENTS
// ============================

// ESP32-S3 Development Board
const esp32 = design.addComponent('esp32-s3-devkitc', 15, 5, {
    label: 'ESP32-S3',
    value: 'DevKitC-1'
});
console.log('Added ESP32-S3-DevKitC-1');

// LED (5mm red LED)
const led = design.addComponent('led', 30, 15, {
    label: 'LED1',
    value: 'Red 5mm'
});
console.log('Added LED');

// Current-limiting resistor (330Ω is typical for 5mm LED at 3.3V)
const resistor = design.addComponent('resistor', 27, 15, {
    label: 'R1',
    value: '330Ω'
});
console.log('Added current-limiting resistor');

// ============================
// CONNECTIONS
// ============================

// Connect resistor to LED anode
design.connectPins(resistor, '2', led, '+', WIRE_COLORS.RED);
console.log('Connected resistor to LED anode');

// Connect LED cathode to GND
design.connectToRail(led, '-', 46, WIRE_COLORS.BLACK);
console.log('Connected LED cathode to ground');

// Connect ESP32-S3 GPIO38 to resistor
// GPIO38 is commonly used and available on the right side
design.connectPins(esp32, 'GPIO38', resistor, '1', WIRE_COLORS.GREEN);
console.log('Connected ESP32-S3 GPIO38 to resistor');

// Power connections for ESP32-S3
// Connect 3V3 pin to power rail
design.connectToRail(esp32, '3V3', 3, WIRE_COLORS.RED);
// Connect GND pin to ground rail
design.connectToRail(esp32, 'GND', 46, WIRE_COLORS.BLACK);
console.log('Connected ESP32-S3 power and ground');

// Add bypass capacitor near ESP32-S3 power pins
const bypass = design.addComponent('capacitor-electrolytic', 12, 5, {
    label: 'C1',
    value: '100μF'
});
console.log('Added bypass capacitor');

// Connect bypass capacitor
const vccPoint = design.getPin(esp32, '3V3');
const gndPoint = design.getPin(esp32, 'GND');

if (vccPoint && gndPoint) {
    design.connectPins(bypass, '+', esp32, '3V3', WIRE_COLORS.RED);
    design.connectPins(bypass, '-', esp32, 'GND', WIRE_COLORS.BLACK);
    console.log('Connected bypass capacitor');
}

// ============================
// EXPORT
// ============================

const filename = 'esp32-s3-led-circuit.perfboard.json';
const data = design.toJSON();
design.save(filename);

console.log('\nYou can now open this file in the perfboard designer app!');
console.log(`File saved as: ${filename}`);
console.log('\nCircuit summary:');
console.log(`  - Board size: ${data.cols}x${data.rows}`);
console.log(`  - Components: ${data.components.length}`);
console.log(`  - Wires: ${data.wires.length}`);
console.log('\nCircuit features:');
console.log('  - ESP32-S3 microcontroller');
console.log('  - LED indicator on GPIO38');
console.log('  - Current limiting resistor');
console.log('  - Power bypass capacitor');
