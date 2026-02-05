/**
 * @fileoverview React Context for providing number configuration to list items.
 *
 * @module contexts/OrderedListItemContext
 *
 * @description
 * This module provides the OrderedListItemContext and its associated props interface
 * for communicating number configuration (the formatted number) from parent
 * OrderedList components to their child OrderedListItem components.
 *
 * The context enables:
 * - Dynamic number formatting based on nesting depth (1., 2., 2.1., 2.1.1., etc.)
 * - Consistent number display across all items in a list
 * - Proper indentation with nested list number prefixes
 * - Context-aware numbering for multi-level hierarchies
 *
 * Unlike OrderedListContext which tracks depth, this context provides the
 * actual formatted number string to display. The number is determined by the parent
 * OrderedList based on the current depth and item index.
 *
 * @example
 * Basic context usage:
 * ```tsx
 * import { OrderedListItemContext } from "./contexts/ordered-list-item-context.js";
 *
 * function CustomItem() {
 *   const { number } = useContext(OrderedListItemContext);
 *   return <Text>Number: {number}</Text>;
 * }
 * ```
 *
 * @see {@link OrderedListItemContextProps}
 * @see {@link OrderedListItem}
 * @see {@link OrderedList}
 */

import { createContext } from "react";

/**
 * Props interface for the OrderedListItemContext.
 *
 * @interface OrderedListItemContextProps
 *
 * @property {string} number - The formatted number to display before the list item content.
 *   This is typically a numbered string like:
 *   - "1." - First item at root level
 *   - "2." - Second item at root level
 *   - "2.1." - First nested item under item 2
 *   - "2.1.1." - First deeply nested item
 *
 *   The number is determined by the parent OrderedList component based on:
 *   - The current nesting depth
 *   - The item's index within the current list
 *   - The parent list's number prefix (for nested lists)
 *
 * @example
 * ```typescript
 * // Root level items
 * const firstItem: OrderedListItemContextProps = { number: "1." };
 * const secondItem: OrderedListItemContextProps = { number: "2." };
 *
 * // Nested level items
 * const nestedItem1: OrderedListItemContextProps = { number: "2.1." };
 * const nestedItem2: OrderedListItemContextProps = { number: "2.2." };
 *
 * // Deeply nested items
 * const deeplyNested: OrderedListItemContextProps = { number: "2.1.1." };
 * ```
 *
 * @see {@link OrderedListItemContext}
 * @see {@link OrderedListContext}
 */
export interface OrderedListItemContextProps {
  readonly number: string;
}

/**
 * React Context for providing number configuration to list items.
 *
 * @type {React.Context<OrderedListItemContextProps>}
 *
 * The OrderedListItemContext provides the formatted number (e.g., "1.", "2.1.") to all
 * child OrderedListItem components within an OrderedList hierarchy. This enables:
 *
 * 1. **Consistent numbering**: All items in a list receive properly formatted numbers
 * 2. **Dynamic number selection**: Numbers change based on nesting depth and index
 * 3. **Theme integration**: Number display respects the active theme configuration
 * 4. **Multi-level hierarchies**: Proper dot notation for nested lists
 *
 * Default value:
 * - number: "1." (fallback for root level)
 *
 * Usage pattern:
 * - Parent OrderedList determines the appropriate number for each item
 * - Number is computed based on depth, parent number prefix, and index
 * - Context Provider wraps each item with its number value
 * - Child OrderedListItem components consume the context
 *
 * @example
 * Consuming the context:
 * ```tsx
 * import { useContext } from "react";
 * import { OrderedListItemContext } from "./contexts/ordered-list-item-context.js";
 *
 * function NumberDisplay() {
 *   const { number } = useContext(OrderedListItemContext);
 *   return <Text>Current number: {number}</Text>;
 * }
 * ```
 *
 * @example
 * Providing context in a custom component:
 * ```tsx
 * function CustomNumberList({ number, children }) {
 *   return (
 *     <OrderedListItemContext.Provider value={{ number }}>
 *       {children}
 *     </OrderedListItemContext.Provider>
 *   );
 * }
 * ```
 *
 * @see {@link OrderedListItemContextProps}
 * @see {@link OrderedListContext}
 * @see {@link https://react.dev/reference/react/createContext React Context}
 */
export const OrderedListItemContext: React.Context<OrderedListItemContextProps> =
  createContext<OrderedListItemContextProps>({
    number: "1.",
  });
