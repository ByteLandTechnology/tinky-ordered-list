[**tinky-ordered-list**](../README.md)

---

[tinky-ordered-list](../globals.md) / OrderedListItemContext

# Variable: OrderedListItemContext

> `const` **OrderedListItemContext**: `React.Context`\<[`OrderedListItemContextProps`](../interfaces/OrderedListItemContextProps.md)\>

React Context for providing number configuration to list items.

## Examples

Consuming the context:

```tsx
import { useContext } from "react";
import { OrderedListItemContext } from "./contexts/ordered-list-item-context.js";

function NumberDisplay() {
  const { number } = useContext(OrderedListItemContext);
  return <Text>Current number: {number}</Text>;
}
```

Providing context in a custom component:

```tsx
function CustomNumberList({ number, children }) {
  return (
    <OrderedListItemContext.Provider value={{ number }}>
      {children}
    </OrderedListItemContext.Provider>
  );
}
```

## See

- [OrderedListItemContextProps](../interfaces/OrderedListItemContextProps.md)
- [OrderedListContext](OrderedListContext.md)
- [React Context](https://react.dev/reference/react/createContext)
