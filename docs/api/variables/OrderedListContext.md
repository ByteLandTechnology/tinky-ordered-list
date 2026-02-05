[**tinky-ordered-list**](../README.md)

---

[tinky-ordered-list](../globals.md) / OrderedListContext

# Variable: OrderedListContext

> `const` **OrderedListContext**: `React.Context`\<[`OrderedListContextProps`](../interfaces/OrderedListContextProps.md)\>

React Context for tracking list depth in nested ordered lists.

## Examples

Consuming the context:

```tsx
import { useContext } from "react";
import { OrderedListContext } from "./contexts/ordered-list-context.js";

function ListItem({ children }) {
  const { depth } = useContext(OrderedListContext);
  return (
    <Box>
      Depth: {depth} - {children}
    </Box>
  );
}
```

Providing context in the OrderedList component:

```tsx
function OrderedList({ children }) {
  const { depth } = useContext(OrderedListContext);
  const nextDepth = depth + 1;

  return (
    <OrderedListContext.Provider value={{ depth: nextDepth }}>
      {children}
    </OrderedListContext.Provider>
  );
}
```

## See

- [OrderedListContextProps](../interfaces/OrderedListContextProps.md)
- [OrderedListItemContext](OrderedListItemContext.md)
- [React Context](https://react.dev/reference/react/createContext)
