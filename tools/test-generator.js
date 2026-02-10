#!/usr/bin/env node

/**
 * Test script for the design generator
 * Creates various test circuits to verify functionality
 */

const { DesignGenerator, WIRE_COLORS } = require('./design-generator.js');

console.log('Running Design Generator Tests...\n');

// Test 1: Basic component placement
console.log('Test 1: Basic Component Placement');
try {
    const design = new DesignGenerator('Test Circuit', 30, 20);
    const led = design.addComponent('led', 10, 10);
    const resistor = design.addComponent('resistor', 15, 10);

    if (led.label === 'LED1' && resistor.label === 'R1') {
        console.log('✓ Auto-labeling works correctly');
    } else {
        console.log('✗ Auto-labeling failed');
    }

    const ledPins = design.getPins(led);
    if (ledPins.length === 2 && ledPins[0].col === 10 && ledPins[1].col === 11) {
        console.log('✓ Pin position calculation works');
    } else {
        console.log('✗ Pin position calculation failed');
    }
} catch (e) {
    console.log('✗ Test 1 failed:', e.message);
}

// Test 2: Rotation
console.log('\nTest 2: Component Rotation');
try {
    const design = new DesignGenerator('Rotation Test', 30, 20);
    const r1 = design.addComponent('resistor', 10, 10, { rotation: 0 });
    const r2 = design.addComponent('resistor', 10, 10, { rotation: 90 });

    const r1Pins = design.getPins(r1);
    const r2Pins = design.getPins(r2);

    // Resistor at 0°: pin 1 at (10,10), pin 2 at (13,10)
    // Resistor at 90°: pin 1 at (10,10), pin 2 at (10,13)
    if (r1Pins[1].col === 13 && r1Pins[1].row === 10 &&
        r2Pins[1].col === 10 && r2Pins[1].row === 13) {
        console.log('✓ Rotation transform works correctly');
    } else {
        console.log('✗ Rotation transform failed');
        console.log('  R1 pin 2:', r1Pins[1]);
        console.log('  R2 pin 2:', r2Pins[1]);
    }
} catch (e) {
    console.log('✗ Test 2 failed:', e.message);
}

// Test 3: Wire connections
console.log('\nTest 3: Wire Connections');
try {
    const design = new DesignGenerator('Wire Test', 30, 20);
    const led = design.addComponent('led', 10, 10);
    const resistor = design.addComponent('resistor', 10, 15, { rotation: 90 });

    const wire = design.connectPins(led, '-', resistor, '1', WIRE_COLORS.BLUE);

    if (wire && wire.points && wire.points.length >= 2) {
        console.log('✓ Wire connection created');
    } else {
        console.log('✗ Wire connection failed');
    }

    if (wire.color === WIRE_COLORS.BLUE) {
        console.log('✓ Wire color set correctly');
    } else {
        console.log('✗ Wire color incorrect');
    }
} catch (e) {
    console.log('✗ Test 3 failed:', e.message);
}

// Test 4: Validation
console.log('\nTest 4: Validation');
try {
    const design = new DesignGenerator('Validation Test', 20, 20);

    // Valid component
    design.addComponent('led', 10, 10);

    // Component out of bounds
    design.addComponent('led', 25, 10); // col 26 will be out of bounds

    const validation = design.validate();

    if (validation.errors.length > 0) {
        console.log('✓ Validation detects out-of-bounds components');
    } else {
        console.log('✗ Validation failed to detect errors');
    }
} catch (e) {
    console.log('✗ Test 4 failed:', e.message);
}

// Test 5: DIP IC pins
console.log('\nTest 5: DIP IC Pin Layout');
try {
    const design = new DesignGenerator('DIP Test', 30, 20);
    const ic = design.addComponent('dip-8', 10, 5);

    const pins = design.getPins(ic);

    // DIP-8 should have 8 pins
    if (pins.length === 8) {
        console.log('✓ DIP-8 has correct number of pins');
    } else {
        console.log('✗ DIP-8 pin count incorrect:', pins.length);
    }

    // Check pin positions
    // Pin 1 should be at (10, 5), pin 8 at (13, 5)
    const pin1 = pins.find(p => p.label === '1');
    const pin8 = pins.find(p => p.label === '8');

    if (pin1 && pin1.col === 10 && pin1.row === 5 &&
        pin8 && pin8.col === 13 && pin8.row === 5) {
        console.log('✓ DIP-8 pin positions correct');
    } else {
        console.log('✗ DIP-8 pin positions incorrect');
        console.log('  Pin 1:', pin1);
        console.log('  Pin 8:', pin8);
    }
} catch (e) {
    console.log('✗ Test 5 failed:', e.message);
}

// Test 6: Complete circuit
console.log('\nTest 6: Complete Circuit Generation');
try {
    const design = new DesignGenerator('Complete Test', 40, 25);

    // Power rails
    design.addPowerRail(5, 0, 24, WIRE_COLORS.RED);
    design.addGroundRail(35, 0, 24, WIRE_COLORS.BLACK);

    // Components
    const led = design.addComponent('led', 15, 10, { value: 'Red' });
    const resistor = design.addComponent('resistor-small', 15, 13, {
        value: '220Ω',
        rotation: 90
    });

    // Connections
    design.connectPins(led, '-', resistor, '1', WIRE_COLORS.BLUE);
    design.connectToRail(resistor, '2', 35, WIRE_COLORS.BLACK);
    design.connectToRail(led, '+', 5, WIRE_COLORS.RED);

    // Validate
    const validation = design.validate();

    if (validation.valid) {
        console.log('✓ Complete circuit validates successfully');
    } else {
        console.log('✗ Complete circuit validation failed');
        console.log('  Errors:', validation.errors);
    }

    // Save
    const filename = 'test-output.perfboard.json';
    design.save(filename);
    console.log(`✓ Circuit saved to ${filename}`);

    // Check file exists
    const fs = require('fs');
    if (fs.existsSync(filename)) {
        const data = JSON.parse(fs.readFileSync(filename, 'utf8'));

        if (data.version === 1 &&
            data.components.length === 2 &&
            data.wires.length === 5) {
            console.log('✓ Saved file has correct structure');
        } else {
            console.log('✗ Saved file structure incorrect');
            console.log('  Components:', data.components.length);
            console.log('  Wires:', data.wires.length);
        }

        // Clean up
        fs.unlinkSync(filename);
    } else {
        console.log('✗ File was not created');
    }
} catch (e) {
    console.log('✗ Test 6 failed:', e.message);
}

// Test 7: Error handling
console.log('\nTest 7: Error Handling');
try {
    const design = new DesignGenerator('Error Test', 30, 20);

    // Try to add invalid component type
    try {
        design.addComponent('invalid-type', 10, 10);
        console.log('✗ Failed to detect invalid component type');
    } catch (e) {
        console.log('✓ Invalid component type detected');
    }

    // Try to get pin from invalid component
    try {
        const comp = design.addComponent('led', 10, 10);
        design.getPin(comp, 'invalid-pin');
        console.log('✗ Failed to detect invalid pin');
    } catch (e) {
        console.log('✓ Invalid pin detected');
    }

    // Try invalid rotation
    try {
        design.addComponent('led', 10, 10, { rotation: 45 });
        console.log('✗ Failed to detect invalid rotation');
    } catch (e) {
        console.log('✓ Invalid rotation detected');
    }
} catch (e) {
    console.log('✗ Test 7 failed:', e.message);
}

// Test 8: Component lookup
console.log('\nTest 8: Component Lookup');
try {
    const design = new DesignGenerator('Lookup Test', 30, 20);

    const led = design.addComponent('led', 10, 10, { label: 'LED1' });
    const found = design.getComponentByLabel('LED1');

    if (found && found.id === led.id) {
        console.log('✓ Component lookup by label works');
    } else {
        console.log('✗ Component lookup failed');
    }

    const notFound = design.getComponentByLabel('NOTEXIST');
    if (notFound === null) {
        console.log('✓ Non-existent component returns null');
    } else {
        console.log('✗ Non-existent component should return null');
    }
} catch (e) {
    console.log('✗ Test 8 failed:', e.message);
}

console.log('\n✅ All tests completed!');
