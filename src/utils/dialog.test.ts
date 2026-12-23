import { describe, expect, it } from "vitest";
import { trapDialogFocus } from "./dialog";

function keyboardEvent(key: string, shiftKey = false) {
  return new KeyboardEvent("keydown", {
    key,
    shiftKey,
    cancelable: true,
  });
}

describe("trapDialogFocus", () => {
  it("moves from the final focusable element to the first", () => {
    document.body.innerHTML =
      '<div id="dialog"><button id="first">First</button><button id="last">Last</button></div>';
    const dialog = document.querySelector<HTMLElement>("#dialog")!;
    const last = document.querySelector<HTMLButtonElement>("#last")!;
    last.focus();

    const event = keyboardEvent("Tab");
    trapDialogFocus(event, dialog);

    expect(event.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(document.querySelector("#first"));
  });

  it("moves from the first focusable element to the last on Shift+Tab", () => {
    document.body.innerHTML =
      '<div id="dialog"><button id="first">First</button><button id="last">Last</button></div>';
    const dialog = document.querySelector<HTMLElement>("#dialog")!;
    const first = document.querySelector<HTMLButtonElement>("#first")!;
    first.focus();

    const event = keyboardEvent("Tab", true);
    trapDialogFocus(event, dialog);

    expect(event.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(document.querySelector("#last"));
  });

  it("keeps normal tab behavior inside the dialog", () => {
    document.body.innerHTML =
      '<div id="dialog"><button id="first">First</button><button id="last">Last</button></div>';
    const dialog = document.querySelector<HTMLElement>("#dialog")!;
    const first = document.querySelector<HTMLButtonElement>("#first")!;
    first.focus();

    const event = keyboardEvent("Tab");
    trapDialogFocus(event, dialog);

    expect(event.defaultPrevented).toBe(false);
  });
});
