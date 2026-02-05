/**
 * @fileoverview OrderedList component implementation for terminal UI applications.
 *
 * @module components/OrderedList
 *
 * @description
 * This module provides the OrderedList component, a container for rendering
 * ordered (numbered) lists in terminal interfaces. The component manages
 * list depth tracking through React Context to support nested lists with
 * automatic numbering at different levels (1., 2., 2.1., 2.1.1., etc.).
 *
 * Key features:
 * - Automatic depth tracking for nested lists
 * - Auto-numbering based on depth and index
 * - Integration with tinky-theme for consistent styling
 * - React Context-based state management for clean composition
 * - Parent number tracking for proper nested numbering
 *
 * @example
 * Basic usage:
 * ```tsx
 * <OrderedList>
 *   <OrderedList.Item>
 *     <Text>First item</Text>
 *   </OrderedList.Item>
 *   <OrderedList.Item>
 *     <Text>Second item</Text>
 *   </OrderedList.Item>
 * </OrderedList>
 * ```
 *
 * @example
 * Nested lists with automatic numbering:
 * ```tsx
 * <OrderedList>
 *   <OrderedList.Item>
 *     <Text>Parent item</Text>
 *     <OrderedList>
 *       <OrderedList.Item>
 *         <Text>Nested item</Text>
 *       </OrderedList.Item>
 *     </OrderedList>
 *   </OrderedList.Item>
 * </OrderedList>
 * ```
 */

import { Box } from "tinky";
import {
  useMemo,
  type ReactNode,
  useContext,
  isValidElement,
  Children,
  JSX,
} from "react";
import { useComponentTheme } from "tinky-theme";
import { orderedListTheme } from "../themes/ordered-list-theme.js";
import { OrderedListItem } from "./OrderedListItem.js";
import { OrderedListContext } from "../contexts/ordered-list-context.js";
import { OrderedListItemContext } from "../contexts/ordered-list-item-context.js";

/**
 * Props for the OrderedList component.
 *
 * @interface OrderedListComponentProps
 *
 * @property {ReactNode} children - The list items to render within the ordered list.
 *   Can include OrderedList.Item components or other valid React children.
 *   Must be a valid ReactNode (components, elements, strings, numbers, etc.).
 *
 * @example
 * ```tsx
 * <OrderedList>
 *   <OrderedList.Item>Item 1</OrderedList.Item>
 *   <OrderedList.Item>Item 2</OrderedList.Item>
 * </OrderedList>
 * ```
 */
export interface OrderedListComponentProps {
  readonly children?: ReactNode;
}

/**
 * OrderedList component for rendering numbered lists in terminal UIs.
 *
 * @param {OrderedListComponentProps} props - Component props
 * @param {ReactNode} props.children - List items to render
 *
 * @returns {JSX.Element} The rendered ordered list component
 *
 * This is the main list container component that manages:
 * - List depth tracking through React Context
 * - Theme configuration via tinky-theme
 * - Number resolution for different nesting levels
 * - Nested list support with automatic depth increment
 * - Parent number tracking for proper hierarchical numbering
 *
 * The component uses two React Contexts:
 * 1. OrderedListContext - Tracks the current nesting depth
 * 2. OrderedListItemContext - Provides the formatted number to items
 *
 * Number resolution logic:
 * - Reads the parent number from OrderedListContext
 * - Counts valid OrderedListItem children
 * - Calculates max number width for proper padding
 * - Generates numbers like "1.", "2.", "2.1.", "2.1.1."
 * - Parent number is prepended for nested lists
 *
 * @example
 * Basic usage:
 * ```tsx
 * <OrderedList>
 *   <OrderedList.Item>
 *     <Text>First item</Text>
 *   </OrderedList.Item>
 * </OrderedList>
 * ```
 *
 * @example
 * With nested lists:
 * ```tsx
 * <OrderedList>
 *   <OrderedList.Item>
 *     <Text>1. Parent</Text>
 *     <OrderedList>
 *       <OrderedList.Item>
 *         <Text>1.1. Child</Text>
 *       </OrderedList.Item>
 *     </OrderedList>
 *   </OrderedList.Item>
 * </OrderedList>
 * ```
 *
 * @see {@link OrderedListComponentProps}
 * @see {@link OrderedListItem}
 * @see {@link orderedListTheme}
 */
export function OrderedList({
  children,
}: OrderedListComponentProps): JSX.Element {
  const { depth } = useContext(OrderedListContext);
  const props = { children };
  const { styles } = useComponentTheme("OrderedList", orderedListTheme, props);

  const listContext = useMemo(
    () => ({
      depth: depth + 1,
    }),
    [depth],
  );

  // Count the number of valid OrderedListItem children
  let numberOfItems = 0;
  const childrenArray = Children.toArray(children);

  for (const child of childrenArray) {
    if (isValidElement(child) && child.type === OrderedListItem) {
      numberOfItems++;
    }
  }

  // Calculate the max width needed for numbers
  const maxMarkerWidth = String(numberOfItems).length;

  return (
    <OrderedListContext.Provider value={listContext}>
      <Box {...styles.list}>
        {Children.map(children, (child, index) => {
          if (!isValidElement(child) || child.type !== OrderedListItem) {
            return child;
          }

          // Calculate the number for this item
          const itemNumber = index + 1;
          const paddedNumber = `${String(itemNumber).padStart(maxMarkerWidth)}.`;

          return (
            <OrderedListItemContext.Provider value={{ number: paddedNumber }}>
              {child}
            </OrderedListItemContext.Provider>
          );
        })}
      </Box>
    </OrderedListContext.Provider>
  );
}

/**
 * Attached Item component for convenient access via OrderedList.Item.
 *
 * @remarks
 * This pattern allows for a more natural JSX structure:
 * `<OrderedList><OrderedList.Item>...</OrderedList.Item></OrderedList>`
 *
 * @see {@link OrderedListItem}
 */
OrderedList.Item = OrderedListItem;
