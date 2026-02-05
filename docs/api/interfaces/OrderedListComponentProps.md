[**tinky-ordered-list**](../README.md)

---

[tinky-ordered-list](../globals.md) / OrderedListComponentProps

# Interface: OrderedListComponentProps

Props for the OrderedList component.

OrderedListComponentProps

## Example

```tsx
<OrderedList>
  <OrderedList.Item>Item 1</OrderedList.Item>
  <OrderedList.Item>Item 2</OrderedList.Item>
</OrderedList>
```

## Properties

### children?

> `readonly` `optional` **children**: `ReactNode`

The list items to render within the ordered list.
Can include OrderedList.Item components or other valid React children.
Must be a valid ReactNode (components, elements, strings, numbers, etc.).
