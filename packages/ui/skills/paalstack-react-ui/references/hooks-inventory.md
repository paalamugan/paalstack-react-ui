# Hooks inventory

77 exported hooks across 72 directories in `@paalstack/react-hooks`, re-exported by `@paalstack/react-ui`.
63 carry a doc comment in source and list their parameters; the rest show the signature only, which is still the authority on argument order and defaults.
Generated from `packages/hooks/src` by `pnpm skills:references`; do not hand-edit.

Signatures are copied from the source declaration, so the argument order and the
defaults are the ones that actually apply. Rules of Hooks still apply: call these
during render, never inside an effect or a callback of another hook.

---

### useAsRef

Returns a stable ref object whose `.current` value is always synchronized with the latest value passed in, updated after every render via `useIsomorphicEffect` (safe for SSR environments).

```ts
useAsRef<T>(value: T)
```

- type param: `T`
- {T}: value The value to synchronize into the ref after each render.
- returns: {React.RefObject<T>} A ref whose `.current` always reflects the

### useCallbackRef

```ts
useCallbackRef<T extends(...args: never[])
```


### useClickOutside

Attaches a click outside event listener to a given element or list of elements.

```ts
useClickOutside<T extends HTMLElement>(handler:() => void, events?: string[] | null, nodes?:(HTMLElement | null)[]): React.RefObject<T>
```

- type param: `T`
- {(): => void} handler - The function to be called when a click outside event occurs.
- {string[]: | null} [events] - The list of events to listen for. Defaults to ['mousedown', 'mouseup', 'touchstart', 'touchend'].
- {(HTMLElement: | null)[]} [nodes] - The list of elements to ignore clicks outside of. If not provided, the listener will be attached to the element passed as a ref.
- returns: {React.RefObject<T>} - A ref object that should be passed to the element to attach the listener to.

### useClipboard

```ts
useClipboard({ timeout = 2000 } = {})
```


### useColorScheme

```ts
useColorScheme(initialValue?: 'dark' | 'light', options?: UseMediaQueryOptions)
```


### useConst

Creates a constant value over the lifecycle of a component.

```ts
useConst<T>(init: T | InitFn<T>)
```


### useControllableProp

Given a prop value and state value, the useControllableProp hook is used to determine whether a component is controlled or uncontrolled, and also returns the computed value.

```ts
useControllableProp<T>(prop: T | undefined, state: T)
```


### useControllableState

The `useControllableState` hook returns the state and function that updates the state, just like React.useState does.

```ts
useControllableState<T>(props: UseControllableStateProps<T>)
```


### useCounter

A custom hook that provides a counter with increment, decrement, set and reset functionality.

```ts
useCounter(initialValue = 0, options?: Partial<{ min: number; max: number }>)
```

- initialValue: The initial value of the counter. Default is 0.
- options: An optional object containing min and max values for the counter.
- returns: A tuple containing the current count and an object with increment, decrement, set and reset functions.

### useDebouncedState

A hook debounces value changes.

```ts
useDebouncedState<T,>(defaultValue: T, wait: number, options = { leading: false })
```

- type param: `T`
- defaultValue: The initial value of the state.
- wait: The number of milliseconds to wait before updating the state.
- options: An optional object with a `leading` property that determines whether to update the state immediately when the function is called.
- returns: A tuple containing the current state value and a function to update it.

### useDebouncedValue

A hook debounces value changes.

```ts
useDebouncedValue<T>(defaultValue: T, wait: number, options = { leading: false })
```

- type param: `T`
- defaultValue: The default value of the debounced value.
- wait: The wait time in milliseconds before the value updates.
- options: The options for the debounced value.
- options.leading: If true, the value will update immediately on the first call.
- returns: A tuple containing the debounced value and a cancel function to cancel the debounced update.

### useDisclosure

A hook that provides state and functions for controlling the open/closed state of a disclosure component.

```ts
useDisclosure(options: UseDisclosureOptions = {})
```

- options: An optional object of options to configure the hook.
- options.onClose: A function to be called when the disclosure is closed.
- options.onOpen: A function to be called when the disclosure is opened.
- options.isOpen: A boolean indicating whether the disclosure is open or closed.
- options.id: An optional ID to use for the disclosure component.
- options.defaultIsOpen: A boolean indicating whether the disclosure should be open by default.
- returns: An object containing the current state and functions for controlling the disclosure component.

### useDocumentTitle

```ts
useDocumentTitle(title: string)
```


### useDocumentVisibility

```ts
useDocumentVisibility(): DocumentVisibilityState
```


### useElementSize

Returns a ref object and the width and height of the observed element.

```ts
useElementSize<T extends HTMLElement = HTMLDivElement>()
```

- type param: `T`
- returns: An object containing the ref, width, and height of the observed element.

### useEventListener

Attaches an event listener to a DOM element or window.

```ts
useEventListener<K extends keyof HTMLElementEventMap, T extends HTMLElement | null = HTMLElement>(eventType: K, callback:(ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions, target?: Target): React.RefObject<T>
```

- type param: `K`
- {K}: eventType - The type of event to listen for.
- {(ev:: HTMLElementEventMap[K]) => void} callback - The function to call when the event is triggered.
- {boolean: | AddEventListenerOptions} [options] - An options object that specifies characteristics about the event listener.
- {Target}: [target] - The target element to attach the event listener to. Defaults to window.
- returns: {React.RefObject<T>} - A mutable ref object that can be attached to a React component.

### useEyeDropper

```ts
useEyeDropper()
```


### useFavicon

A hook that sets the favicon of the page to the specified URL.

```ts
useFavicon(url: string)
```

- url: The URL of the favicon.

### useFetcher

This is a TypeScript function that sets up a fetcher to fetch data and provides a refetch function, data, loading, error, and initialized states.

```ts
useFetcher
```

- {TFetcher}: fetcher - `fetcher` is a function that takes in a parameter of type `TParam` and
- {TParam}: [parameter] - `parameter` is an optional object parameter that can be passed to the
- returns: The `useFetcher` hook returns an object with the following properties:

### useFocusOnPointerDown

Polyfill to get `relatedTarget` working correctly consistently across all browsers.

```ts
useFocusOnPointerDown(options: UseFocusOnMouseDownOptions)
```

- options: The options object.
- options.ref: The ref object of the element to focus on.
- options.elements: An array of elements or refs to check if the pointer down event occurred on them.
- options.enabled: Whether the hook is enabled or not.

### useFocusReturn

A hook that returns focus to the last active element when a component is unmounted or closed.

```ts
useFocusReturn({ opened, shouldReturnFocus = true }: UseFocusReturn): VoidFunction
```

- {Object}: options - The options object.
- {boolean}: options.opened - A boolean indicating whether the component is currently open.
- {boolean}: [options.shouldReturnFocus=true] - A boolean indicating whether focus should be returned to the last active element.
- returns: {VoidFunction} - A function that returns focus to the last active element.

### useFocusTrap

Sets up a focus trap for the provided HTML element.

```ts
useFocusTrap(active = true):((instance: HTMLElement | null)
```

- active: Whether the focus trap should be active or not.
- returns: A function that sets the HTML element to be used as the focus trap.

### useFocusWithin

```ts
useFocusWithin<T extends HTMLElement = HTMLElement>({ onBlur, onFocus, }: UseFocusWithinOptions = {})
```


### useForceUpdate

Returns a function that can be used to force an update on a React component.

```ts
useForceUpdate(): VoidFunction
```

- returns: {VoidFunction} The update function.

### useFullscreen

```ts
useFullscreen<T extends HTMLElement = HTMLElement>()
```


### useHash

```ts
useHash({ getInitialValueInEffect = false }: UseHashOptions = {})
```


### useHeadroom

```ts
useHeadroom({ fixedAt = 0, onPin, onFix, onRelease }: UseHeadroomInput = {})
```


### useHotkeys

```ts
useHotkeys(hotkeys: HotkeyItem[], tagsToIgnores: string[] = ['INPUT', 'TEXTAREA', 'SELECT'], triggerOnContentEditable = false)
```


### useHover

```ts
useHover<T extends HTMLElement = HTMLDivElement>()
```


### useId

A hook that generates a unique ID for an element.

```ts
useId(staticId?: string, prefix: string = '')
```

- staticId: A static ID to use instead of generating a random one.
- prefix: A prefix to add to the generated ID.
- returns: A unique ID for an element.

### useIds

React hook to generate ids for use in compound components ```js const [buttonId, menuId] = useIds("52", "button", "menu") // buttonId will be `button-52` // menuId will be `menu-52` ```

```ts
useIds(staticId?: string, ...prefixes: string[])
```

- staticId: A static ID to use instead of generating a random one.
- prefix: A prefix to add to the generated ID.
- staticId: the external id passed from the user
- prefixes: array of prefixes to use
- returns: A unique ID for an element.

### useOptionalPart

Used to generate an id, and after render, check if that id is rendered, so we know if we can use it in places such as `aria-labelledby`.

```ts
useOptionalPart<T>(partId: string)
```

- staticId: A static ID to use instead of generating a random one.
- prefix: A prefix to add to the generated ID.
- staticId: the external id passed from the user
- prefixes: array of prefixes to use
- partId: The unique id for the component part
- returns: A unique ID for an element.

### useReactId

```ts
useReactId(prefix = '')
```


### useIdle

Custom hook that tracks user idle state based on a specified timeout.

```ts
useIdle(timeout: number, options?: Partial<{ events:(keyof DocumentEventMap)[]; initialState: boolean }>)
```

- timeout: The duration of inactivity (in milliseconds) after which the user is considered idle.
- options: Optional configuration options for the hook.
- options.events: An array of DOM events to listen for user activity. Defaults to all DOM events.
- options.initialState: The initial idle state. Defaults to `true`.
- returns: The current idle state of the user.

### useInputState

Custom hook for managing input state.

```ts
useInputState<T>(initialState: T)
```

- type param: `T`
- {Dispatch<SetStateAction<T>>}: setValue - The state setter function.
- initialState: The initial state value.
- returns: {(val: null | undefined | T | React.ChangeEvent<HTMLInputElement> | ((current: T) => T)) => void} - The input change handler function.

### useIntersection

Custom hook that provides intersection information for a given element.

```ts
useIntersection<T extends HTMLElement = HTMLElement>(options?: ConstructorParameters<typeof IntersectionObserver>[1])
```

- type param: `T`
- options: Optional options to configure the IntersectionObserver.
- returns: An object containing the ref, entry, and isIntersecting properties.

### useInterval

A custom hook that sets up an interval to repeatedly call a function.

```ts
useInterval(fn:() => void, interval: number, options: UseIntervalOption = {})
```

- fn: The function to be called at each interval.
- interval: The time, in milliseconds, between each interval.
- options: An optional object containing options for the interval.
- options.immediate: If true, the interval will start immediately upon mounting the component.
- returns: An object containing functions to start, stop, and toggle the interval, as well as a boolean indicating whether the interval is currently active.

### useIsomorphicEffect

useIsomorphicEffect will show warning if used during ssr, e.g.

```ts
useIsomorphicEffect
```


### useLatestRef

Returns a mutable ref object whose current value is always set to the latest value passed to it.

```ts
useLatestRef<T>(value: T): React.MutableRefObject<T>
```

- type param: `T`
- {T}: value The value to be stored in the ref object.
- returns: {React.MutableRefObject<T>} A mutable ref object whose current value is always set to the latest value passed to it.

### useLatestValue

Returns the latest value of the input parameter.

```ts
useLatestValue<T>(value: T): T
```

- type param: `T`
- {T}: value - The input parameter whose latest value is to be returned.
- returns: {T} - The latest value of the input parameter.

### useLazyQueryFetcher

This TypeScript function returns a modified version of the useFetcher hook that skips the initial fetch and omits the refetch function.

```ts
useLazyQueryFetcher<TFetcher extends(arg: Parameters<TFetcher>[0])
```

- {TFetcher}: fetcher - The `fetcher` parameter is a function that takes an argument of a
- returns: The `useLazyQueryFetcher` function returns an object that is the same as the object

### useLazyRef

Returns a stable ref object whose `.current` value is lazily initialized on the **first render only** by calling the provided factory function `fn`.

```ts
useLazyRef<T>(fn:() => T)
```

- type param: `T`
- {(): => T} fn A factory function called once to initialize the ref.
- returns: {React.MutableRefObject<T>} A mutable ref whose `.current` holds

### useListState

A custom hook that provides state management for a list of items.

```ts
useListState<T>(initialValue: T[] = []): UseListState<T>
```

- type param: `T`
- state: The new state of the list.
- items: The items to append.
- items: The items to prepend.
- index: The index at which to insert the items.
- items: The items to insert.
- fn: The function to apply to each item.
- condition: The condition that an item must satisfy.
- fn: The function to apply to the matching items.
- indices: The indices of the items to remove.
- from: The current index of the item.
- to: The new index of the item.
- index: The index of the item to set.
- item: The new value of the item.
- index: The index of the item.
- prop: The property to set.
- value: The new value of the property.
- fn: The condition to filter the list.
- {T[]}: initialValue The initial value of the list.
- returns: {[T[], UseListStateActions<T>]} An array containing the current state of the list and an object with functions to manipulate the list.

### useLocalNavigate

The `useLocalNavigate` function is a custom hook that provides a wrapper around the `useNavigate` hook in React Router to handle navigation with dynamic parameters and query strings.

```ts
useLocalNavigate()
```

- returns: The function `customNavigate` is being returned.

### useLocalStorage

Returns a hook that allows you to store and retrieve data from local storage.

```ts
useLocalStorage<T = string>(props: IStorageProperties<T>)
```

- props: The properties for the storage.
- returns: The storage object.

### useLogger

A custom hook that logs component lifecycle events and props changes.

```ts
useLogger(componentName: string, props: DependencyList = [])
```

- componentName: The name of the component to log.
- props: The props to log.
- returns: void

### useMediaQuery

Returns a boolean indicating whether the current device matches the given media query.

```ts
useMediaQuery(query: string, initialValue?: boolean, { getInitialValueInEffect }: UseMediaQueryOptions = { getInitialValueInEffect: true, })
```

- query: The media query to match against.
- initialValue: The initial value of the media query.
- options: Additional options for the hook.
- options.getInitialValueInEffect: Whether to get the initial value in the effect.
- returns: A boolean indicating whether the current device matches the given media query.

### useMergedRef

Returns a merged ref callback function that can be used to merge multiple refs into a single ref.

```ts
useMergedRef<T>(...refs: ReactRef<T>[]): React.RefCallback<T>
```

- type param: `T`
- {...ReactRef<T>[]}: refs - The refs to be merged.
- {...ReactRef<T>[]}: refs The refs to be merged.
- returns: {(node: T | null) => void} - The merged ref function.

### useMouse

Hook that tracks the mouse position over a given element or the entire document.

```ts
useMouse<T extends HTMLElement = HTMLDivElement>(options: { resetOnExit?: boolean } = { resetOnExit: false })
```

- type param: `T`
- {Object}: options - The options object.
- {boolean}: [options.resetOnExit=false] - Whether to reset the mouse position to (0, 0) when the mouse leaves the tracked element.
- returns: {ref: React.RefObject<T>; x: number; y: number} An object containing a ref to the tracked element and the current mouse position.

### useMove

Hook that enables moving an HTML element using mouse or touch events.

```ts
useMove<T extends HTMLElement = HTMLDivElement>(onChange:(value: UseMovePosition) => void, handlers?: useMoveHandlers, dir: 'ltr' | 'rtl' = 'ltr')
```

- type param: `T`
- {function}: onChange A callback function that is called when the position of the element changes.
- {object}: [handlers] Optional event handlers for scrubbing start and end.
- {'ltr': | 'rtl'} [dir='ltr'] Optional direction of the element. Defaults to 'ltr'.
- returns: {object} An object containing the ref of the HTML element and a boolean indicating if the element is currently being moved.

### useNetwork

```ts
useNetwork()
```


### useOs

Returns the operating system of the user.

```ts
useOs(options: UseOsOptions = { getValueInEffect: true }): OS
```

- options: Optional configuration options.
- returns: The operating system of the user.

### usePageLeave

Attaches a listener to the `mouseleave` event of the `document.documentElement` element.

```ts
usePageLeave(onPageLeave:() => void)
```

- onPageLeave: A function to be called when the `mouseleave` event is triggered.

### usePagination

A hook that provides pagination functionality.

```ts
usePagination({ total, siblings = 1, boundaries = 1, page, initialPage = 1, onChange, }: UsePaginationParams)
```

- total: The total number of items to paginate.
- siblings: The number of siblings to show on either side of the active page.
- boundaries: The number of boundary items to show on either side of the pagination range.
- page: The current active page.
- initialPage: The initial active page.
- onChange: A callback function to be called when the active page changes.
- returns: An object containing pagination range, active, setPage, next, previous, first, and last functions.

### usePrevious

Returns the previous value of the given value.

```ts
usePrevious<T>(value: T): T | undefined
```

- type param: `T`
- {T}: value The current value.
- returns: {T | undefined} The previous value of the given value.

### useQueryFetcher

This TypeScript function returns a modified version of the useFetcher hook that takes in a fetcher function and a parameter object, and returns the result without the fetcher function.

```ts
useQueryFetcher
```

- {TFetcher}: fetcher - `fetcher` is a function that takes in an argument of type `TParam` and
- {TParam}: parameter - The `parameter` parameter is a generic type that extends
- returns: The `useQueryFetcher` function returns an object that is the same as the `result` object

### useQueue

A custom hook that manages a queue of items of type T with a specified limit.

```ts
useQueue<T>({ initialValues = [], limit }: { initialValues?: T[]; limit: number })
```

- type param: `T`
- {Object}: options An object containing the initial values and limit of the queue.
- {T[]}: [options.initialValues=[]] An optional array of initial values for the queue.
- {number}: options.limit The maximum number of items that can be in the queue.
- returns: {Object} An object containing the current state of the queue, as well as methods to add, update, and clean the queue.

### useReducedMotion

A hook that returns a boolean indicating if the user has requested reduced motion based on their system preferences.

```ts
useReducedMotion(initialValue?: boolean, options?: UseMediaQueryOptions)
```

- initialValue: Optional initial value for the hook.
- options: Optional options for the hook.
- returns: A boolean indicating if the user has requested reduced motion.

### useResizeObserver

Returns a tuple containing a ref and a rect object that represents the dimensions of the observed element.

```ts
useResizeObserver<T extends HTMLElement = HTMLDivElement>()
```

- type param: `T`
- returns: {[React.MutableRefObject<T | null>, ObserverRect]} - A tuple containing a ref and a rect object.

### useScrollIntoView

Scrolls a target element into view within a scrollable parent element.

```ts
useScrollIntoView<Target extends HTMLElement, Parent extends HTMLElement | null = null>({ duration = 1250, axis = 'y', onScrollFinish, easing = easeInOutQuad, offset = 0, cancelable = true, isList = false, }: UseScrollIntoViewParams = {})
```

- type param: `Target`
- {Object}: [params] - Optional parameters.
- {number}: [params.duration=1250] - The duration of the scroll animation in milliseconds.
- {'x': | 'y'} [params.axis='y'] - The axis along which to scroll.
- {Function}: [params.onScrollFinish] - A function to call when the scroll animation finishes.
- {Function}: [params.easing] - The easing function to use for the scroll animation.
- {number}: [params.offset=0] - The offset from the target element to scroll to.
- {boolean}: [params.cancelable=true] - Whether the scroll animation can be canceled.
- {boolean}: [params.isList=false] - Whether the parent element is a list.
- returns: {Object} - An object containing refs and functions for scrolling.

### useScrollLock

Toggles the scroll lock on the body element of the page.

```ts
useScrollLock(lock?: boolean, options = { disableBodyPadding: false, })
```

- lock: A boolean value indicating whether to lock or unlock the scroll.
- options: An object containing options to customize the scroll lock behavior.
- options.disableBodyPadding: A boolean value indicating whether to disable the padding on the body element when the scroll is locked.
- returns: A tuple containing the current scroll lock state and a function to update the scroll lock state.

### useSearchParams

Returns a memoized instance of URLSearchParams object that represents the query parameters of the current URL.

```ts
useSearchParams(): URLSearchParams
```

- returns: {URLSearchParams} An instance of URLSearchParams object that represents the query parameters of the current URL.

### useSessionStorage

Returns a custom React hook that provides a session storage object for a given key.

```ts
useSessionStorage<T = string>(props: IStorageProperties<T>)
```

- props: An object containing the key and initial value for the session storage object.
- returns: A session storage object for the given key.

### useSetState

A hook that returns a stateful value and a function to update it.

```ts
useSetState<T extends Record<string, unknown>>(initialState: T)
```

- type param: `T`
- initialState: The initial state object.
- returns: A tuple containing the current state object and a function to update it.

### useShallowEffect

Runs the provided callback function when the dependencies have changed shallowly.

```ts
useShallowEffect(cb:() => void, dependencies: React.DependencyList = []): void
```

- cb: The callback function to run.
- dependencies: The dependencies to compare shallowly.

### useShortcut

A hook that listens for keyboard shortcuts and returns a callback function to be used in onKeyDown event.

```ts
useShortcut(params: UseShortcutParams = {})
```

- params: Optional params to configure the hook behavior.
- params.timeout: The delay in milliseconds after which the keys are cleared. Defaults to 300.
- params.preventDefault: A function that returns a boolean indicating whether to prevent the default behavior of the event.
- returns: A callback function to be used in onKeyDown event.

### useSizes

A hook that observes the size of a list of HTML elements and returns an array of their sizes.

```ts
useSizes<T extends HTMLElement | null>({ getNodes, observeMutation = true, }: { getNodes:() => T[]; observeMutation?: boolean; })
```

- type param: `T`
- {Object}: options - The options object.
- {Function}: options.getNodes - A function that returns an array of HTML elements to observe.
- {boolean}: [options.observeMutation=true] - A boolean indicating whether to observe mutations on the first element in the array.
- returns: {Array<ElementSize | undefined>} An array of the observed sizes.

### useSize

A hook that returns the size of a given HTML element or React ref object.

```ts
useSize<T extends HTMLElement | null>(ref: T | React.RefObject<T>)
```

- type param: `T`
- {Object}: options - The options object.
- {Function}: options.getNodes - A function that returns an array of HTML elements to observe.
- {boolean}: [options.observeMutation=true] - A boolean indicating whether to observe mutations on the first element in the array.
- {T: | React.RefObject<T>} ref - The HTML element or React ref object to observe for size changes.
- returns: {Array<ElementSize | undefined>} An array of the observed sizes.

### useSubscription

Subscribes to one or more observables and executes callbacks on success or error.

```ts
useSubscription(options: UseSubscriptionOptions, deps: DependencyList = [])
```

- result: An object containing the latest values emitted by each Observable in `onInitialize`, as well as an `index` property indicating the order in which the Observables were passed to `onInitialize`.
- error: An object containing the error that was emitted, as well as an `index` property indicating the order in which the Observable that emitted the error was passed to `onInitialize`.
- options: An object containing the following properties:
- deps: An array of dependencies to watch for changes. When any of these dependencies change, the hook will re-subscribe to the observables.

### useTextSelection

A hook that returns the current text selection object, if any.

```ts
useTextSelection(): Selection | null
```

- returns: The current text selection object, or `null` if there is no text selection.

### useTimeout

A custom hook that provides a way to execute a callback function after a specified delay.

```ts
useTimeout<TCallback extends(...args: never[])
```

- type param: `TCallback`
- {TCallback}: callback - The callback function to be executed.
- {number}: delay - The delay (in milliseconds) after which the callback function should be executed.
- {{: autoInvoke: boolean }} [options={ autoInvoke: false }] - An optional object that specifies whether the callback function should be automatically invoked when the component mounts.
- returns: {{ start: (...args: Parameters<TCallback>) => void, clear: () => void }} - An object containing two functions: `start`, which starts the timeout and `clear`, which clears the timeout.

### useToggle

A hook that toggles between two values.

```ts
useToggle<T = boolean>(options: readonly T[] = [false, true] as T[])
```

- type param: `T`
- {readonly: T[]} [options=[false, true] as T[]] An array of toggle values.
- returns: {[T, (value?: React.SetStateAction<T>) => void]} A tuple containing the current toggle value and a function to toggle the value.

### useUpdateEffect

Calls the provided callback function on every update except the first render.

```ts
useUpdateEffect(callback: React.EffectCallback, deps: React.DependencyList)
```

- callback: The function to call on every update except the first render.
- deps: The dependencies to watch for changes. If any of the dependencies change, the callback will be called.

### useValidatedState

A custom hook that returns a stateful value, a last valid value, and a validation state based on the provided validation function.

```ts
useValidatedState<T>(initialValue: T, validation:(value: T) => boolean, initialValidationState?: boolean)
```

- type param: `T`
- {T}: initialValue The initial value of the state.
- {(value:: T) => boolean} validation The validation function that determines if the value is valid.
- {boolean}: [initialValidationState] The initial validation state. If not provided, it will be determined by the validation function using the initial value.
- returns: {[{ value: T, lastValidValue: T | undefined, valid: boolean }, (val: T) => void]} A tuple containing the stateful value, last valid value, and validation state, and a function to update the stateful value.

### useViewportSize

Returns an object containing the current viewport size.

```ts
useViewportSize(): { width: number; height: number }
```

- returns: {{ width: number, height: number }} An object containing the current viewport size.

### useWindowEvent

Attaches an event listener to the window object.

```ts
useWindowEvent<K extends keyof WindowEventMap |(string & {})
```

- type: The event type to listen for.
- listener: The function to be called when the event is triggered.
- options: An optional object that specifies characteristics about the event listener.
- returns: void

### useWindowScroll

Returns the current scroll position of the window and a function to scroll to a specific position.

```ts
useWindowScroll()
```

- returns: A tuple containing the current scroll position and a function to scroll to a specific position.
