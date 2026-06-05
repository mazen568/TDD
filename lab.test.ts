import { describe, it, expect } from "@jest/globals";
import { Add } from "./lab";
describe("v1", () => {
    it("returns 0 for an empty string", () => {
        expect(Add("")).toBe(0);
    });
    it("return the number for a single number ", () => {
        expect(Add("5")).toBe(5);
    })

    it("returns the sum of two numbers", () => {
        expect(Add("1,2")).toBe(3);
    })
})


describe("v2", () => {
    it("returns the sum of an unknown amount of numbers", () => {
        expect(Add("1,2,3")).toBe(6);
        expect(Add("1,2,3,4,5,6,7,8,9,10")).toBe(55);
    });
});



describe("v3", () => {
    it("handles new lines", () => {
        expect(Add("1\n2,3")).toBe(6);
    });
});


describe("v4", () => {
    it("throws an exception for a single negative number", () => {
      expect(() => Add("-1"))
        .toThrow("negatives not allowed: -1");
  
      expect(() => Add("1,-2,3"))
        .toThrow("negatives not allowed: -2");
    });
  
    it("throws an exception showing all negatives", () => {
      expect(() => Add("1,-2,3,-4"))
        .toThrow("negatives not allowed: -2, -4");
  
      expect(() => Add("-10\n-20,30"))
        .toThrow("negatives not allowed: -10, -20");
    });
  });