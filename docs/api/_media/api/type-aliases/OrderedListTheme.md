[**tinky-ordered-list**](../README.md)

---

[tinky-ordered-list](../globals.md) / OrderedListTheme

# Type Alias: OrderedListTheme

> **OrderedListTheme** = _typeof_ [`orderedListTheme`](../variables/orderedListTheme.md)

Type definition for the OrderedList theme.

## Example

Creating a custom theme that extends the base:

```typescript
import type { OrderedListTheme } from "tinky-ordered-list";
import type { ComponentTheme } from "tinky-theme";

const customTheme: OrderedListTheme = {
  ...orderedListTheme,
  styles: {
    ...orderedListTheme.styles,
    listItem: () => ({
      gap: 2, // Increased spacing
    }),
  },
};
```

## See

- [orderedListTheme](../variables/orderedListTheme.md)
- [ComponentTheme](#)
