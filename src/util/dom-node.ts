// Resolve lazily so a detached node only needs its own constructor.
const localConstructors = {
  Node: () => Node,
  Element: () => Element,
  HTMLElement: () => HTMLElement,
  HTMLInputElement: () => HTMLInputElement,
  HTMLTextAreaElement: () => HTMLTextAreaElement,
};

// Check the prototype from the owning window, including on older Obsidian
// versions where DOM constructors are not shared between windows.
export function matchesDomType<T extends Node>(
  value: unknown,
  ctor: { prototype: T },
): value is T {
  return typeof value === "object" && value !== null &&
    Object.prototype.isPrototypeOf.call(ctor.prototype, value);
}

// Pop-out windows have their own DOM constructors on older Obsidian versions.
export function isDomNode<K extends keyof typeof localConstructors>(
  value: Node | null | undefined,
  kind: K,
): value is InstanceType<ReturnType<(typeof localConstructors)[K]>> {
  if (!value) return false;
  const ctor = value.ownerDocument?.defaultView?.[kind] ?? localConstructors[kind]();
  return matchesDomType(value, ctor);
}
