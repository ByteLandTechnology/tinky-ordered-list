/**
 * @fileoverview Theme configuration and styling for OrderedList components.
 *
 * @module themes/OrderedListTheme
 *
 * @description
 * This module provides the default theme configuration for OrderedList components,
 * including style functions, and theme configuration options.
 *
 * The theme system supports:
 * - Consistent styling across all list elements
 * - Integration with the tinky-theme system
 * - Flexbox-based layouts for proper terminal UI rendering
 *
 * The module exports:
 * 1. `orderedListTheme` - Complete theme with styles and config
 * 2. `OrderedListTheme` - Type definition of the theme
 * 3. `OrderedListProps` - Type definition for component props
 *
 * @example
 * Using the default theme:
 * ```tsx
 * import { OrderedList, orderedListTheme } from "tinky-ordered-list";
 * import { ThemeProvider } from "tinky-theme";
 *
 * <ThemeProvider theme={{ components: { OrderedList: orderedListTheme } }}>
 *   <OrderedList>
 *     <OrderedList.Item>First item</OrderedList.Item>
 *   </OrderedList>
 * </ThemeProvider>
 * ```
 *
 * @see {@link orderedListTheme}
 * @see {@link OrderedListTheme}
 * @see {@link OrderedList}
 */

import { type BoxProps, type TextProps } from "tinky";
import { type ComponentTheme } from "tinky-theme";
import { type ReactNode } from "react";

/**
 * Props interface for the OrderedList component.
 *
 * @interface OrderedListProps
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
export interface OrderedListProps {
  readonly children?: ReactNode;
}

/**
 * Default theme configuration for OrderedList components.
 *
 * This theme provides all necessary style functions for rendering
 * OrderedList components in terminal UIs. It follows the tinky-theme
 * ComponentTheme interface for seamless integration with the theme system.
 *
 * Theme structure:
 * - `styles` - Style functions for each component element
 *
 * Style functions:
 * Each style function returns props for the corresponding component:
 * - `styles.list()` - BoxProps for the container list
 * - `styles.listItem()` - BoxProps for individual list items
 * - `styles.marker()` - TextProps for the marker text
 * - `styles.content()` - BoxProps for the item content
 *
 * @example
 * Using the theme directly:
 * ```tsx
 * import { orderedListTheme } from "tinky-ordered-list";
 *
 * const { styles } = orderedListTheme;
 * const listProps = styles.list();
 * // listProps === { flexDirection: "column" }
 * ```
 *
 * @example
 * Integrating with theme provider:
 * ```tsx
 * import { ThemeProvider } from "tinky-theme";
 * import { orderedListTheme } from "tinky-ordered-list";
 *
 * <ThemeProvider theme={{
 *   components: {
 *     OrderedList: orderedListTheme
 *   }
 * }}>
 *   <OrderedList>
 *     <OrderedList.Item>Item 1</OrderedList.Item>
 *   </OrderedList>
 * </ThemeProvider>
 * ```
 *
 * @see {@link OrderedListTheme}
 * @see {@link OrderedListProps}
 */
export const orderedListTheme = {
  styles: {
    /**
     * Style function for the list container.
     *
     * @returns {BoxProps} Props for rendering the list container
     *
     * The list container uses a column flex layout to stack list items vertically.
     *
     * Applied styles:
     * - `flexDirection: "column"` - Stacks items top-to-bottom
     *
     * @example
     * ```typescript
     * import { orderedListTheme } from "tinky-ordered-list";
     *
     * const listStyles = orderedListTheme.styles.list();
     * // Returns: { flexDirection: "column" }
     *
     * <Box {...listStyles}>
     *   <OrderedList.Item>Item 1</OrderedList.Item>
     * </Box>
     * ```
     */
    list: (): BoxProps => ({
      flexDirection: "column",
    }),

    /**
     * Style function for individual list items.
     *
     * @returns {BoxProps} Props for rendering each list item
     *
     * Each list item is a flex container that includes the marker and content.
     *
     * Applied styles:
     * - `gap: 1` - Adds spacing between marker and content
     *
     * @example
     * ```typescript
     * import { orderedListTheme } from "tinky-ordered-list";
     *
     * const itemStyles = orderedListTheme.styles.listItem();
     * // Returns: { gap: 1 }
     *
     * <Box {...itemStyles}>
     *   <Text>1.</Text>
     *   <Text>Item content</Text>
     * </Box>
     * ```
     */
    listItem: (): BoxProps => ({
      gap: 1,
    }),

    /**
     * Style function for the marker text element.
     *
     * @returns {TextProps} Props for rendering the marker character
     *
     * The marker is the numbered text (e.g., "1.", "2.", "2.1.").
     *
     * Applied styles:
     * - `dimColor: true` - Renders marker in dimmed color for visual hierarchy
     *
     * Dimming the marker creates a visual distinction between the marker
     * and the content, making the list easier to scan.
     *
     * @example
     * ```typescript
     * import { orderedListTheme } from "tinky-ordered-list";
     *
     * const markerStyles = orderedListTheme.styles.marker();
     * // Returns: { dimColor: true }
     *
     * <Text {...markerStyles}>1.</Text>
     * ```
     */
    marker: (): TextProps => ({
      dimColor: true,
    }),

    /**
     * Style function for the item content container.
     *
     * @returns {BoxProps} Props for rendering item content
     *
     * The content container holds the actual item text/elements.
     *
     * Applied styles:
     * - `flexDirection: "column"` - Stacks content elements vertically
     *
     * This allows items to contain multiple elements (text, nested lists, etc.)
     * while maintaining proper layout.
     *
     * @example
     * ```typescript
     * import { orderedListTheme } from "tinky-ordered-list";
     *
     * const contentStyles = orderedListTheme.styles.content();
     * // Returns: { flexDirection: "column" }
     *
     * <Box {...contentStyles}>
     *   <Text>Primary content</Text>
     *   <Text>Secondary content</Text>
     * </Box>
     * ```
     */
    content: (): BoxProps => ({
      flexDirection: "column",
    }),
  },
} satisfies ComponentTheme<OrderedListProps>;

/**
 * Type definition for the OrderedList theme.
 *
 * @type {typeof orderedListTheme}
 *
 * This type represents the complete theme structure for OrderedList components,
 * including all style functions.
 *
 * Type structure:
 * ```typescript
 * type OrderedListTheme = {
 *   styles: {
 *     list: () => BoxProps;
 *     listItem: () => BoxProps;
 *     marker: () => TextProps;
 *     content: () => BoxProps;
 *   };
 * }
 * ```
 *
 * @example
 * Creating a custom theme that extends the base:
 * ```typescript
 * import type { OrderedListTheme } from "tinky-ordered-list";
 * import type { ComponentTheme } from "tinky-theme";
 *
 * const customTheme: OrderedListTheme = {
 *   ...orderedListTheme,
 *   styles: {
 *     ...orderedListTheme.styles,
 *     listItem: () => ({
 *       gap: 2  // Increased spacing
 *     })
 *   }
 * };
 * ```
 *
 * @see {@link orderedListTheme}
 * @see {@link ComponentTheme}
 */
export type OrderedListTheme = typeof orderedListTheme;
