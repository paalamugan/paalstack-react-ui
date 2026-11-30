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


### useCallbackRef

```ts
useCallbackRef<T extends (...args: never[]) => unknown>(callback: T | undefined, deps: DependencyList = [])
```


### useClickOutside

Attaches a click outside event listener to a given element or list of elements.

```ts
useClickOutside<T extends HTMLElement>(handler: () => void, events?: string[] | null, nodes?: (HTMLElement | null)[]): React.RefObject<T>
```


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
useConst<T>(init: T | InitFn<T>): T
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


### useDebouncedState

A hook debounces value changes.

```ts
useDebouncedState<T,>(defaultValue: T, wait: number, options = { leading: false })
```


### useDebouncedValue

A hook debounces value changes.

```ts
useDebouncedValue<T>(defaultValue: T, wait: number, options = { leading: false })
```


### useDisclosure

A hook that provides state and functions for controlling the open/closed state of a disclosure component.

```ts
useDisclosure(options: UseDisclosureOptions = {})
```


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


### useEventListener

Attaches an event listener to a DOM element or window.

```ts
useEventListener<K extends keyof HTMLElementEventMap, T extends HTMLElement | null = HTMLElement>(eventType: K, callback: (ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions, target?: Target): React.RefObject<T>
```


### useEyeDropper

```ts
useEyeDropper()
```


### useFavicon

A hook that sets the favicon of the page to the specified URL.

```ts
useFavicon(url: string)
```


### useFetcher

This is a TypeScript function that sets up a fetcher to fetch data and provides a refetch function, data, loading, error, and initialized states.

```ts
useFetcher<TFetcher extends (firstArg: Parameters<TFetcher>[0]) => ReturnType<TFetcher>, TParam, TResult = Awaited<ReturnType<TFetcher>>,>(fetcher: TFetcher, ...[parameter]: TParam extends undefined ? [] : [Parameters<TFetcher>[0] & { skip?: boolean }])
```


### useFocusOnPointerDown

Polyfill to get `relatedTarget` working correctly consistently across all browsers.

```ts
useFocusOnPointerDown(options: UseFocusOnMouseDownOptions)
```


### useFocusReturn

A hook that returns focus to the last active element when a component is unmounted or closed.

```ts
useFocusReturn({ opened, shouldReturnFocus = true }: UseFocusReturn): VoidFunction
```


### useFocusTrap

Sets up a focus trap for the provided HTML element.

```ts
useFocusTrap(active = true): ((instance: HTMLElement | null) => void)
```


### useFocusWithin

```ts
useFocusWithin<T extends HTMLElement = HTMLElement>({ onBlur, onFocus, }: UseFocusWithinOptions = {})
```


### useForceUpdate

Returns a function that can be used to force an update on a React component.

```ts
useForceUpdate(): VoidFunction
```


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


### useIds

React hook to generate ids for use in compound components ```js const [buttonId, menuId] = useIds("52", "button", "menu") // buttonId will be `button-52` // menuId will be `menu-52` ```

```ts
useIds(staticId?: string, ...prefixes: string[])
```


### useOptionalPart

Used to generate an id, and after render, check if that id is rendered, so we know if we can use it in places such as `aria-labelledby`.

```ts
useOptionalPart<T>(partId: string)
```


### useReactId

```ts
useReactId(prefix = '')
```


### useIdle

Custom hook that tracks user idle state based on a specified timeout.

```ts
useIdle(timeout: number, options?: Partial<{ events: (keyof DocumentEventMap)[]; initialState: boolean }>)
```


### useInputState

Custom hook for managing input state.

```ts
useInputState<T>(initialState: T)
```


### useIntersection

Custom hook that provides intersection information for a given element.

```ts
useIntersection<T extends HTMLElement = HTMLElement>(options?: ConstructorParameters<typeof IntersectionObserver>[1])
```


### useInterval

A custom hook that sets up an interval to repeatedly call a function.

```ts
useInterval(fn: () => void, interval: number, options: UseIntervalOption = {})
```


### useIsomorphicEffect

useIsomorphicEffect will show warning if used during ssr, e.g.

```ts
useIsomorphicEffect = typeof document !== 'undefined' ? useLayoutEffect : useEffect
```


### useLatestRef

Returns a mutable ref object whose current value is always set to the latest value passed to it.

```ts
useLatestRef<T>(value: T): React.MutableRefObject<T>
```


### useLatestValue

Returns the latest value of the input parameter.

```ts
useLatestValue<T>(value: T): T
```


### useLazyQueryFetcher

This TypeScript function returns a modified version of the useFetcher hook that skips the initial fetch and omits the refetch function.

```ts
useLazyQueryFetcher<TFetcher extends (arg: Parameters<TFetcher>[0]) => ReturnType<TFetcher>>(fetcher: TFetcher)
```


### useLazyRef

Returns a stable ref object whose `.current` value is lazily initialized on the **first render only** by calling the provided factory function `fn`.

```ts
useLazyRef<T>(fn: () => T)
```


### useListState

A custom hook that provides state management for a list of items.

```ts
useListState<T>(initialValue: T[] = []): UseListState<T>
```


### useLocalNavigate

The `useLocalNavigate` function is a custom hook that provides a wrapper around the `useNavigate` hook in React Router to handle navigation with dynamic parameters and query strings.

```ts
useLocalNavigate()
```


### useLocalStorage

Returns a hook that allows you to store and retrieve data from local storage.

```ts
useLocalStorage<T = string>(props: IStorageProperties<T>)
```


### useLogger

A custom hook that logs component lifecycle events and props changes.

```ts
useLogger(componentName: string, props: DependencyList = [])
```


### useMediaQuery

Returns a boolean indicating whether the current device matches the given media query.

```ts
useMediaQuery(query: string, initialValue?: boolean, { getInitialValueInEffect }: UseMediaQueryOptions = { getInitialValueInEffect: true, })
```


### useMergedRef

Returns a merged ref callback function that can be used to merge multiple refs into a single ref.

```ts
useMergedRef<T>(...refs: ReactRef<T>[]): React.RefCallback<T>
```


### useMouse

Hook that tracks the mouse position over a given element or the entire document.

```ts
useMouse<T extends HTMLElement = HTMLDivElement>(options: { resetOnExit?: boolean } = { resetOnExit: false })
```


### useMove

Hook that enables moving an HTML element using mouse or touch events.

```ts
useMove<T extends HTMLElement = HTMLDivElement>(onChange: (value: UseMovePosition) => void, handlers?: useMoveHandlers, dir: 'ltr' | 'rtl' = 'ltr')
```


### useNetwork

```ts
useNetwork()
```


### useOs

Returns the operating system of the user.

```ts
useOs(options: UseOsOptions = { getValueInEffect: true }): OS
```


### usePageLeave

Attaches a listener to the `mouseleave` event of the `document.documentElement` element.

```ts
usePageLeave(onPageLeave: () => void)
```


### usePagination

A hook that provides pagination functionality.

```ts
usePagination({ total, siblings = 1, boundaries = 1, page, initialPage = 1, onChange, }: UsePaginationParams)
```


### usePrevious

Returns the previous value of the given value.

```ts
usePrevious<T>(value: T): T | undefined
```


### useQueryFetcher

This TypeScript function returns a modified version of the useFetcher hook that takes in a fetcher function and a parameter object, and returns the result without the fetcher function.

```ts
useQueryFetcher<TFetcher extends (firstArg: Parameters<TFetcher>[0]) => ReturnType<TFetcher>, TParam extends Parameters<TFetcher>[0],>(fetcher: TFetcher, ...[parameter]: TParam extends undefined ? [] : [Parameters<TFetcher>[0] & { skip?: boolean }])
```


### useQueue

A custom hook that manages a queue of items of type T with a specified limit.

```ts
useQueue<T>({ initialValues = [], limit }: { initialValues?: T[]; limit: number })
```


### useReducedMotion

A hook that returns a boolean indicating if the user has requested reduced motion based on their system preferences.

```ts
useReducedMotion(initialValue?: boolean, options?: UseMediaQueryOptions)
```


### useResizeObserver

Returns a tuple containing a ref and a rect object that represents the dimensions of the observed element.

```ts
useResizeObserver<T extends HTMLElement = HTMLDivElement>()
```


### useScrollIntoView

Scrolls a target element into view within a scrollable parent element.

```ts
useScrollIntoView<Target extends HTMLElement, Parent extends HTMLElement | null = null>({ duration = 1250, axis = 'y', onScrollFinish, easing = easeInOutQuad, offset = 0, cancelable = true, isList = false, }: UseScrollIntoViewParams = {})
```


### useScrollLock

Toggles the scroll lock on the body element of the page.

```ts
useScrollLock(lock?: boolean, options = { disableBodyPadding: false, })
```


### useSearchParams

Returns a memoized instance of URLSearchParams object that represents the query parameters of the current URL.

```ts
useSearchParams(): URLSearchParams
```


### useSessionStorage

Returns a custom React hook that provides a session storage object for a given key.

```ts
useSessionStorage<T = string>(props: IStorageProperties<T>)
```


### useSetState

A hook that returns a stateful value and a function to update it.

```ts
useSetState<T extends Record<string, unknown>>(initialState: T)
```


### useShallowEffect

Runs the provided callback function when the dependencies have changed shallowly.

```ts
useShallowEffect(cb: () => void, dependencies: React.DependencyList = []): void
```


### useShortcut

A hook that listens for keyboard shortcuts and returns a callback function to be used in onKeyDown event.

```ts
useShortcut(params: UseShortcutParams = {})
```


### useSizes

A hook that observes the size of a list of HTML elements and returns an array of their sizes.

```ts
useSizes<T extends HTMLElement | null>({ getNodes, observeMutation = true, }: { getNodes: () => T[]; observeMutation?: boolean; })
```


### useSize

A hook that returns the size of a given HTML element or React ref object.

```ts
useSize<T extends HTMLElement | null>(ref: T | React.RefObject<T>)
```


### useSubscription

Subscribes to one or more observables and executes callbacks on success or error.

```ts
useSubscription(options: UseSubscriptionOptions, deps: DependencyList = [])
```


### useTextSelection

A hook that returns the current text selection object, if any.

```ts
useTextSelection(): Selection | null
```


### useTimeout

A custom hook that provides a way to execute a callback function after a specified delay.

```ts
useTimeout<TCallback extends (...args: never[]) => void>(fn: TCallback, delay: number, options: { autoInvoke: boolean } = { autoInvoke: false })
```


### useToggle

A hook that toggles between two values.

```ts
useToggle<T = boolean>(options: readonly T[] = [false, true] as T[])
```


### useUpdateEffect

Calls the provided callback function on every update except the first render.

```ts
useUpdateEffect(callback: React.EffectCallback, deps: React.DependencyList)
```


### useValidatedState

A custom hook that returns a stateful value, a last valid value, and a validation state based on the provided validation function.

```ts
useValidatedState<T>(initialValue: T, validation: (value: T) => boolean, initialValidationState?: boolean)
```


### useViewportSize

Returns an object containing the current viewport size.

```ts
useViewportSize()
```


### useWindowEvent

Attaches an event listener to the window object.

```ts
useWindowEvent<K extends keyof WindowEventMap | (string & {})>(type: K, listener: K extends keyof WindowEventMap ? (this: Window, ev: WindowEventMap[K]) => void : (this: Window, ev: CustomEvent) => void, options?: boolean | AddEventListenerOptions)
```


### useWindowScroll

Returns the current scroll position of the window and a function to scroll to a specific position.

```ts
useWindowScroll()
```

