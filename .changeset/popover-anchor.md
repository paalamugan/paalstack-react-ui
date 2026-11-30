---
'@paalstack/react-components': minor
'@paalstack/react-ui': minor
---

Add `PopoverAnchor`, the last name in the shadcn popover API this library was missing.

Base UI positions a popover against its trigger, and expresses any other reference
point as an `anchor` prop on the positioner. There is no anchor part to export the way
Radix has one, so the new component registers itself with the popover root through
context and the content hands that element to the positioner.

    <PopoverRoot>
      <PopoverTrigger>Open</PopoverTrigger>
      <PopoverAnchor>
        <Input />
      </PopoverAnchor>
      <PopoverContent>Anchored to the field, not the button</PopoverContent>
    </PopoverRoot>

Without an anchor the behaviour is unchanged: the positioner receives `undefined` and
falls back to the trigger. That keeps every existing call site identical.
