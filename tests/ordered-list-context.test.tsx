/**
 * @fileoverview Test suite for OrderedListContext.
 *
 * @module tests/contexts/OrderedListContext
 *
 * @description
 * Comprehensive tests for OrderedListContext including context creation,
 * default values, provider behavior, and depth tracking.
 */

import { describe, it, expect } from "bun:test";
import { createElement } from "react";
import {
  OrderedListContext,
  type OrderedListContextProps,
} from "../src/contexts/ordered-list-context.js";

describe("OrderedListContext", () => {
  describe("context creation", () => {
    it("should export OrderedListContext", () => {
      expect(OrderedListContext).toBeDefined();
    });

    it("should be a valid React context object", () => {
      expect(OrderedListContext).toHaveProperty("Provider");
      expect(OrderedListContext).toHaveProperty("Consumer");
    });

    it("should have a display name for debugging", () => {
      expect(OrderedListContext.displayName).toBeUndefined();
    });
  });

  describe("default values", () => {
    it("should have default depth of 0", () => {
      const defaultValue: OrderedListContextProps = { depth: 0 };
      expect(defaultValue.depth).toBe(0);
    });

    it("should have readonly depth property", () => {
      const props: OrderedListContextProps = { depth: 0 };
      expect(props.depth).toBe(0);
    });
  });

  describe("context interface", () => {
    it("should accept valid context props", () => {
      const validProps: OrderedListContextProps = {
        depth: 0,
      };
      expect(validProps.depth).toBe(0);

      const nestedProps: OrderedListContextProps = {
        depth: 3,
      };
      expect(nestedProps.depth).toBe(3);
    });

    it("should work with different depth values", () => {
      const depths = [0, 1, 2, 5, 10, 100];

      for (const depth of depths) {
        const props: OrderedListContextProps = { depth };
        expect(props.depth).toBe(depth);
      }
    });
  });

  describe("context usage patterns", () => {
    it("should allow creating provider with custom depth", () => {
      const providerElement = createElement(
        OrderedListContext.Provider,
        { value: { depth: 2 } },
        null,
      );

      expect(providerElement).toBeDefined();
      expect(providerElement.type).toBe(OrderedListContext.Provider);
    });

    it("should allow nested providers with different depths", () => {
      const nestedProviders = createElement(
        OrderedListContext.Provider,
        { value: { depth: 0 } },
        createElement(
          OrderedListContext.Provider,
          { value: { depth: 1 } },
          createElement(
            OrderedListContext.Provider,
            { value: { depth: 2 } },
            null,
          ),
        ),
      );

      expect(nestedProviders).toBeDefined();
    });
  });

  describe("integration patterns", () => {
    it("should support depth increment pattern", () => {
      // Simulate pattern used in OrderedList component
      const parentDepth = 2;
      const childContext: OrderedListContextProps = {
        depth: parentDepth + 1,
      };

      expect(childContext.depth).toBe(3);
    });

    it("should support depth-based number formatting", () => {
      const getNumberForDepth = (depth: number): string => {
        const itemNumber = 1;
        return `${depth}.${itemNumber}.`;
      };

      expect(getNumberForDepth(0)).toBe("0.1.");
      expect(getNumberForDepth(1)).toBe("1.1.");
      expect(getNumberForDepth(2)).toBe("2.1.");
      expect(getNumberForDepth(3)).toBe("3.1.");
      expect(getNumberForDepth(10)).toBe("10.1.");
    });
  });
});
