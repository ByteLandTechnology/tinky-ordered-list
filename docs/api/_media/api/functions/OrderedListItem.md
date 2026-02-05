[**tinky-ordered-list**](../README.md)

---

[tinky-ordered-list](../globals.md) / OrderedListItem

# Function: OrderedListItem()

> **OrderedListItem**(`props`): `Element`

OrderedListItem component for rendering individual list items.

## Parameters

### props

[`OrderedListItemProps`](../interfaces/OrderedListItemProps.md)

Component props

## Returns

`Element`

The rendered list item component

This component renders an individual item within an OrderedList. It:

- Consumes number from OrderedListItemContext
- Applies theme-based styling via tinky-theme
- Renders a number followed by the item content
- Uses Box and Text components from tinky for layout

The component layout consists of:

1. A number Text element (e.g., "1.", "2.", "2.1.")
2. A content Box containing the children

Both elements are wrapped in a flex container with appropriate spacing.

## Example

Basic usage:

```tsx
<OrderedList.Item>
  <Text>List item content</Text>
</OrderedList.Item>
```

## See

- [OrderedListItemProps](../interfaces/OrderedListItemProps.md)
- [OrderedList](OrderedList.md)
- [OrderedListItemContext](../variables/OrderedListItemContext.md)
