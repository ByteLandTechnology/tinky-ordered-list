[**tinky-ordered-list**](../README.md)

---

[tinky-ordered-list](../globals.md) / OrderedListContextProps

# Interface: OrderedListContextProps

Props interface for the OrderedListContext.

OrderedListContextProps

## Example

```typescript
// Root level
const rootContext: OrderedListContextProps = { depth: 0 };

// First nesting level
const nestedContext: OrderedListContextProps = { depth: 1 };

// Second nesting level
const deeplyNestedContext: OrderedListContextProps = { depth: 2 };
```

## See

- [OrderedListContext](../variables/OrderedListContext.md)
- [OrderedListItemContext](../variables/OrderedListItemContext.md)

## Properties

### depth

> **depth**: `number`

The nesting depth of the current ordered list in the hierarchy.

- Root lists have depth `0`
- Each nested list increments depth by 1
- Depth is used to determine the appropriate numbering format

Depth progression example:

```
Root list (depth 0)
  ├─ 1. Item 1
  ├─ 2. Item 2
  │  └─ 2.1. Nested list (depth 1)
  │     ├─ 2.1.1. Nested item 1
  │     └─ 2.1.2. Nested item 2
  └─ 3. Item 3
```

The depth is automatically managed by the OrderedList component:

- When an OrderedList renders, it reads the current depth from context
- Increments the depth for its own Provider
- Children within this list see the incremented depth
- Nested OrderedList components further increment the depth
