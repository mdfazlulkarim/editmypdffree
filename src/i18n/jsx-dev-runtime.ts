/** The same for the development server. */
import { Fragment, jsx, jsxs } from "./jsx-runtime";

export { Fragment };
export const jsxDEV = (type: never, props: Record<string, unknown>, key?: string, isStatic?: boolean) =>
  (isStatic ? jsxs : jsx)(type, props, key);
