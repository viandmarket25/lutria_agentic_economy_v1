# Trading Calendar Components

This directory contains two complementary calendar components for visualizing trading performance:

## Components

### 1. CalendarViewMini (`calendar-view-mini.vue`)
- **Purpose**: Detailed monthly view showing daily trading performance
- **Features**:
  - Daily profit/loss visualization
  - Trade count per day
  - Interactive tooltips with detailed metrics
  - Navigation between months
  - Color-coded profitable vs losing days

### 2. CalendarViewYearly (`calendar-view-yearly.vue`) ⭐ NEW
- **Purpose**: High-level yearly overview comparing monthly performance
- **Features**:
  - Monthly performance grid (4x3 layout)
  - Multi-year comparison mode
  - Performance metrics per month (P&L, win rate, avg trade)
  - Visual performance bars
  - Interactive tooltips with detailed monthly stats
  - Click-to-navigate to detailed monthly view

## Usage

### Basic Implementation
```vue
<template>
  <div>
    <!-- Monthly detailed view -->
    <calendar-view-mini :trades="trades" />
    
    <!-- Yearly overview -->
    <calendar-view-yearly 
      :trades="trades" 
      @month-selected="handleMonthSelected" />
  </div>
</template>

<script>
import CalendarViewMini from './calendar-view-mini.vue';
import CalendarViewYearly from './calendar-view-yearly.vue';

export default {
  components: {
    CalendarViewMini,
    CalendarViewYearly
  },
  data() {
    return {
      trades: [] // Array of trade objects
    }
  },
  methods: {
    handleMonthSelected(monthData) {
      // Navigate to detailed monthly view
      console.log('Selected month:', monthData);
    }
  }
}
</script>
```

### Integrated Toggle View (as in BacktestResult)
```vue
<template>
  <div class="bg-theme-card/60 rounded-lg">
    <!-- Toggle buttons -->
    <div class="flex justify-end p-2 border-b border-theme-layout">
      <div class="flex gap-1 bg-theme-secondary/10 rounded-lg p-1">
        <button @click="viewMode = 'monthly'">Monthly</button>
        <button @click="viewMode = 'yearly'">Yearly</button>
      </div>
    </div>
    
    <!-- Calendar views -->
    <calendar-view-mini v-if="viewMode === 'monthly'" :trades="trades" />
    <calendar-view-yearly v-if="viewMode === 'yearly'" :trades="trades" />
  </div>
</template>
```

## Trade Data Format

Both components expect an array of trade objects with the following structure:

```javascript
{
  symbol: 'BTCUSD',        // Trading pair
  type: 'buy',             // 'buy' or 'sell'
  profit: 120.25,          // Profit/loss amount
  volume: 0.5,             // Trade volume
  openTime: 1640995200000, // Open timestamp (ms)
  closeTime: 1640998800000 // Close timestamp (ms)
}
```

## Yearly Calendar Features

### View Modes
1. **Single Year**: Navigate through individual years
2. **All Years**: Compare multiple years side-by-side

### Performance Metrics (per month)
- Total trades count
- Win/loss ratio and win rate
- Net profit/loss with color coding
- Average trade performance
- Best and worst trading days
- Total volume traded
- Number of active trading days

### Visual Indicators
- **Green background**: Profitable months
- **Red background**: Loss months  
- **Gray background**: No trading activity
- **Performance bars**: Relative performance intensity
- **Color-coded metrics**: Profit (green) vs Loss (red)

### Interactive Features
- **Hover tooltips**: Detailed monthly statistics
- **Click navigation**: Select month to view details
- **Year selection**: Toggle between years
- **Responsive design**: Adapts to container size

## Demo Component

Use `calendar-demo.vue` to see both components in action with sample data:

```vue
<calendar-demo />
```

The demo includes:
- Toggle between monthly and yearly views
- Sample trading data across 2 years
- Feature explanation panel
- Interactive month selection

## Integration Notes

- Both components use the same trade data format
- Yearly view emits `month-selected` event for navigation
- Components are styled with theme-aware CSS classes
- Responsive design works on various screen sizes
- Performance optimized for large datasets

## Styling

Components use CSS classes that follow the theme system:
- `text-theme-primary/secondary/tertiary`
- `bg-theme-card/secondary/lux`
- `border-theme-layout/lux`
- Color-coded profit indicators: `text-[#329a75]` (profit), `text-[#c11d36]` (loss)