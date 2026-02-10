#!/usr/bin/env node

/**
 * Example: ESP32 with LED Circuit
 *
 * This demonstrates how to programmatically create a circuit
 * for an ESP32 controlling an LED through a current-limiting resistor.
 */

const { DesignGenerator, WIRE_COLORS } = require('./design-generator.js');

// Create a new design with appropriate dimensions
const design = new DesignGenerator('ESP32 LED Control', 50, 35);

console.log('Creating ESP32 LED control circuit...\n');

// Add power and ground rails on the sides
design.addPowerRail(3, 0, 34, WIRE_COLORS.RED);
design.addGroundRail(46, 0, 34, WIRE_COLORS.BLACK);

// ESP32 represented as two single-row headers side by side
// In a real circuit, this would be an ESP32 dev board with pin headers
const esp32Left = design.addComponent('header-1x10', 15, 10, {
    label: 'ESP32-L',
    value: 'ESP32-DevKit Left'
});

const esp32Right = design.addComponent('header-1x10', 16, 10, {
    label: 'ESP32-R',
    value: 'ESP32-DevKit Right'
});

console.log('Added ESP32 (represented as two 1x10 headers)');

// LED and current-limiting resistor
const led = design.addComponent('led', 32, 15, {
    label: 'LED1',
    value: 'Red LED'
});

const resistor = design.addComponent('resistor-small', 32, 18, {
    label: 'R1',
    value: '220Ω',
    rotation: 90  // Vertical orientation
});

console.log('Added LED and 220Ω current-limiting resistor');

// Connect LED cathode to resistor
design.connectPins(led, '-', resistor, '1', WIRE_COLORS.BLUE);
console.log('Connected LED cathode to resistor');

// Connect resistor to ground rail
design.connectToRail(resistor, '2', 46, WIRE_COLORS.BLACK);
console.log('Connected resistor to ground rail');

// Connect LED anode to ESP32 GPIO2 (using left header pin 5)
// In a real ESP32, you'd need to check the pinout diagram
design.connectPins(esp32Left, '5', led, '+', WIRE_COLORS.GREEN);
console.log('Connected ESP32 GPIO2 to LED anode');

// Power connections for ESP32
// Using left header pin 1 for VCC and right header pin 1 for GND
design.connectToRail(esp32Left, '1', 3, WIRE_COLORS.RED);
design.connectToRail(esp32Right, '1', 46, WIRE_COLORS.BLACK);
console.log('Connected ESP32 power and ground');

// Add bypass capacitor near ESP32 power pins
const bypassCap = design.addComponent('capacitor-ceramic', 12, 12, {
    label: 'C1',
    value: '0.1µF'
});

// Connect bypass cap between VCC and GND
const vccPoint = design.getPin(esp32Left, '1');
const gndPoint = design.getPin(esp32Right, '1');

design.connectPinToPoint(bypassCap, '1', vccPoint.col, vccPoint.row, WIRE_COLORS.RED);
design.connectPinToPoint(bypassCap, '2', gndPoint.col, gndPoint.row, WIRE_COLORS.BLACK);
console.log('Added bypass capacitor');

// Validate the design
console.log('\nValidating design...');
const validation = design.validate();

if (validation.valid) {
    console.log('✓ Design is valid!');
} else {
    console.log('✗ Design has errors:');
    validation.errors.forEach(err => console.log('  -', err));
}

if (validation.warnings.length > 0) {
    console.log('\nWarnings:');
    validation.warnings.forEach(warn => console.log('  -', warn));
}

// Save the design
const filename = 'esp32-led-circuit.perfboard.json';
design.save(filename);

console.log(`\n✅ Circuit saved to ${filename}`);
console.log('\nYou can now open this file in the perfboard designer app!');

// Print summary
const data = design.toJSON();
console.log('\nCircuit summary:');
console.log(`  - Board size: ${data.cols}x${data.rows}`);
console.log(`  - Components: ${data.components.length}`);
console.log(`  - Wires: ${data.wires.length}`);
console.log('\nComponents placed:');
data.components.forEach(comp => {
    console.log(`  - ${comp.label}: ${comp.typeId} at (${comp.col}, ${comp.row})`);
});
