# Notification Badge Component

A lightweight, animated notification badge component with diagonal slide-in, elastic bounce, and blur-out animations.

## Features

- Diagonal slide-in animation from top-right corner
- Elastic bounce effect on appearance
- Shrink and blur effect on disappearance
- Respects `prefers-reduced-motion` accessibility setting
- Dark mode support
- CSS Custom Properties for easy customization
- Zero JavaScript dependencies (JavaScript only for interaction control)

## Installation

Copy `styles.css` to your project and import it:

```html
<link rel="stylesheet" href="path/to/styles.css">
```

Or import in your CSS:

```css
@import url('path/to/styles.css');
```

## Basic Usage

### HTML Structure

```html
<div class="t-badge-container">
  <button>Notifications</button>
  <span class="t-badge" data-open="false">5</span>
</div>
```

The parent element must have the class `t-badge-container` for proper positioning.

### Showing the Badge

```javascript
const badge = document.querySelector('.t-badge');
badge.setAttribute('data-open', 'true');
```

### Hiding the Badge

```javascript
badge.setAttribute('data-open', 'false');

// Optional: reset display after animation completes
setTimeout(() => {
  if (badge.getAttribute('data-open') === 'false') {
    badge.style.display = 'none';
  }
}, 180); // Match shrink duration
```

### Updating Badge Count

```javascript
badge.textContent = newCount;
```

## Variants

### Size Variants

```html
<!-- Small badge -->
<span class="t-badge t-badge--small" data-open="false">3</span>

<!-- Default badge -->
<span class="t-badge" data-open="false">5</span>

<!-- Large badge -->
<span class="t-badge t-badge--large" data-open="false">99+</span>
```

### Color Variants

```html
<!-- Default (red) -->
<span class="t-badge" data-open="false">5</span>

<!-- Success (green) -->
<span class="t-badge t-badge--success" data-open="false">2</span>

<!-- Warning (orange) -->
<span class="t-badge t-badge--warning" data-open="false">7</span>

<!-- Info (blue) -->
<span class="t-badge t-badge--info" data-open="false">12</span>
```

## Customization

### CSS Custom Properties

You can customize the badge by overriding these CSS variables:

```css
.my-custom-badge {
  --t-badge-bg: #8b5cf6;              /* Background color */
  --t-badge-text: #ffffff;            /* Text color */
  --t-badge-size: 20px;               /* Badge size */
  --t-badge-font-size: 12px;          /* Font size */
  --t-badge-offset: -8px;             /* Position offset */
  --t-badge-slide-duration: 260ms;    /* Slide-in duration */
  --t-badge-bounce-duration: 500ms;   /* Bounce duration */
  --t-badge-shrink-duration: 180ms;   /* Shrink duration */
  --t-badge-blur-amount: 2px;         /* Blur amount on hide */
}
```

### Dark Mode

Dark mode colors are automatically applied via `prefers-color-scheme: dark`:

```css
@media (prefers-color-scheme: dark) {
  :root {
    --t-badge-bg: #dc2626;
    --t-badge-text: #fef2f2;
  }
}
```

## Animation Details

### Slide-in Animation (260ms)
- Diagonal entry from top-right corner
- Scales from 0.3 to 1.0
- Fades in from 0 to 1 opacity
- Easing: `ease-out`

### Bounce Animation (500ms)
- Starts after slide-in completes
- Scales to 1.2 at midpoint
- Returns to 1.0
- Easing: `cubic-bezier(0.34, 1.36, 0.64, 1)` for elastic effect

### Shrink-blur Animation (180ms)
- Scales down to 0.3
- Applies 2px blur
- Fades out to 0 opacity
- Easing: `ease-in`

## Accessibility

### Reduced Motion Support

Users with `prefers-reduced-motion: reduce` will see:
- Simple fade-in instead of slide + bounce
- Simple fade-out instead of shrink + blur
- No scale or blur effects

### Screen Readers

For better accessibility, add ARIA attributes:

```html
<div class="t-badge-container">
  <button aria-label="Notifications">
    <span class="icon">🔔</span>
  </button>
  <span 
    class="t-badge" 
    data-open="false"
    role="status"
    aria-live="polite"
    aria-label="5 unread notifications">
    5
  </span>
</div>
```

## Browser Support

- Chrome/Edge 88+
- Firefox 85+
- Safari 14+
- All modern browsers with CSS animations support

## Examples

### With Icon

```html
<div class="t-badge-container">
  <svg width="24" height="24" viewBox="0 0 24 24">
    <!-- bell icon -->
  </svg>
  <span class="t-badge" data-open="false">3</span>
</div>
```

### With Avatar

```html
<div class="t-badge-container">
  <img src="avatar.jpg" alt="User" class="avatar">
  <span class="t-badge t-badge--success" data-open="false">1</span>
</div>
```

### Multiple Badges

```html
<div class="notification-bar">
  <div class="t-badge-container">
    <button>Messages</button>
    <span class="t-badge" id="messages-badge" data-open="false">12</span>
  </div>
  
  <div class="t-badge-container">
    <button>Alerts</button>
    <span class="t-badge t-badge--warning" id="alerts-badge" data-open="false">3</span>
  </div>
</div>
```

## Integration Examples

### React

```jsx
function NotificationButton() {
  const [count, setCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (count > 0) {
      setIsOpen(true);
    }
  }, [count]);

  const handleHide = () => {
    setIsOpen(false);
    setTimeout(() => setCount(0), 180);
  };

  return (
    <div className="t-badge-container">
      <button onClick={handleHide}>Notifications</button>
      <span 
        className="t-badge" 
        data-open={isOpen.toString()}>
        {count}
      </span>
    </div>
  );
}
```

### Vue

```vue
<template>
  <div class="t-badge-container">
    <button @click="handleClick">Notifications</button>
    <span 
      class="t-badge" 
      :data-open="isOpen.toString()">
      {{ count }}
    </span>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';

const count = ref(0);
const isOpen = ref(false);

watch(count, (newCount) => {
  if (newCount > 0) {
    isOpen.value = true;
  }
});

function handleClick() {
  isOpen.value = false;
  setTimeout(() => count.value = 0, 180);
}
</script>
```

## Performance Notes

- Uses GPU-accelerated properties (transform, opacity)
- No JavaScript required for animations
- Minimal repaints and reflows
- Optimized for 60fps animations

## Troubleshooting

### Badge not appearing
- Ensure parent has `t-badge-container` class
- Check that `data-open` attribute is set to `"true"`
- Verify styles.css is properly loaded

### Animations not smooth
- Check if hardware acceleration is enabled
- Verify browser supports CSS transforms
- Test without browser extensions that may interfere

### Badge position incorrect
- Parent element must be `position: relative`
- Check for conflicting position styles
- Verify parent element is not `display: inline`

## License

MIT
