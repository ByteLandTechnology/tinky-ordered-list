[**tinky-ordered-list**](../README.md)

---

[tinky-ordered-list](../globals.md) / orderedListTheme

# Variable: orderedListTheme

> `const` **orderedListTheme**: `object`

Default theme configuration for OrderedList components.

This theme provides all necessary style functions for rendering
OrderedList components in terminal UIs. It follows the tinky-theme
ComponentTheme interface for seamless integration with the theme system.

Theme structure:

- `styles` - Style functions for each component element

Style functions:
Each style function returns props for the corresponding component:

- `styles.list()` - BoxProps for the container list
- `styles.listItem()` - BoxProps for individual list items
- `styles.marker()` - TextProps for the marker text
- `styles.content()` - BoxProps for the item content

## Type Declaration

### styles

> **styles**: `object`

#### styles.content()

> **content**: () => [`BoxProps`](#)

Style function for the item content container.

##### Returns

[`BoxProps`](#)

Props for rendering item content

The content container holds the actual item text/elements.

Applied styles:

- `flexDirection: "column"` - Stacks content elements vertically

This allows items to contain multiple elements (text, nested lists, etc.)
while maintaining proper layout.

##### Example

```typescript
import { orderedListTheme } from "tinky-ordered-list";

const contentStyles = orderedListTheme.styles.content();
// Returns: { flexDirection: "column" }

<Box {...contentStyles}>
  <Text>Primary content</Text>
  <Text>Secondary content</Text>
</Box>
```

#### styles.list()

> **list**: () => [`BoxProps`](#)

Style function for the list container.

##### Returns

[`BoxProps`](#)

Props for rendering the list container

The list container uses a column flex layout to stack list items vertically.

Applied styles:

- `flexDirection: "column"` - Stacks items top-to-bottom

##### Example

```typescript
import { orderedListTheme } from "tinky-ordered-list";

const listStyles = orderedListTheme.styles.list();
// Returns: { flexDirection: "column" }

<Box {...listStyles}>
  <OrderedList.Item>Item 1</OrderedList.Item>
</Box>
```

#### styles.listItem()

> **listItem**: () => [`BoxProps`](#)

Style function for individual list items.

##### Returns

[`BoxProps`](#)

Props for rendering each list item

Each list item is a flex container that includes the marker and content.

Applied styles:

- `gap: 1` - Adds spacing between marker and content

##### Example

```typescript
import { orderedListTheme } from "tinky-ordered-list";

const itemStyles = orderedListTheme.styles.listItem();
// Returns: { gap: 1 }

<Box {...itemStyles}>
  <Text>1.</Text>
  <Text>Item content</Text>
</Box>
```

#### styles.marker()

> **marker**: () => [`TextProps`](#)

Style function for the marker text element.

##### Returns

[`TextProps`](#)

Props for rendering the marker character

The marker is the numbered text (e.g., "1.", "2.", "2.1.").

Applied styles:

- `dimColor: true` - Renders marker in dimmed color for visual hierarchy

Dimming the marker creates a visual distinction between the marker
and the content, making the list easier to scan.

##### Example

```typescript
import { orderedListTheme } from "tinky-ordered-list";

const markerStyles = orderedListTheme.styles.marker();
// Returns: { dimColor: true }

<Text {...markerStyles}>1.</Text>
```

## Examples

Using the theme directly:

```tsx
import { orderedListTheme } from "tinky-ordered-list";

const { styles } = orderedListTheme;
const listProps = styles.list();
// listProps === { flexDirection: "column" }
```

Integrating with theme provider:

```tsx
import { ThemeProvider } from "tinky-theme";
import { orderedListTheme } from "tinky-ordered-list";

<ThemeProvider
  theme={{
    components: {
      OrderedList: orderedListTheme,
    },
  }}
>
  <OrderedList>
    <OrderedList.Item>Item 1</OrderedList.Item>
  </OrderedList>
</ThemeProvider>;
```

## See

- [OrderedListTheme](../type-aliases/OrderedListTheme.md)
- [OrderedListProps](../interfaces/OrderedListProps.md)
