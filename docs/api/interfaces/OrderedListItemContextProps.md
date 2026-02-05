[**tinky-ordered-list**](../README.md)

---

[tinky-ordered-list](../globals.md) / OrderedListItemContextProps

# Interface: OrderedListItemContextProps

Props interface for the OrderedListItemContext.

OrderedListItemContextProps

## Example

```typescript
// Root level items
const firstItem: OrderedListItemContextProps = { number: "1." };
const secondItem: OrderedListItemContextProps = { number: "2." };

// Nested level items
const nestedItem1: OrderedListItemContextProps = { number: "2.1." };
const nestedItem2: OrderedListItemContextProps = { number: "2.2." };

// Deeply nested items
const deeplyNested: OrderedListItemContextProps = { number: "2.1.1." };
```

## See

- [OrderedListItemContext](../variables/OrderedListItemContext.md)
- [OrderedListContext](../variables/OrderedListContext.md)

## Properties

### number

> `readonly` **number**: `string`

The formatted number to display before the list item content.
This is typically a numbered string like:

- "1." - First item at root level
- "2." - Second item at root level
- "2.1." - First nested item under item 2
- "2.1.1." - First deeply nested item

The number is determined by the parent OrderedList component based on:

- The current nesting depth
- The item's index within the current list
- The parent list's number prefix (for nested lists)
