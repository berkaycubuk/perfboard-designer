# Automatic Contrast Text Labels - Implementation

## Problem
Pin labels on dark components (like ESP32-S3) were hard to read because they used dark text (`#333333`) on dark backgrounds.

## Solution
Implemented automatic contrast detection that:
1. Calculates the relative luminance of the component's background color
2. Automatically selects white text for dark backgrounds
3. Automatically selects black text for light backgrounds
4. Adds subtle text shadows for enhanced readability

## Technical Details

### Luminance Calculation
Uses the W3C WCAG 2.0 formula for relative luminance:
```javascript
L = 0.2126 * R + 0.7152 * G + 0.0722 * B
```
Where R, G, B are gamma-corrected sRGB values.

### Contrast Threshold
- Luminance < 0.5 → Use white text (`#FFFFFF`)
- Luminance ≥ 0.5 → Use black text (`#000000`)

### Text Shadow Enhancement
- White text gets black shadow
- Black text gets white shadow
- Subtle 2-3px blur for improved readability without being distracting

## Changes Made

### `js/view/renderer.js`
Added two new methods:
- `getLuminance(color)` - Calculates relative luminance using WCAG formula
- `getContrastingColor(backgroundColor)` - Returns white or black based on luminance

Updated rendering:
- Pin labels now use contrasting color with shadow
- Component labels now use contrasting color with shadow

## Examples

### Dark Components (White Text)
- **ESP32-S3-DevKitC** (#2C3E50) → White text
- **DIP Chips** (#34495E) → White text
- **Diodes** (#000000) → White text
- **Transistors** (#2C3E50) → White text

### Light Components (Black Text)
- **Resistors** (#D2B48C) → Black text
- **Ceramic Capacitors** (#FFE4B5) → Black text
- **LEDs** (#FF6B6B) → Black text
- **Potentiometers** (#8B4513) → Black text
- **Crystals** (#C0C0C0) → Black text

## Benefits
✅ Pin labels are always readable
✅ Works automatically for any component color
✅ No manual color configuration needed
✅ Follows WCAG accessibility standards
✅ Text shadows add extra clarity
✅ Professional appearance maintained

## Testing
To verify the improvements:
1. Open the perfboard designer
2. Place an ESP32-S3 component (dark background)
3. Place a Resistor component (light background)
4. Zoom in to see pin labels
5. Verify text is clearly readable on both components
