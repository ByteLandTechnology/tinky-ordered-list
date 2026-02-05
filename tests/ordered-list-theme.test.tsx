/**
 * @fileoverview Test suite for ordered-list-theme module.
 *
 * @module tests/themes/ordered-list-theme
 *
 * @description
 * Comprehensive tests for theme configuration including style functions
 * and type definitions.
 */

import { describe, it, expect } from "bun:test";
import {
  orderedListTheme,
  type OrderedListTheme,
  type OrderedListProps,
} from "../src/themes/ordered-list-theme.js";

describe("ordered-list-theme", () => {
  describe("orderedListTheme export", () => {
    it("should export orderedListTheme as an object", () => {
      expect(orderedListTheme).toBeDefined();
      expect(typeof orderedListTheme).toBe("object");
    });

    it("should have styles property", () => {
      expect(orderedListTheme).toHaveProperty("styles");
      expect(typeof orderedListTheme.styles).toBe("object");
    });
  });

  describe("theme styles", () => {
    describe("list style", () => {
      it("should export list style function", () => {
        expect(typeof orderedListTheme.styles.list).toBe("function");
      });

      it("should return BoxProps with column flexDirection", () => {
        const styles = orderedListTheme.styles.list();
        expect(styles).toHaveProperty("flexDirection", "column");
      });

      it("should return an object", () => {
        const styles = orderedListTheme.styles.list();
        expect(typeof styles).toBe("object");
      });
    });

    describe("listItem style", () => {
      it("should export listItem style function", () => {
        expect(typeof orderedListTheme.styles.listItem).toBe("function");
      });

      it("should return BoxProps with gap", () => {
        const styles = orderedListTheme.styles.listItem();
        expect(styles).toHaveProperty("gap", 1);
      });

      it("should return an object", () => {
        const styles = orderedListTheme.styles.listItem();
        expect(typeof styles).toBe("object");
      });
    });

    describe("marker style", () => {
      it("should export marker style function", () => {
        expect(typeof orderedListTheme.styles.marker).toBe("function");
      });

      it("should return TextProps with dimColor", () => {
        const styles = orderedListTheme.styles.marker();
        expect(styles).toHaveProperty("dimColor", true);
      });

      it("should return an object", () => {
        const styles = orderedListTheme.styles.marker();
        expect(typeof styles).toBe("object");
      });
    });

    describe("content style", () => {
      it("should export content style function", () => {
        expect(typeof orderedListTheme.styles.content).toBe("function");
      });

      it("should return BoxProps with column flexDirection", () => {
        const styles = orderedListTheme.styles.content();
        expect(styles).toHaveProperty("flexDirection", "column");
      });

      it("should return an object", () => {
        const styles = orderedListTheme.styles.content();
        expect(typeof styles).toBe("object");
      });
    });
  });

  describe("OrderedListProps type", () => {
    it("should accept children prop", () => {
      const props: OrderedListProps = {
        children: <div>Test</div>,
      };
      expect(props.children).toBeDefined();
    });

    it("should accept optional children", () => {
      const props: OrderedListProps = {};
      expect(props).toBeDefined();
    });
  });

  describe("OrderedListTheme type", () => {
    it("should be a valid type", () => {
      const theme: OrderedListTheme = orderedListTheme;
      expect(theme).toBeDefined();
    });

    it("should have all required style functions", () => {
      const requiredStyles = ["list", "listItem", "marker", "content"];

      for (const style of requiredStyles) {
        expect(orderedListTheme.styles).toHaveProperty(style);
        expect(
          typeof (
            orderedListTheme.styles as Record<
              string,
              (...args: unknown[]) => unknown
            >
          )[style],
        ).toBe("function");
      }
    });
  });
});
