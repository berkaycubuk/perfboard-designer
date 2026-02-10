#!/usr/bin/env node

/**
 * Test Contrast - Demonstrates automatic text contrast on different colored components
 *
 * This creates a test board with various components to show how pin labels
 * automatically adjust to be readable on both dark and light backgrounds.
 */

import { DesignGenerator } from './design-generator.js';

const design = new DesignGenerator('Contrast Test Board', 80, 50);

console.log('Creating contrast test board with various component colors...\n');

// ============================
// DARK COMPONENTS (should have white text)
// ============================

console.log('Adding DARK components (white text):');

// ESP32-S3 (very dark blue-gray)
const esp32 = design.addComponent('esp32-s3-devkitc', 5, 5, {
    label: 'ESP32',
    value: 'Dark: #2C3E50'
});
console.log('  ✓ ESP32-S3 (#2C3E50)');

// DIP-8 (dark gray)
const dip8 = design.addComponent('dip-8', 35, 10, {
    label: 'U1',
    value: 'Dark: #34495E'
});
console.log('  ✓ DIP-8 (#34495E)');

// Transistor (dark)
const transistor = design.addComponent('transistor-to92', 45, 10, {
    label: 'Q1',
    value: 'Dark: #2C3E50'
});
console.log('  ✓ Transistor (#2C3E50)');

// Electrolytic Capacitor (medium blue)
const capElec = design.addComponent('capacitor-electrolytic', 52, 10, {
    label: 'C1',
    value: 'Medium: #4682B4'
});
console.log('  ✓ Electrolytic Cap (#4682B4)');

// Screw Terminal (green)
const terminal = design.addComponent('screw-terminal-3', 58, 10, {
    label: 'J1',
    value: 'Dark: #228B22'
});
console.log('  ✓ Screw Terminal (#228B22)');

// ============================
// LIGHT COMPONENTS (should have black text)
// ============================

console.log('\nAdding LIGHT components (black text):');

// Resistor (tan/beige)
const resistor = design.addComponent('resistor', 35, 20, {
    label: 'R1',
    value: 'Light: #D2B48C'
});
console.log('  ✓ Resistor (#D2B48C)');

// Ceramic Capacitor (light yellow)
const capCeramic = design.addComponent('capacitor-ceramic', 41, 20, {
    label: 'C2',
    value: 'Light: #FFE4B5'
});
console.log('  ✓ Ceramic Cap (#FFE4B5)');

// LED (red/pink)
const led = design.addComponent('led', 45, 20, {
    label: 'LED1',
    value: 'Light: #FF6B6B'
});
console.log('  ✓ LED (#FF6B6B)');

// Crystal (silver)
const crystal = design.addComponent('crystal', 49, 20, {
    label: 'Y1',
    value: 'Light: #C0C0C0'
});
console.log('  ✓ Crystal (#C0C0C0)');

// Potentiometer (brown)
const pot = design.addComponent('potentiometer', 54, 20, {
    label: 'RV1',
    value: 'Brown: #8B4513'
});
console.log('  ✓ Potentiometer (#8B4513)');

// Button (gray)
const button = design.addComponent('button', 60, 20, {
    label: 'SW1',
    value: 'Light: #95A5A6'
});
console.log('  ✓ Button (#95A5A6)');

// ============================
// ADDITIONAL EXAMPLES
// ============================

console.log('\nAdding more examples:');

// DIP-14
const dip14 = design.addComponent('dip-14', 35, 28, {
    label: 'U2',
    value: 'DIP-14'
});
console.log('  ✓ DIP-14');

// DIP-16
const dip16 = design.addComponent('dip-16', 42, 28, {
    label: 'U3',
    value: 'DIP-16'
});
console.log('  ✓ DIP-16');

// Headers
const header = design.addComponent('header-1x5', 52, 28, {
    label: 'J2',
    value: 'Header'
});
console.log('  ✓ Header 1x5');

// ============================
// EXPORT
// ============================

const filename = 'contrast-test.perfboard.json';
const data = design.toJSON();
design.save(filename);

console.log('\n' + '='.repeat(60));
console.log('Contrast test board created successfully!');
console.log('='.repeat(60));
console.log(`\nFile: ${filename}`);
console.log(`Components: ${data.components.length}`);
console.log('\nInstructions:');
console.log('1. Open this file in the perfboard designer');
console.log('2. Zoom in to see pin labels clearly');
console.log('3. Notice how text is:');
console.log('   - WHITE on dark components (ESP32, DIPs, etc.)');
console.log('   - BLACK on light components (Resistors, LEDs, etc.)');
console.log('4. All labels should be clearly readable!');
console.log('\nThe automatic contrast system ensures perfect readability');
console.log('on any component color without manual configuration.');
