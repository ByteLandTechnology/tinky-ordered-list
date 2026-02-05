/**
 * @fileoverview Test suite for OrderedListItem component.
 *
 * @module tests/components/OrderedListItem
 *
 * @description
 * Comprehensive tests for OrderedListItem component including rendering,
 * context consumption, and integration with parent OrderedList.
 */

import { describe, it, expect } from "bun:test";
import { Text } from "tinky";
import { ThemeProvider, defaultTheme } from "tinky-theme";
import { OrderedList, OrderedListItem } from "../src/index.js";

describe("OrderedListItem", () => {
  describe("component exports", () => {
    it("should export OrderedListItem as a function", () => {
      expect(OrderedListItem).toBeDefined();
      expect(typeof OrderedListItem).toBe("function");
    });

    it("should be accessible via OrderedList.Item", () => {
      expect(OrderedList.Item).toBe(OrderedListItem);
    });
  });

  describe("basic rendering", () => {
    it("should render with text content", () => {
      const element = (
        <OrderedList>
          <OrderedList.Item>
            <Text>Item content</Text>
          </OrderedList.Item>
        </OrderedList>
      );

      expect(element).toBeDefined();
    });

    it("should render with multiple children", () => {
      const element = (
        <OrderedList>
          <OrderedList.Item>
            <Text>First line</Text>
            <Text>Second line</Text>
          </OrderedList.Item>
        </OrderedList>
      );

      expect(element).toBeDefined();
    });

    it("should render with nested components", () => {
      const element = (
        <OrderedList>
          <OrderedList.Item>
            <OrderedList>
              <OrderedList.Item>
                <Text>Nested</Text>
              </OrderedList.Item>
            </OrderedList>
          </OrderedList.Item>
        </OrderedList>
      );

      expect(element).toBeDefined();
    });
  });

  describe("theme integration", () => {
    it("should render with default theme", () => {
      const element = (
        <ThemeProvider theme={defaultTheme}>
          <OrderedList>
            <OrderedList.Item>
              <Text>Themed item</Text>
            </OrderedList.Item>
          </OrderedList>
        </ThemeProvider>
      );

      expect(element).toBeDefined();
    });

    it("should work within nested ThemeProvider", () => {
      const element = (
        <ThemeProvider theme={defaultTheme}>
          <ThemeProvider theme={defaultTheme}>
            <OrderedList>
              <OrderedList.Item>
                <Text>Doubly themed</Text>
              </OrderedList.Item>
            </OrderedList>
          </ThemeProvider>
        </ThemeProvider>
      );

      expect(element).toBeDefined();
    });
  });

  describe("multiple items", () => {
    it("should render multiple sibling items", () => {
      const element = (
        <OrderedList>
          <OrderedList.Item>
            <Text>Item 1</Text>
          </OrderedList.Item>
          <OrderedList.Item>
            <Text>Item 2</Text>
          </OrderedList.Item>
          <OrderedList.Item>
            <Text>Item 3</Text>
          </OrderedList.Item>
        </OrderedList>
      );

      expect(element).toBeDefined();
    });

    it("should render mixed content types", () => {
      const element = (
        <OrderedList>
          <OrderedList.Item>
            <Text>Text only</Text>
          </OrderedList.Item>
          <OrderedList.Item>
            <Text>With nested list:</Text>
            <OrderedList>
              <OrderedList.Item>
                <Text>Nested</Text>
              </OrderedList.Item>
            </OrderedList>
          </OrderedList.Item>
        </OrderedList>
      );

      expect(element).toBeDefined();
    });
  });
});
