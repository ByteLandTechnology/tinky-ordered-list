/**
 * @fileoverview React Context for tracking list depth in nested ordered lists.
 *
 * @module contexts/OrderedListContext
 *
 * @description
 * This module provides the OrderedListContext and its associated props interface
 * for tracking the nesting depth of ordered lists within a hierarchy.
 *
 * The depth tracking enables:
 * - Automatic numbering at different nesting levels (1., 2., 2.1., 2.1.1., etc.)
 * - Proper indentation or visual hierarchy in terminal UIs
 * - Context-aware theming based on nesting depth
 * - Prevention of infinite nesting loops
 *
 * The context value is incremented by each nested OrderedList and decremented
 * when exiting, providing the current depth to all children within the hierarchy.
 *
 * This context is used in conjunction with OrderedListItemContext:
 * - OrderedListContext: Tracks the depth (numeric level)
 * - OrderedListItemContext: Provides the formatted number to display
 *
 * @example
 * Context usage in a custom component:
 * ```tsx
 * import { useContext } from "react";
 * import { OrderedListContext } from "./contexts/ordered-list-context.js";
 *
 * function DepthDisplay() {
 *   const { depth } = useContext(OrderedListContext);
 *   return <Text>Current depth: {depth}</Text>;
 * }
 * ```
 *
 * @example
 * Nested list depth progression:
 * ```tsx
 * // Depth 0 (root list)
 * <OrderedList>
 *   <OrderedList.Item>Item 1</OrderedList.Item>
 *   <OrderedList.Item>
 *     Item 2
 *     <OrderedList>  // Depth 1 (nested)
 *       <OrderedList.Item>Nested item 1</OrderedList.Item>
 *     </OrderedList>
 *   </OrderedList.Item>
 * </OrderedList>
 * ```
 *
 * @see {@link OrderedListContextProps}
 * @see {@link OrderedList}
 * @see {@link OrderedListItemContext}
 */

import { createContext } from "react";

/**
 * Props interface for the OrderedListContext.
 *
 * @interface OrderedListContextProps
 *
 * @property {number} depth - The nesting depth of the current ordered list in the hierarchy.
 *   - Root lists have depth `0`
 *   - Each nested list increments depth by 1
 *   - Depth is used to determine the appropriate numbering format
 *
 * Depth progression example:
 * ```
 * Root list (depth 0)
 *   ├─ 1. Item 1
 *   ├─ 2. Item 2
 *   │  └─ 2.1. Nested list (depth 1)
 *   │     ├─ 2.1.1. Nested item 1
 *   │     └─ 2.1.2. Nested item 2
 *   └─ 3. Item 3
 * ```
 *
 * The depth is automatically managed by the OrderedList component:
 * - When an OrderedList renders, it reads the current depth from context
 * - Increments the depth for its own Provider
 * - Children within this list see the incremented depth
 * - Nested OrderedList components further increment the depth
 *
 * @example
 * ```typescript
 * // Root level
 * const rootContext: OrderedListContextProps = { depth: 0 };
 *
 * // First nesting level
 * const nestedContext: OrderedListContextProps = { depth: 1 };
 *
 * // Second nesting level
 * const deeplyNestedContext: OrderedListContextProps = { depth: 2 };
 * ```
 *
 * @see {@link OrderedListContext}
 * @see {@link OrderedListItemContext}
 */
export interface OrderedListContextProps {
  depth: number;
}

/**
 * React Context for tracking list depth in nested ordered lists.
 *
 * @type {React.Context<OrderedListContextProps>}
 *
 * The OrderedListContext provides the current nesting depth to all child
 * OrderedList and OrderedListItem components within the hierarchy.
 *
 * How depth tracking works:
 * 1. Root OrderedList creates a Provider with depth `0`
 * 2. When another OrderedList is nested, it increments the depth
 * 3. Each OrderedListItem reads the depth to determine its number
 * 4. The depth is automatically managed - no manual intervention needed
 *
 * Default value:
 * - depth: `0` (root level)
 *
 * Usage pattern:
 * - OrderedList component wraps children with Provider
 * - Provider value includes incremented depth from parent context
 * - Child components consume the context via useContext or custom hooks
 * - Depth is used to format numbers (e.g., 1., 2., 2.1., 2.1.1.)
 *
 * @example
 * Consuming the context:
 * ```tsx
 * import { useContext } from "react";
 * import { OrderedListContext } from "./contexts/ordered-list-context.js";
 *
 * function ListItem({ children }) {
 *   const { depth } = useContext(OrderedListContext);
 *   return <Box>Depth: {depth} - {children}</Box>;
 * }
 * ```
 *
 * @example
 * Providing context in the OrderedList component:
 * ```tsx
 * function OrderedList({ children }) {
 *   const { depth } = useContext(OrderedListContext);
 *   const nextDepth = depth + 1;
 *
 *   return (
 *     <OrderedListContext.Provider value={{ depth: nextDepth }}>
 *       {children}
 *     </OrderedListContext.Provider>
 *   );
 * }
 * ```
 *
 * @see {@link OrderedListContextProps}
 * @see {@link OrderedListItemContext}
 * @see {@link https://react.dev/reference/react/createContext React Context}
 */
export const OrderedListContext: React.Context<OrderedListContextProps> =
  createContext<OrderedListContextProps>({
    depth: 0,
  });
