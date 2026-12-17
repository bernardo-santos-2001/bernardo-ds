import { mount } from "@vue/test-utils";
import { expect, test } from "vitest";
import BDSButton from "./BDSButton.vue";

test("renders a button that emits click", async () => {
  const button = mount(BDSButton, { props: { label: "Save" } });
  await button.trigger("click");
  expect(button.element.tagName).toBe("BUTTON");
  expect(button.attributes("type")).toBe("button");
  expect(button.emitted("click")).toEqual([[expect.any(Event)]]);
});

test("a disabled button does not emit click", async () => {
  const button = mount(BDSButton, { props: { label: "Save", disabled: true } });
  button.element.dispatchEvent(new Event("click"));
  expect(button.attributes("disabled")).toBeDefined();
  expect(button.emitted("click")).toBeUndefined();
});

test("renders a link when href is set", () => {
  const link = mount(BDSButton, { props: { label: "Docs", href: "/docs" } });
  expect(link.element.tagName).toBe("A");
  expect(link.attributes("href")).toBe("/docs");
  expect(link.attributes("type")).toBeUndefined();
});

test("a disabled link cannot be opened", async () => {
  const link = mount(BDSButton, {
    props: { label: "Docs", href: "/docs", disabled: true },
  });
  await link.trigger("click");
  expect(link.attributes("href")).toBeUndefined();
  expect(link.attributes("role")).toBe("link");
  expect(link.attributes("aria-disabled")).toBe("true");
  expect(link.emitted("click")).toBeUndefined();
});
