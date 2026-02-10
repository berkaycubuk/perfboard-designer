# Perfboard Designer Tools

This directory contains tools for programmatically generating perfboard circuit designs.

## Files

- **`design-generator.js`** - Node.js module for creating circuit designs programmatically
- **`COMPONENT_REFERENCE.md`** - Complete reference guide for AI agents and developers
- **`test-generator.js`** - Test suite for the design generator
- **`example-esp32-led.js`** - Example script for ESP32 with LED circuit
- **`examples/`** - Directory containing example generated circuits
- **`README.md`** - This file

## Quick Start

### CLI Usage

```bash
# List all available component types
node tools/design-generator.js list-components

# Generate an example LED circuit
node tools/design-generator.js example

# Validate a .perfboard.json file
node tools/design-generator.js validate my-circuit.perfboard.json
```

### Module Usage

```javascript
const { DesignGenerator, WIRE_COLORS } = require('./tools/design-generator.js');

// Create a new design
const design = new DesignGenerator('My Circuit', 60, 40);

// Add power rails
design.addPowerRail(5, 0, 39, WIRE_COLORS.RED);
design.addGroundRail(55, 0, 39, WIRE_COLORS.BLACK);

// Add components
const led = design.addComponent('led', 20, 20, { value: 'Red LED' });
const resistor = design.addComponent('resistor', 20, 25, {
    value: '220Ω',
    rotation: 90
});

// Connect components
design.connectPins(led, '-', resistor, '1', WIRE_COLORS.BLUE);
design.connectToRail(resistor, '2', 55, WIRE_COLORS.BLACK);
design.connectToRail(led, '+', 5, WIRE_COLORS.RED);

// Validate and save
const validation = design.validate();
if (validation.valid) {
    design.save('my-circuit.perfboard.json');
} else {
    console.error('Validation errors:', validation.errors);
}
```

## For AI Agents

AI agents (like Claude in CLI mode) can use this module to generate circuit designs from natural language descriptions.

**Example workflow:**

1. Agent reads `COMPONENT_REFERENCE.md` to learn available components
2. Agent writes a Node.js script using the `DesignGenerator` API
3. Agent runs the script to generate a `.perfboard.json` file
4. User opens the file in the perfboard designer app

**Example prompt:**

> "Generate a circuit with an ESP32, an LED with a current-limiting resistor, and connect the LED to GPIO2 of the ESP32."

The agent would:
1. Read the component reference to understand available parts
2. Create a script placing an ESP32 (as a header), LED, and resistor
3. Wire them together with appropriate connections
4. Generate a valid `.perfboard.json` file

## File Format

Generated `.perfboard.json` files use the format:

```json
{
  "version": 1,
  "name": "Circuit Name",
  "cols": 60,
  "rows": 40,
  "components": [
    {
      "id": "component-1",
      "typeId": "led",
      "col": 10,
      "row": 10,
      "rotation": 0,
      "label": "LED1",
      "value": "Red LED"
    }
  ],
  "wires": [
    {
      "id": "wire-1",
      "points": [
        { "col": 10, "row": 10 },
        { "col": 15, "row": 10 }
      ],
      "color": "#0000FF"
    }
  ]
}
```

These files can be opened directly in the perfboard designer web app.

## Component Types

31 component types are available:

- **Passive**: Resistors (2 sizes), capacitors (ceramic, electrolytic)
- **Semiconductors**: Diode, LED, transistor (TO-92)
- **ICs**: DIP-8, DIP-14, DIP-16, DIP-20, DIP-28
- **Connectors**: Headers (1xN, 2xN), screw terminals (2-5 pin)
- **Misc**: Potentiometer, push button, crystal, SPST switch

See `COMPONENT_REFERENCE.md` for complete details with pin diagrams.

## Wire Colors

Standard color constants are provided:

- `RED` - Power (VCC)
- `BLACK` - Ground (GND)
- `BLUE` - Signal lines
- `GREEN` - Clock/control
- `YELLOW` - Analog signals
- `ORANGE` - Special signals
- `WHITE` - Optional signals
- `PURPLE` - Communication (I2C, SPI)

## Validation

The generator includes validation to check:

- Component bounds (all pins within board area)
- Wire bounds
- Pin overlaps (warnings)
- Unknown component types

Always call `design.validate()` before saving to catch errors early.

## Examples

See the example generation code in `design-generator.js` (run with `node tools/design-generator.js example`).

See `COMPONENT_REFERENCE.md` for more usage patterns:
- Basic LED circuit
- IC with bypass capacitors
- Voltage divider
- ESP32 with LED
- LED arrays

## Development

To add new component types:

1. Add the definition to `COMPONENT_TYPES` in `design-generator.js`
2. Add the auto-label prefix to `AUTO_LABEL_PREFIXES`
3. Document it in `COMPONENT_REFERENCE.md`
4. Update the web app's `js/components/definitions.js` to match

## License

Part of the perfboard-designer project.
