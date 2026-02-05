[**tinky-ordered-list**](../README.md)

---

[tinky-ordered-list](../globals.md) / OrderedListItemProps

# Interface: OrderedListItemProps

Props for the OrderedListItem component.

OrderedListItemProps

## Example

```tsx
<OrderedList.Item>
  <Text>Simple text content</Text>
</OrderedList.Item>

<OrderedList.Item>
  <Box>
    <Text>Complex</Text>
    <Text>Multi-line content</Text>
  </Box>
</OrderedList.Item>
```

## Properties

### children

> `readonly` **children**: `ReactNode`

The content to render within the list item.
Can be any valid ReactNode including text, elements, or nested components.
The content is rendered to the right of the number.
