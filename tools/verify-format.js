#!/usr/bin/env node

/**
 * Verification script to ensure generated files match the expected format
 * for the perfboard designer web app.
 */

const fs = require('fs');
const path = require('path');

function verifyFormat(filename) {
    console.log(`\nVerifying ${filename}...`);

    const data = JSON.parse(fs.readFileSync(filename, 'utf8'));

    const errors = [];
    const checks = [];

    // Check top-level structure
    if (!data.version) errors.push('Missing version field');
    else checks.push('✓ Has version field');

    if (!data.name) errors.push('Missing name field');
    else checks.push('✓ Has name field');

    if (!data.cols || typeof data.cols !== 'number') errors.push('Missing or invalid cols field');
    else checks.push(`✓ Has cols field (${data.cols})`);

    if (!data.rows || typeof data.rows !== 'number') errors.push('Missing or invalid rows field');
    else checks.push(`✓ Has rows field (${data.rows})`);

    if (!Array.isArray(data.components)) errors.push('Missing or invalid components array');
    else checks.push(`✓ Has components array (${data.components.length} items)`);

    if (!Array.isArray(data.wires)) errors.push('Missing or invalid wires array');
    else checks.push(`✓ Has wires array (${data.wires.length} items)`);

    // Check component structure
    if (data.components && data.components.length > 0) {
        const comp = data.components[0];

        if (!comp.id) errors.push('Component missing id field');
        else checks.push('✓ Components have id field');

        if (!comp.typeId) errors.push('Component missing typeId field');
        else checks.push('✓ Components have typeId field');

        if (typeof comp.col !== 'number') errors.push('Component missing col field');
        else checks.push('✓ Components have col field');

        if (typeof comp.row !== 'number') errors.push('Component missing row field');
        else checks.push('✓ Components have row field');

        if (typeof comp.rotation !== 'number') errors.push('Component missing rotation field');
        else checks.push('✓ Components have rotation field');

        if (comp.label === undefined) errors.push('Component missing label field');
        else checks.push('✓ Components have label field');

        if (comp.value === undefined) errors.push('Component missing value field');
        else checks.push('✓ Components have value field');
    }

    // Check wire structure
    if (data.wires && data.wires.length > 0) {
        const wire = data.wires[0];

        if (!wire.id) errors.push('Wire missing id field');
        else checks.push('✓ Wires have id field');

        if (!Array.isArray(wire.points)) errors.push('Wire missing points array');
        else checks.push(`✓ Wires have points array (${wire.points.length} points)`);

        if (!wire.color) errors.push('Wire missing color field');
        else checks.push('✓ Wires have color field');

        if (wire.points && wire.points.length > 0) {
            const point = wire.points[0];
            if (typeof point.col !== 'number' || typeof point.row !== 'number') {
                errors.push('Wire points missing col/row fields');
            } else {
                checks.push('✓ Wire points have col/row fields');
            }
        }
    }

    // Print results
    checks.forEach(check => console.log('  ' + check));

    if (errors.length > 0) {
        console.log('\n❌ Errors found:');
        errors.forEach(err => console.log('  - ' + err));
        return false;
    } else {
        console.log('\n✅ Format validation passed!');
        return true;
    }
}

// Main
console.log('Perfboard Design Format Verifier\n');
console.log('This script verifies that generated .perfboard.json files');
console.log('match the format expected by the perfboard designer app.');

const examplesDir = path.join(__dirname, 'examples');
const files = fs.readdirSync(examplesDir)
    .filter(f => f.endsWith('.perfboard.json'));

if (files.length === 0) {
    console.log('\nNo .perfboard.json files found in examples/');
    process.exit(1);
}

let allPassed = true;

for (const file of files) {
    const filepath = path.join(examplesDir, file);
    try {
        const passed = verifyFormat(filepath);
        if (!passed) allPassed = false;
    } catch (e) {
        console.log(`\n❌ Error verifying ${file}: ${e.message}`);
        allPassed = false;
    }
}

console.log('\n' + '='.repeat(60));
if (allPassed) {
    console.log('✅ All files passed format verification!');
    console.log('Generated files are compatible with the perfboard designer app.');
} else {
    console.log('❌ Some files failed verification.');
    process.exit(1);
}
