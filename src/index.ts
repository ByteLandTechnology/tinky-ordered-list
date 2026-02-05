/**
 * @packageDocumentation
 *
 * @module tinky-ordered-list
 *
 * @description
 * A React-like library for building CLI applications with ordered list support.
 * This package provides themed, nestable ordered list components for terminal UIs,
 * built on top of the tinky framework and tinky-theme styling system.
 *
 * @example
 * ```tsx
 * import { OrderedList } from "tinky-ordered-list";
 * import { Text } from "tinky";
 *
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
 * @remarks
 * The package uses React Context API to manage list depth tracking and number
 * propagation for nested lists. It supports automatic numbering at different
 * nesting levels (1., 2., 2.1., 2.1.1., etc.).
 *
 * @license MIT
 */

/**
 * OrderedList component for rendering numbered lists in terminal UIs.
 *
 * @remarks
 * This is the main component export. It includes a nested Item component
 * accessible via {@link OrderedList.Item}.
 */
export {
  OrderedList,
  type OrderedListComponentProps,
} from "./components/OrderedList.js";

/**
 * OrderedListItem component for individual list items.
 *
 * @remarks
 * Usually accessed via {@link OrderedList.Item} rather than imported directly.
 */
export {
  OrderedListItem,
  type OrderedListItemProps,
} from "./components/OrderedListItem.js";

/**
 * React Context and props interface for managing list depth state.
 *
 * @remarks
 * The context tracks the nesting depth of ordered lists to enable
 * automatic numbering at different nesting levels.
 */
export {
  /** React Context for tracking list depth in nested lists. */
  OrderedListContext,
  /** Props interface for OrderedListContext. */
  type OrderedListContextProps,
} from "./contexts/ordered-list-context.js";

/**
 * React Context and props interface for list item number configuration.
 *
 * @remarks
 * The context provides the formatted number (e.g., "1.", "2.1.") to
 * individual list items based on the current nesting depth and item index.
 */
export {
  /** React Context for providing number configuration to list items. */
  OrderedListItemContext,
  /** Props interface for OrderedListItemContext. */
  type OrderedListItemContextProps,
} from "./contexts/ordered-list-item-context.js";

/**
 * Theme configuration exports for customizing list appearance.
 *
 * @remarks
 * The theme system allows customization of list styles and behavior.
 * Supports consistent styling through the tinky-theme system.
 */
export {
  /** Default theme configuration for OrderedList components. */
  orderedListTheme,
  /** Type definition for the OrderedList theme. */
  type OrderedListTheme,
  /** Type definition for component props. */
  type OrderedListProps,
} from "./themes/ordered-list-theme.js";
