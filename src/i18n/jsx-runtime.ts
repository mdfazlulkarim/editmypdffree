/**
 * React's JSX runtime with one addition: fixed wording on HTML elements is translated (see index.ts).
 * Elements marked translate="no" show the words of a document and are left alone (use no fragments for those).
 */
import * as React from "react/jsx-runtime";
import { lookUp } from "./index";

type Props = Record<string, unknown>;
const ATTRIBUTES = ["aria-label", "title", "placeholder", "alt", "aria-description"];
const isText = (v: unknown): v is string | number => typeof v === "string" || typeof v === "number";

function words(children: unknown): unknown {
  if (typeof children === "string") return lookUp(children) ?? children;
  if (!Array.isArray(children)) return children;
  // "Page ", 3, " of ", 5 is one sentence
  if (children.every((c) => isText(c) || c === null || c === false || c === undefined)) {
    const whole = lookUp(children.filter(isText).join(""));
    if (whole !== null) return whole;
  }
  return children.map((c) => (typeof c === "string" ? (lookUp(c) ?? c) : c));
}

function localise(type: unknown, props: Props): Props {
  if (type === React.Fragment) {
    const children = words(props.children);
    return children === props.children ? props : { ...props, children };
  }
  if (typeof type !== "string" || props.translate === "no") return props;
  let next = props;
  const set = (key: string, value: unknown) => {
    if (value === next[key]) return;
    if (next === props) next = { ...props };
    next[key] = value;
  };
  for (const key of ATTRIBUTES) {
    const value = props[key];
    if (typeof value === "string") set(key, lookUp(value) ?? value);
  }
  if (typeof props.children === "string") set("children", words(props.children));
  return next;
}

export const Fragment = React.Fragment;
export const jsx = (type: never, props: Props, key?: string) => React.jsx(type, localise(type, props), key);
export const jsxs = (type: never, props: Props, key?: string) => {
  const next = localise(type, props);
  if (typeof type !== "string" || props.translate === "no") return React.jsxs(type, next, key);
  const children = words(props.children);
  return Array.isArray(children)
    ? React.jsxs(type, { ...next, children }, key)
    : React.jsx(type, { ...next, children }, key);
};
