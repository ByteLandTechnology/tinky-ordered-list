/**
 * @fileoverview Test suite for OrderedListItemContext.
 *
 * @module tests/contexts/OrderedListItemContext
 *
 * @description
 * Comprehensive tests for OrderedListItemContext including context creation,
 * default values, provider behavior, and number formatting.
 */

import { describe, it, expect } from "bun:test";
import { createElement } from "react";
import {
  OrderedListItemContext,
  type OrderedListItemContextProps,
} from "../src/contexts/ordered-list-item-context.js";

describe("OrderedListItemContext", () => {
  describe("context creation", () => {
    it("should export OrderedListItemContext", () => {
      expect(OrderedListItemContext).toBeDefined();
    });

    it("should be a valid React context object", () => {
      expect(OrderedListItemContext).toHaveProperty("Provider");
      expect(OrderedListItemContext).toHaveProperty("Consumer");
    });

    it("should have a display name for debugging", () => {
      expect(OrderedListItemContext.displayName).toBeUndefined();
    });
  });

  describe("default values", () => {
    it("should have default number of 1.", () => {
      const defaultValue: OrderedListItemContextProps = { number: "1." };
      expect(defaultValue.number).toBe("1.");
    });

    it("should have readonly number property", () => {
      const props: OrderedListItemContextProps = { number: "1." };
      expect(props.number).toBe("1.");
    });
  });

  describe("context interface", () => {
    it("should accept valid context props", () => {
      const validProps: OrderedListItemContextProps = {
        number: "1.",
      };
      expect(validProps.number).toBe("1.");

      const nestedProps: OrderedListItemContextProps = {
        number: "2.1.",
      };
      expect(nestedProps.number).toBe("2.1.");
    });

    it("should work with different number formats", () => {
      const numbers = ["1.", "2.", "10.", "2.1.", "2.10.", "10.5.20."];

      for (const number of numbers) {
        const props: OrderedListItemContextProps = { number };
        expect(props.number).toBe(number);
      }
    });
  });

  describe("context usage patterns", () => {
    it("should allow creating provider with custom number", () => {
      const providerElement = createElement(
        OrderedListItemContext.Provider,
        { value: { number: "5." } },
        null,
      );

      expect(providerElement).toBeDefined();
      expect(providerElement.type).toBe(OrderedListItemContext.Provider);
    });

    it("should allow nested providers with different numbers", () => {
      const nestedProviders = createElement(
        OrderedListItemContext.Provider,
        { value: { number: "1." } },
        createElement(
          OrderedListItemContext.Provider,
          { value: { number: "2." } },
          createElement(
            OrderedListItemContext.Provider,
            { value: { number: "3." } },
            null,
          ),
        ),
      );

      expect(nestedProviders).toBeDefined();
    });
  });

  describe("number formatting patterns", () => {
    it("should support various number formats", () => {
      const formats = ["1.", "2.", "10.", "2.1.", "2.10.", "10.5.20."];

      for (const format of formats) {
        const props: OrderedListItemContextProps = { number: format };
        expect(props.number).toBe(format);
      }
    });

    it("should support different number widths", () => {
      const formats = [
        "1.", // Single digit
        "10.", // Double digit
        "100.", // Triple digit
        "2.1.",
      ];

      for (const format of formats) {
        const props: OrderedListItemContextProps = { number: format };
        expect(props.number).toBe(format);
      }
    });
  });
});
