import React from "react";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import Joystick from "./Joystick";

const lever = () =>
  screen.getByRole("button", { name: "Joystick : valider la sélection" });
const pointer = { pointerId: 1, button: 0, clientX: 50, clientY: 50 };

beforeAll(() => {
  window.PointerEvent = class extends MouseEvent {
    constructor(type, options = {}) {
      super(type, options);
      Object.defineProperty(this, "pointerId", {
        value: options.pointerId || 1,
      });
    }
  };
  Element.prototype.setPointerCapture = jest.fn();
  Element.prototype.hasPointerCapture = jest.fn(() => true);
  Element.prototype.releasePointerCapture = jest.fn();
});
beforeEach(() => jest.useFakeTimers("modern"));
afterEach(() => {
  cleanup();
  jest.clearAllTimers();
  jest.useRealTimers();
});

it("moves once per direction-button tap and never confirms", () => {
  const onMove = jest.fn();
  const onConfirm = jest.fn();
  render(<Joystick onMove={onMove} onConfirm={onConfirm} />);
  const right = screen.getByRole("button", { name: "Joystick : droite" });
  fireEvent.pointerDown(right, pointer);
  fireEvent.pointerUp(right, pointer);
  fireEvent.click(right, { detail: 1 });
  expect(onMove.mock.calls).toEqual([["right"]]);
  expect(onConfirm).not.toHaveBeenCalled();
});

it("keeps dragging separate from validation, even after returning to center", () => {
  const onMove = jest.fn();
  const onConfirm = jest.fn();
  render(<Joystick onMove={onMove} onConfirm={onConfirm} />);
  fireEvent.pointerDown(lever(), pointer);
  fireEvent.pointerMove(lever(), { ...pointer, clientX: 85 });
  fireEvent.pointerMove(lever(), pointer);
  fireEvent.pointerUp(lever(), pointer);
  fireEvent.click(lever(), { detail: 1 });
  expect(onMove.mock.calls).toEqual([["right"]]);
  expect(onConfirm).not.toHaveBeenCalled();
  fireEvent.click(lever(), { detail: 0 });
  expect(onConfirm).toHaveBeenCalledTimes(1);
});

it.each(["release", "cancel", "blur", "unmount"])(
  "stops held input on %s",
  (reason) => {
    const onMove = jest.fn();
    const { unmount } = render(
      <Joystick onMove={onMove} onConfirm={jest.fn()} />,
    );
    fireEvent.pointerDown(lever(), pointer);
    fireEvent.pointerMove(lever(), { ...pointer, clientY: 85 });
    act(() => jest.advanceTimersByTime(800));
    expect(onMove.mock.calls.length).toBeGreaterThan(1);
    if (reason === "release") fireEvent.pointerUp(lever(), pointer);
    if (reason === "cancel") fireEvent.pointerCancel(lever(), pointer);
    if (reason === "blur") fireEvent(window, new Event("blur"));
    if (reason === "unmount") unmount();
    const count = onMove.mock.calls.length;
    act(() => jest.advanceTimersByTime(1500));
    expect(onMove).toHaveBeenCalledTimes(count);
  },
);

it("consumes arrow keys so the page does not move the selection twice", () => {
  const onMove = jest.fn();
  const parentKey = jest.fn();
  render(
    <div onKeyDown={parentKey}>
      <Joystick onMove={onMove} onConfirm={jest.fn()} />
    </div>,
  );
  fireEvent.keyDown(lever(), { key: "ArrowLeft" });
  fireEvent.keyUp(lever(), { key: "ArrowLeft" });
  expect(onMove.mock.calls).toEqual([["left"]]);
  expect(parentKey).not.toHaveBeenCalled();
});

it("does not move or validate when disabled", () => {
  const onMove = jest.fn();
  const onConfirm = jest.fn();
  render(<Joystick onMove={onMove} onConfirm={onConfirm} disabled />);
  fireEvent.keyDown(lever(), { key: "ArrowRight" });
  fireEvent.click(lever());
  expect(onMove).not.toHaveBeenCalled();
  expect(onConfirm).not.toHaveBeenCalled();
});
