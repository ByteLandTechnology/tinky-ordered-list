/**
 * @fileoverview OrderedListItem component implementation for terminal UI applications.
 *
 * @module components/OrderedListItem
 *
 * @description
 * This module provides the OrderedListItem component for rendering individual
 * list items within an OrderedList. Each item displays a number
 * (e.g., "1.", "2.", "2.1.") followed by the item content.
 * The number is determined by the parent OrderedList based on the current
 * nesting depth and item index.
 *
 * Key features:
 * - Number display via React Context from parent OrderedList
 * - Theme-based styling integration
 * - Flexible content rendering (any ReactNode)
 * - Consistent layout with number and content separation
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
 * With nested content:
 * ```tsx
 * <OrderedList.Item>
 *   <Text>Parent item</Text>
 *   <OrderedList>
 *     <OrderedList.Item>
 *       <Text>Nested child item</Text>
 *     </OrderedList.Item>
 *   </OrderedList>
 * </OrderedList.Item>
 * ```
 */

import { Box, Text } from "tinky";
import { JSX, useContext, type ReactNode } from "react";
import { useComponentTheme } from "tinky-theme";
import { orderedListTheme } from "../themes/ordered-list-theme.js";
import { OrderedListItemContext } from "../contexts/ordered-list-item-context.js";

/**
 * Props for the OrderedListItem component.
 *
 * @interface OrderedListItemProps
 *
 * @property {ReactNode} children - The content to render within the list item.
 *   Can be any valid ReactNode including text, elements, or nested components.
 *   The content is rendered to the right of the number.
 *
 * @example
 * ```tsx
 * <OrderedList.Item>
 *   <Text>Simple text content</Text>
 * </OrderedList.Item>
 *
 * <OrderedList.Item>
 *   <Box>
 *     <Text>Complex</Text>
 *     <Text>Multi-line content</Text>
 *   </Box>
 * </OrderedList.Item>
 * ```
 */
export interface OrderedListItemProps {
  readonly children: ReactNode;
}

/**
 * OrderedListItem component for rendering individual list items.
 *
 * @param {OrderedListItemProps} props - Component props
 * @param {ReactNode} props.children - Content to render within the item
 *
 * @returns {JSX.Element} The rendered list item component
 *
 * This component renders an individual item within an OrderedList. It:
 * - Consumes number from OrderedListItemContext
 * - Applies theme-based styling via tinky-theme
 * - Renders a number followed by the item content
 * - Uses Box and Text components from tinky for layout
 *
 * The component layout consists of:
 * 1. A number Text element (e.g., "1.", "2.", "2.1.")
 * 2. A content Box containing the children
 *
 * Both elements are wrapped in a flex container with appropriate spacing.
 *
 * @example
 * Basic usage:
 * ```tsx
 * <OrderedList.Item>
 *   <Text>List item content</Text>
 * </OrderedList.Item>
 * ```
 *
 * @see {@link OrderedListItemProps}
 * @see {@link OrderedList}
 * @see {@link OrderedListItemContext}
 */
export function OrderedListItem({
  children,
}: OrderedListItemProps): JSX.Element {
  const { number } = useContext(OrderedListItemContext);
  const props = { children };
  const { styles } = useComponentTheme("OrderedList", orderedListTheme, props);

  return (
    <Box {...styles.listItem}>
      <Text {...styles.marker}>{number}</Text>
      <Box {...styles.content}>{children}</Box>
    </Box>
  );
}
