[**tinky-ordered-list**](../README.md)

---

[tinky-ordered-list](../globals.md) / OrderedList

# Function: OrderedList()

> **OrderedList**(`props`): `Element`

OrderedList component for rendering numbered lists in terminal UIs.

## Parameters

### props

[`OrderedListComponentProps`](../interfaces/OrderedListComponentProps.md)

Component props

## Returns

`Element`

The rendered ordered list component

This is the main list container component that manages:

- List depth tracking through React Context
- Theme configuration via tinky-theme
- Number resolution for different nesting levels
- Nested list support with automatic depth increment
- Parent number tracking for proper hierarchical numbering

The component uses two React Contexts:

1. OrderedListContext - Tracks the current nesting depth
2. OrderedListItemContext - Provides the formatted number to items

Number resolution logic:

- Reads the parent number from OrderedListContext
- Counts valid OrderedListItem children
- Calculates max number width for proper padding
- Generates numbers like "1.", "2.", "2.1.", "2.1.1."
- Parent number is prepended for nested lists

## Examples

Basic usage:

```tsx
<OrderedList>
  <OrderedList.Item>
    <Text>First item</Text>
  </OrderedList.Item>
</OrderedList>
```

With nested lists:

```tsx
<OrderedList>
  <OrderedList.Item>
    <Text>1. Parent</Text>
    <OrderedList>
      <OrderedList.Item>
        <Text>1.1. Child</Text>
      </OrderedList.Item>
    </OrderedList>
  </OrderedList.Item>
</OrderedList>
```

## See

- [OrderedListComponentProps](../interfaces/OrderedListComponentProps.md)
- [OrderedListItem](OrderedListItem.md)
- [orderedListTheme](../variables/orderedListTheme.md)
