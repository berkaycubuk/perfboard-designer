# Perfboard Component Reference for AI Agents

This document provides a complete reference for programmatically generating perfboard circuit designs using the `design-generator.js` module.

## Table of Contents
- [Quick Start](#quick-start)
- [Component Types](#component-types)
- [Pin Diagrams](#pin-diagrams)
- [Rotation Guide](#rotation-guide)
- [Wire Colors](#wire-colors)
- [API Reference](#api-reference)
- [Common Patterns](#common-patterns)

## Quick Start

```javascript
const { DesignGenerator, WIRE_COLORS } = require('./design-generator.js');

// Create a new design
const design = new DesignGenerator('My Circuit', 60, 40);

// Add components
const led = design.addComponent('led', 10, 10);
const resistor = design.addComponent('resistor', 10, 15, { value: '220Ω' });

// Connect them
design.connectPins(led, '-', resistor, '1', WIRE_COLORS.BLUE);

// Save to file
design.save('my-circuit.perfboard.json');
```

## Component Types

All 31 available component types with pin labels:

### Passive Components

| Type ID | Name | Pins | Pin Labels |
|---------|------|------|------------|
| `resistor` | Resistor | 2 | `1`, `2` |
| `resistor-small` | Resistor (Small) | 2 | `1`, `2` |
| `capacitor-ceramic` | Ceramic Capacitor | 2 | `1`, `2` |
| `capacitor-electrolytic` | Electrolytic Capacitor | 2 | `+`, `-` |

**Pin Spacing:**
- `resistor`: 3 columns apart (pins at col 0 and col 3)
- `resistor-small`: 2 columns apart
- `capacitor-ceramic`: 1 column apart
- `capacitor-electrolytic`: 1 column apart (polarized)

### Semiconductors

| Type ID | Name | Pins | Pin Labels |
|---------|------|------|------------|
| `diode` | Diode | 2 | `A` (anode), `K` (cathode) |
| `led` | LED | 2 | `+` (anode), `-` (cathode) |
| `transistor-to92` | Transistor (TO-92) | 3 | `E`, `B`, `C` |

**Pin Spacing:**
- `diode`: 2 columns apart (A at col 0, K at col 2)
- `led`: 1 column apart (+ at col 0, - at col 1)
- `transistor-to92`: Pins at col 0, 1, 2 (E, B, C)

### ICs (Integrated Circuits)

| Type ID | Name | Pins | Pin Numbering |
|---------|------|------|---------------|
| `dip-8` | DIP-8 | 8 | `1-4` (left side), `5-8` (right side) |
| `dip-14` | DIP-14 | 14 | `1-7` (left side), `8-14` (right side) |
| `dip-16` | DIP-16 | 16 | `1-8` (left side), `9-16` (right side) |
| `dip-20` | DIP-20 | 20 | `1-10` (left side), `11-20` (right side) |
| `dip-28` | DIP-28 | 28 | `1-14` (left side), `15-28` (right side) |

**All DIP ICs:**
- 3 columns wide (pins on left at col 0, pins on right at col 3)
- Pin 1 starts at row 0 on the left side
- Pin numbering goes down the left side, then up the right side
- Standard convention: Pin 1 is VCC or signal input, bottom pin is GND

### Connectors

**Single-row Headers:**

| Type ID | Name | Pins | Pin Labels |
|---------|------|------|------------|
| `header-1x2` | Header 1x2 | 2 | `1`, `2` |
| `header-1x3` | Header 1x3 | 3 | `1`, `2`, `3` |
| `header-1x4` | Header 1x4 | 4 | `1`, `2`, `3`, `4` |
| `header-1x5` | Header 1x5 | 5 | `1`, `2`, `3`, `4`, `5` |
| `header-1x6` | Header 1x6 | 6 | `1`, `2`, `3`, `4`, `5`, `6` |
| `header-1x8` | Header 1x8 | 8 | `1-8` |
| `header-1x10` | Header 1x10 | 10 | `1-10` |

All single-row headers: pins are vertically spaced 1 row apart, all at col 0.

**Dual-row Headers:**

| Type ID | Name | Pins | Pin Layout |
|---------|------|------|------------|
| `header-2x2` | Header 2x2 | 4 | Left: `1`, `2`; Right: `3`, `4` |
| `header-2x3` | Header 2x3 | 6 | Left: `1`, `2`, `3`; Right: `4`, `5`, `6` |
| `header-2x4` | Header 2x4 | 8 | Left: `1-4`; Right: `5-8` |
| `header-2x5` | Header 2x5 | 10 | Left: `1-5`; Right: `6-10` |

All dual-row headers: 1 column wide, left column at col 0, right column at col 1.

**Screw Terminals:**

| Type ID | Name | Pins | Pin Spacing |
|---------|------|------|-------------|
| `screw-terminal-2` | Screw Terminal 2-pin | 2 | Pins at col 0, 2 |
| `screw-terminal-3` | Screw Terminal 3-pin | 3 | Pins at col 0, 2, 4 |
| `screw-terminal-4` | Screw Terminal 4-pin | 4 | Pins at col 0, 2, 4, 6 |
| `screw-terminal-5` | Screw Terminal 5-pin | 5 | Pins at col 0, 2, 4, 6, 8 |

All screw terminals: pins spaced 2 columns apart, all at row 0.

### Miscellaneous

| Type ID | Name | Pins | Pin Labels |
|---------|------|------|------------|
| `potentiometer` | Potentiometer | 3 | `1`, `2`, `3` |
| `button` | Push Button | 4 | `1`, `2`, `3`, `4` |
| `crystal` | Crystal | 2 | `1`, `2` |
| `switch-spst` | Switch SPST | 2 | `1`, `2` |

**Pin Layouts:**
- `potentiometer`: Pins at col 0, 1, 2 (all row 0)
- `button`: 2x2 layout - pins at (0,0), (1,0), (0,1), (1,1)
- `crystal`: Pins 2 columns apart (col 0 and col 2)
- `switch-spst`: Pins 2 columns apart (col 0 and col 2)

## Pin Diagrams

### Two-Pin Components (Resistor, Diode, LED)

```
Resistor (rotation 0):
  1       2
  o───────o
  col 0   col 3

LED (rotation 0):
  +   -
  o───o
  col 0  col 1

Diode (rotation 0):
  A     K
  o─────o
  col 0  col 2
```

### Three-Pin Components (Transistor, Potentiometer)

```
Transistor TO-92 (rotation 0):
  E   B   C
  o   o   o
  col 0 1 2

Potentiometer (rotation 0):
  1   2   3
  o───o───o
  col 0 1 2
```

### DIP-8 IC (rotation 0)

```
     ┌───┐
  1 ─┤   ├─ 8
  2 ─┤   ├─ 7
  3 ─┤   ├─ 6
  4 ─┤   ├─ 5
     └───┘

Pin positions:
Left side (col 0): 1,2,3,4 at rows 0,1,2,3
Right side (col 3): 8,7,6,5 at rows 0,1,2,3
```

### DIP-14 IC (rotation 0)

```
      ┌───┐
   1 ─┤   ├─ 14
   2 ─┤   ├─ 13
   3 ─┤   ├─ 12
   4 ─┤   ├─ 11
   5 ─┤   ├─ 10
   6 ─┤   ├─ 9
   7 ─┤   ├─ 8
      └───┘

Left side (col 0): 1-7 at rows 0-6
Right side (col 3): 14-8 at rows 0-6
```

### Headers

```
Header 1x4 (rotation 0):
  1 o
  2 o  (vertical, single column)
  3 o
  4 o
  col 0

Header 2x3 (rotation 0):
  1 o─o 4
  2 o─o 5  (2 columns wide)
  3 o─o 6
  col 0,1
```

### Button (4-pin)

```
Button (rotation 0):
  1 o─o 2
    │ │
  3 o─o 4

Pins at: (0,0), (1,0), (0,1), (1,1)
```

## Rotation Guide

Components can be rotated in 90-degree increments: `0`, `90`, `180`, `270`.

**Rotation Transform (from pin 1 position):**
- `0°`: Original position (col, row)
- `90°`: Rotated clockwise (-row, col)
- `180°`: Upside down (-col, -row)
- `270°`: Rotated counter-clockwise (row, -col)

**Example: Resistor Rotation**

```
Rotation 0° (horizontal):
  1───2
  o───o
  (0,0) (3,0)

Rotation 90° (vertical):
  1
  o
  │
  │
  │
  o
  2
  (0,0) (0,3)

Rotation 180° (horizontal, flipped):
  2───1
  o───o
  (0,0) (-3,0)

Rotation 270° (vertical, flipped):
  2
  o
  │
  │
  │
  o
  1
  (0,0) (0,-3)
```

**Common Use Cases:**
- Resistor/LED horizontal: `rotation: 0`
- Resistor/LED vertical: `rotation: 90`
- DIP IC facing right: `rotation: 0`
- DIP IC facing down: `rotation: 90`

## Wire Colors

Use the `WIRE_COLORS` constants for standard colors:

```javascript
const { WIRE_COLORS } = require('./design-generator.js');

WIRE_COLORS.RED      // '#FF0000' - Power (VCC, 3.3V, 5V)
WIRE_COLORS.BLACK    // '#000000' - Ground (GND)
WIRE_COLORS.BLUE     // '#0000FF' - Signal lines
WIRE_COLORS.GREEN    // '#00FF00' - Signal lines
WIRE_COLORS.YELLOW   // '#FFFF00' - Signal lines
WIRE_COLORS.ORANGE   // '#FFA500' - Signal lines
WIRE_COLORS.WHITE    // '#FFFFFF' - Signal lines
WIRE_COLORS.PURPLE   // '#800080' - Signal lines
```

**Recommended Conventions:**
- **Red**: VCC, +5V, +3.3V, power supply
- **Black**: GND, ground
- **Blue**: General signal lines, data
- **Green**: Clock signals, control signals
- **Yellow**: Analog signals
- **Orange**: High-frequency or special signals
- **White**: Optional/alternative signals
- **Purple**: I2C, SPI, serial communication

## API Reference

### DesignGenerator Class

#### Constructor

```javascript
new DesignGenerator(name, cols, rows)
```

- `name` (string): Design name (default: 'Untitled')
- `cols` (number): Board width in columns (default: 60)
- `rows` (number): Board height in rows (default: 40)

#### Component Methods

**addComponent(typeId, col, row, opts)**

Add a component to the design.

```javascript
const led = design.addComponent('led', 10, 10, {
    rotation: 0,      // Optional: 0, 90, 180, 270
    label: 'LED1',    // Optional: auto-generated if omitted
    value: 'Red LED'  // Optional: component value/description
});
```

Returns: Component reference object

**getPin(compRef, pinLabel)**

Get absolute position of a component pin.

```javascript
const ledPlus = design.getPin(led, '+');
// Returns: { col: 10, row: 10 }
```

**getPins(compRef)**

Get all pin positions for a component.

```javascript
const pins = design.getPins(led);
// Returns: [
//   { col: 10, row: 10, label: '+' },
//   { col: 11, row: 10, label: '-' }
// ]
```

**getComponentByLabel(label)**

Look up a component by its label.

```javascript
const led = design.getComponentByLabel('LED1');
```

#### Wire Methods

**addWire(points, color)**

Add a raw polyline wire.

```javascript
design.addWire([
    { col: 10, row: 10 },
    { col: 15, row: 10 },
    { col: 15, row: 15 }
], WIRE_COLORS.BLUE);
```

**connectPins(comp1, pin1, comp2, pin2, color)**

Connect two component pins with automatic L-shaped routing.

```javascript
design.connectPins(led, '-', resistor, '1', WIRE_COLORS.BLUE);
```

**connectPinToPoint(comp, pin, col, row, color)**

Connect a component pin to an arbitrary grid point.

```javascript
design.connectPinToPoint(led, '+', 20, 10, WIRE_COLORS.RED);
```

**addPowerRail(col, rowStart, rowEnd, color)**

Add a vertical power rail.

```javascript
design.addPowerRail(5, 0, 39, WIRE_COLORS.RED);
```

**addGroundRail(col, rowStart, rowEnd)**

Add a vertical ground rail (black).

```javascript
design.addGroundRail(55, 0, 39);
```

**addBus(colStart, colEnd, row, color)**

Add a horizontal bus wire.

```javascript
design.addBus(10, 30, 5, WIRE_COLORS.BLUE);
```

**connectToRail(comp, pin, railCol, color)**

Connect a component pin horizontally to a vertical rail.

```javascript
design.connectToRail(led, '+', 5, WIRE_COLORS.RED);
```

**connectMultiplePins(pairs, color)**

Daisy-chain multiple pins together.

```javascript
design.connectMultiplePins([
    [comp1, '1'],
    [comp2, '2'],
    [comp3, '3']
], WIRE_COLORS.BLUE);
```

#### Validation and Output

**validate()**

Validate the design for errors and warnings.

```javascript
const result = design.validate();
// Returns: {
//   valid: true/false,
//   errors: ['error messages...'],
//   warnings: ['warning messages...']
// }
```

**toJSON()**

Convert design to JSON format.

```javascript
const data = design.toJSON();
```

**save(filename)**

Save design to a file.

```javascript
design.save('my-circuit.perfboard.json');
```

#### Static Methods

**DesignGenerator.listComponentTypes()**

List all available component types.

```javascript
const types = DesignGenerator.listComponentTypes();
// Returns array of { id, name, category, pins }
```

## Common Patterns

### Basic LED Circuit

```javascript
const design = new DesignGenerator('LED Circuit', 30, 20);

// Power rails
design.addPowerRail(2, 0, 19, WIRE_COLORS.RED);
design.addGroundRail(27, 0, 19, WIRE_COLORS.BLACK);

// Components
const led = design.addComponent('led', 10, 10);
const resistor = design.addComponent('resistor-small', 10, 13, {
    value: '220Ω',
    rotation: 90
});

// Connections
design.connectPins(led, '-', resistor, '1', WIRE_COLORS.BLUE);
design.connectToRail(resistor, '2', 27, WIRE_COLORS.BLACK);
design.connectToRail(led, '+', 2, WIRE_COLORS.RED);

design.save('led-circuit.perfboard.json');
```

### IC with Bypass Capacitors

```javascript
const design = new DesignGenerator('555 Timer', 40, 30);

// Add IC
const ic = design.addComponent('dip-8', 15, 10, {
    label: 'U1',
    value: 'NE555'
});

// Bypass capacitor between VCC and GND
const cap = design.addComponent('capacitor-ceramic', 20, 8, {
    value: '0.1µF'
});

// Power connections
design.connectPins(ic, '8', cap, '1', WIRE_COLORS.RED);  // VCC
design.connectPins(ic, '1', cap, '2', WIRE_COLORS.BLACK); // GND

// Add power rails
design.addPowerRail(5, 0, 29, WIRE_COLORS.RED);
design.addGroundRail(35, 0, 29, WIRE_COLORS.BLACK);

// Connect IC to rails
const vccPin = design.getPin(ic, '8');
const gndPin = design.getPin(ic, '1');
design.connectPinToPoint(ic, '8', 5, vccPin.row, WIRE_COLORS.RED);
design.connectPinToPoint(ic, '1', 35, gndPin.row, WIRE_COLORS.BLACK);

design.save('555-timer.perfboard.json');
```

### Voltage Divider

```javascript
const design = new DesignGenerator('Voltage Divider', 25, 20);

// Power rails
design.addPowerRail(2, 0, 19, WIRE_COLORS.RED);
design.addGroundRail(22, 0, 19, WIRE_COLORS.BLACK);

// Two resistors in series
const r1 = design.addComponent('resistor', 10, 5, {
    value: '10kΩ',
    rotation: 90
});
const r2 = design.addComponent('resistor', 10, 10, {
    value: '10kΩ',
    rotation: 90
});

// Connect resistors in series
design.connectPins(r1, '2', r2, '1', WIRE_COLORS.BLUE);

// Connect to power and ground
design.connectToRail(r1, '1', 2, WIRE_COLORS.RED);
design.connectToRail(r2, '2', 22, WIRE_COLORS.BLACK);

// Output tap point (middle connection)
const midpoint = design.getPin(r1, '2');
design.addWire([
    midpoint,
    { col: 15, row: midpoint.row }
], WIRE_COLORS.YELLOW);

design.save('voltage-divider.perfboard.json');
```

### ESP32 with LED

```javascript
const design = new DesignGenerator('ESP32 LED', 50, 35);

// ESP32 as dual-row header (simplified pinout)
const esp32 = design.addComponent('header-2x10', 15, 10, {
    label: 'U1',
    value: 'ESP32'
});

// LED and resistor
const led = design.addComponent('led', 30, 15, {
    value: 'Red'
});
const resistor = design.addComponent('resistor-small', 30, 18, {
    value: '220Ω',
    rotation: 90
});

// Connect LED to resistor to ground
design.connectPins(led, '-', resistor, '1', WIRE_COLORS.BLUE);

// Ground rail
design.addGroundRail(45, 0, 34, WIRE_COLORS.BLACK);
design.connectToRail(resistor, '2', 45, WIRE_COLORS.BLACK);

// Connect ESP32 GPIO to LED
// Assume pin 5 on ESP32 is GPIO2
design.connectPins(esp32, '5', led, '+', WIRE_COLORS.GREEN);

// Power connection
design.addPowerRail(5, 0, 34, WIRE_COLORS.RED);
design.connectToRail(esp32, '6', 5, WIRE_COLORS.RED); // VCC pin

design.save('esp32-led.perfboard.json');
```

### Multiple LEDs in Parallel

```javascript
const design = new DesignGenerator('LED Array', 40, 30);

// Power rails
design.addPowerRail(3, 0, 29, WIRE_COLORS.RED);
design.addGroundRail(37, 0, 29, WIRE_COLORS.BLACK);

// Create 4 LEDs with resistors
for (let i = 0; i < 4; i++) {
    const row = 5 + i * 5;

    const led = design.addComponent('led', 15, row);
    const resistor = design.addComponent('resistor-small', 15, row + 2, {
        value: '220Ω',
        rotation: 90
    });

    // Connect LED to resistor
    design.connectPins(led, '-', resistor, '1', WIRE_COLORS.BLUE);

    // Connect to power and ground
    design.connectToRail(led, '+', 3, WIRE_COLORS.RED);
    design.connectToRail(resistor, '2', 37, WIRE_COLORS.BLACK);
}

design.save('led-array.perfboard.json');
```

## Tips for AI Agents

1. **Start with power distribution**: Add power and ground rails first to establish the power architecture.

2. **Place components logically**: Position components to minimize wire crossings and lengths.

3. **Use rotation for space efficiency**: Rotate resistors and capacitors vertically (90°) to save horizontal space.

4. **Auto-labeling**: If you don't specify a label, components are automatically labeled (R1, R2, LED1, U1, etc.).

5. **Validate before saving**: Always call `design.validate()` to check for errors before saving.

6. **Common spacing**:
   - Leave 3-5 columns between component groups
   - Place power rails at the edges (col 2-5 and col 55-58 on a 60-column board)
   - Leave a 2-3 row margin at top and bottom

7. **Pin lookup**: Use `getPin()` to get absolute positions for complex routing scenarios.

8. **Color coding**: Follow the wire color conventions for readability and debugging.

9. **Bypass capacitors**: Always add bypass capacitors near IC power pins (0.1µF ceramic caps between VCC and GND).

10. **Component values**: Use the `value` field to document resistor values, capacitor ratings, IC part numbers, etc.
