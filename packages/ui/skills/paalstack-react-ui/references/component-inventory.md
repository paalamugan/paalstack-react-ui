# Component inventory

Every component exported by `@paalstack/react-ui`: 77 directories, 452 exported component names.
Generated from `packages/components/src` by `pnpm skills:references`; do not hand-edit.

Read this before writing UI against the library. The props listed are the keys of the
`*Props` interface in the source, required ones first; a component whose props extend
another interface also inherits those keys. Conventions (the two-API rule, the props API
being the default) live in `SKILL.md`.

Sub-parts matter: a component that exports `X, XRoot, XTrigger, XContent` supports both
a props API and a composition API, and the props API is the default choice.

---

### Accordion

A vertically stacked set of interactive headings that each reveal an associated section of content.

- exports: Accordion, AccordionContent, AccordionRoot, AccordionTrigger
- `AccordionProps` required: items | optional: type, triggerProps, contentProps, itemProps
- data-slot: accordion-item, accordion-trigger, accordion-trigger-icon, accordion-content

### Alert

Alerts are used to communicate a state that affects a system, feature, or page.

- exports: Alert, AlertDescription, AlertRoot, AlertTitle
- `AlertProps` optional: title, titleProps, description, descriptionProps, icon, dismissible, onDismiss | extends Omit<React.ComponentProps<typeof AlertRoot>, 'title'>
- variant `colorVariant`: default, primary, secondary, tertiary, info, success, warning, danger, destructive
- variant `softBackground`: primary, secondary, tertiary, info, success, warning, danger
- variant `solidBackground`: primary, secondary, tertiary, info, success, warning, danger
- data-slot: alert, alert-title, alert-description

### AlertDialog

A modal dialog that interrupts the user with important content and expects a response.

- exports: AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogMedia, AlertDialogOverlay, AlertDialogPortal, AlertDialogRoot, AlertDialogTitle, AlertDialogTrigger
- `AlertDialogProps` optional: trigger, children, icon, header, cancelButtonText, confirmButtonText, onCancel, onConfirm, cancelButtonProps, confirmButtonProps, size, dialogContentProps, dialogHeaderProps, di... | extends React.ComponentProps<typeof AlertDialogPrimitive.Root>
- data-slot: alert-dialog, alert-dialog-trigger, alert-dialog-portal, alert-dialog-overlay, alert-dialog-content, alert-dialog-header, alert-dialog-footer, alert-dialog-m...

### AspectRatio

- exports: AspectRatio
- `AspectRatioProps` optional: ratio | extends React.HTMLAttributes<HTMLDivElement>
- data-slot: aspect-ratio

### Attachment

- exports: Attachment, AttachmentAction, AttachmentActions, AttachmentContent, AttachmentDescription, AttachmentGroup, AttachmentMedia, AttachmentTitle, AttachmentTrigger
- variant `orientation`: horizontal, vertical
- variant `size`: default, sm, xs
- variant `variant`: icon, image
- data-slot: attachment, attachment-media, attachment-content, attachment-title, attachment-description, attachment-actions, attachment-action, attachment-trigger, attach...

### Avatar

Displays a user avatar image with automatic fallback support.

- exports: Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarGroupList, AvatarImage, AvatarRoot
- `AvatarGroupProps` required: items | optional: max, countProps | extends React.ComponentProps<typeof AvatarGroup>
- `AvatarProps` optional: src, alt, fallback, badge, imageProps, fallbackProps, badgeProps | extends React.ComponentProps<typeof AvatarRoot>
- data-slot: avatar, avatar-image, avatar-fallback, avatar-badge, avatar-group, avatar-group-count

### Badge

Displays a badge or a component that looks like a badge.

- exports: Badge
- `BadgeProps` optional: label | extends useRender.ComponentProps<'span'>, VariantProps<typeof badgeVariants>
- variant `size`: sm, md, lg
- variant `variant`: default, primary, secondary, tertiary, destructive, danger, warning, success, info, outline, ghost, link, muted

### Breadcrumb

Displays the path to the current resource using a hierarchy of links.

- exports: Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbRoot, BreadcrumbSeparator
- `BreadcrumbProps` required: items | optional: separator, maxItems
- data-slot: breadcrumb, breadcrumb-list, breadcrumb-item, breadcrumb-page, breadcrumb-separator, breadcrumb-ellipsis

### Bubble

- exports: Bubble, BubbleContent, BubbleGroup, BubbleReactions
- variant `align`: start, end
- variant `side`: top, bottom
- variant `variant`: default, secondary, muted, tinted, outline, ghost, destructive
- data-slot: bubble-group, bubble, bubble-content, bubble-reactions

### Button

A versatile button component with multiple variants, colors, sizes, and loading states.

- exports: Button
- `ButtonProps` optional: onClick, label, variant, color, leftIcon, rightIcon, isLoading, loadingText, unstyled | extends Omit<BoxProps, 'size' | 'rounded' | 'textColor'>, Omit<VariantProps<typeof buttonVarian...
- variant `variant`: default, primary, secondary, info, success, warning, danger, outline, ghost, destructive, link
- data-slot: button

### ButtonGroup

A container that groups related buttons together with consistent styling and collapsed borders between adjacent items.

- exports: ButtonGroup, ButtonGroupRoot, ButtonGroupSeparator, ButtonGroupText, ButtonGroupTextAsChild
- `ButtonGroupProps` required: items | optional: className, orientation | 2-branch union, keys merged | extends Omit<BoxProps, 'children'>, VariantProps<typeof buttonGroupVariants>
- `ButtonGroupSeparatorProps` no plain object keys | extends React.ComponentProps<typeof Separator>
- `ButtonGroupTextAsChildProps` optional: asChild, className, children
- variant `orientation`: horizontal, vertical
- data-slot: button-group, button-group-text, button-group-separator

### Calendar

A flexible calendar component built on react-day-picker for date selection.

- exports: Calendar, CalendarDayButton
- `CalendarDayButtonProps` optional: color, locale, buttonVariant
- `CalendarProps` optional: buttonVariant
- data-slot: calendar

### Card

A flexible card container component with optional header, footer, title, and description.

- exports: Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardRoot, CardTitle
- `CardProps` required: children | optional: header, headerClassName, contentClassName, action, footer, footerClassName, headerProps, contentProps, footerProps, titleProps, descriptionProps, actionProps
- data-slot: card, card-header, card-title, card-description, card-action, card-content, card-footer

### Carousel

A carousel/slider component built on embla-carousel-react for cycling through a series of content panels.

- exports: Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, CarouselRoot
- hooks: useCarousel
- `CarouselContextProps` required: carouselRef, api, scrollPrev, scrollNext, canScrollPrev, canScrollNext, content, items | optional: key, className, showNavigation, contentClassName, itemClassName, previousProps, nextProps
- `CarouselProps` required: items | optional: showNavigation, contentClassName, itemClassName, previousProps, nextProps | extends Omit<BoxProps, 'children'>, CarouselRootProps
- `CarouselRootProps` required: carouselRef, api, scrollPrev, scrollNext, canScrollPrev, canScrollNext, content, items | optional: opts, plugins, orientation, setApi, key, className, showNavigation, contentClassName, itemClassName, previousProps, nextProps
- data-slot: carousel, carousel-content, carousel-item, carousel-previous, carousel-next

### Chart

A declarative, props-driven chart wrapper around ChartContainer.

- exports: Chart, ChartContainer, ChartLegend, ChartLegendContent, ChartStyle, ChartTooltip, ChartTooltipContent
- hooks: useChart
- `ChartContainerProps` optional: innerResponsiveContainerStyle | extends Omit<React.ComponentProps<'div'>, 'children'>, Pick<React.ComponentProps<typeof Rechart...
- `ChartContextProps` no plain object keys
- `ChartLegendContentProps` required: config | optional: hideIcon, nameKey, children, showTooltip, showLegend, tooltipContent, legendContent
- `ChartProps` required: config | optional: children, showTooltip, showLegend, tooltipContent, legendContent | extends Omit<ChartContainerProps, 'children'>
- `ChartTooltipContentProps` required: config | optional: hideIcon, nameKey, children, showTooltip, showLegend, tooltipContent, legendContent | 3-branch union, keys merged
- data-slot: chart-style, chart

### Checkbox

- exports: Checkbox, CheckboxRoot
- `CheckboxProps` optional: label, labelProps, checked, disabled, onCheckedChange, variant, swapRight, labelClassName, isInvalid, errorMessage, indeterminate, rootClassName | extends CheckboxRootProps
- `CheckboxRootProps` optional: variant, indeterminate, label, labelProps, checked, disabled, onCheckedChange, swapRight, labelClassName, isInvalid, errorMessage, rootClassName
- variant `variant`: primary, secondary, tertiary, destructive, info, success, warning, danger, muted, accent
- data-slot: checkbox, checkbox-indicator

### CheckboxGroup

A group of checkboxes that allows users to select multiple options.

- exports: CheckboxGroup
- `CheckboxGroupProps` required: options, selectedValues, onSelectedValueChange | optional: label, labelProps, labelClassName, inline, variant, swapRight, className, required, isInvalid, errorMessage | 2-branch union, keys merged

### Collapsible

An interactive component which expands/collapses a panel.

- exports: Collapsible, CollapsibleContent, CollapsibleRoot, CollapsibleTrigger
- `CollapsibleProps` optional: trigger, triggerProps, contentProps | extends CollapsiblePrimitive.Root.Props
- data-slot: collapsible, collapsible-trigger, collapsible-content

### Combobox

- exports: Combobox, ComboboxChip, ComboboxChips, ComboboxChipsInput, ComboboxClear, ComboboxCollection, ComboboxContent, ComboboxEmpty, ComboboxGroup, ComboboxInput, ComboboxItem, ComboboxLabel, ComboboxList, ComboboxLoading, ComboboxRoot, ComboboxSeparator, ComboboxTrigger, ComboboxValue
- hooks: useComboboxAnchor
- `ComboboxInputProps` optional: showTrigger, showClear, options, selectOptionAsValue, open, onOpenChange, label, placeholder, required, disabled, onBlur, isInvalid, inline, contentClassName, className, id, err... | 6-branch union, keys merged
- `ComboboxProps` optional: options, selectOptionAsValue, open, onOpenChange, label, placeholder, required, disabled, onBlur, isInvalid, inline, contentClassName, className, id, errorMessage, onClear, empt... | extends React.ComponentProps<typeof ComboboxRoot<TValue, Multiple>>
- data-slot: combobox-value, combobox-trigger, combobox-clear, input-group-button, combobox-content, combobox-list, combobox-item, combobox-group, combobox-label, combobo...

### Command

A fast, composable command menu for your application.

- exports: Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandLoading, CommandNoResultFound, CommandRoot, CommandSeparator, CommandShortcut
- `CommandDialogProps` optional: description, className, children | extends React.ComponentProps<typeof DialogRoot>
- `CommandItemProps` no plain object keys | extends React.ComponentProps<typeof CommandPrimitive.Item>
- `CommandNoResultFoundProps` required: optionsLength, searchValue | optional: emptyOptionMessage, emptyOptionContent, initialSearchContent | extends HTMLTailwindStyledComponentProps<'div'>
- `CommandProps` required: groups | optional: inputOptions, emptyResultContent | extends Omit<CommandDialogProps, 'children'>
- data-slot: command, command-input-wrapper, command-input, command-list, command-empty, command-group, command-separator, command-item, command-shortcut

### ContextMenu

ContextMenu Component (Props API) Displays a menu to the user upon right-click or long-press.

- exports: ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuGroup, ContextMenuItem, ContextMenuLabel, ContextMenuPortal, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuRoot, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger
- `ContextMenuProps` required: trigger, items | optional: triggerClassName, contentClassName, contentProps, triggerProps | extends Omit<ContextMenuPrimitive.Root.Props, 'children'>
- data-slot: context-menu, context-menu-portal, context-menu-trigger, context-menu-content, context-menu-group, context-menu-label, context-menu-item, context-menu-sub, c...

### DataTable

A powerful and feature-rich data table built on TanStack Table (react-table).

- exports: DataTable, DataTableColumnHeader, DataTableColumnHeaderToggle, DataTableFacetedFilter, DataTablePagination, DataTableRowActions, DataTableToolbar, DataTableViewOptions
- `DataTableColumnHeaderProps` required: title | extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'>
- `DataTableColumnHeaderToggleProps` required: title | extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'>
- `DataTableFacetedFilterProps` required: options | optional: title, emptyResultMessage
- `DataTablePaginationProps` required: table | optional: enableSelectableTable, paginationProps
- `DataTableProps` required: columns, rows | optional: setTable, enableSelectableTable, search, facetFilterColumns, showTableConfigure, showPagination, paginationProps, className, tableContainerClassName, emptyContent, emptyContentT...
- `DataTableRowActionsProps` required: rowSchema, actionItems | optional: ariaLabel
- `DataTableToolbarProps` optional: search, facetFilterColumns, showTableConfigure, toolbarRightSideContent, toolbarLeftSideContent, toolbarContainerClassName, toolbarRightSideContainerClassName
- `DataTableViewOptionsProps` no plain object keys

### DatePicker

A date picker component with calendar, presets, and validation support.

- exports: DatePicker
- `DatePickerProps` optional: date, onDateChange, className, label, placeholder, dateFormat, presetPlaceholder, presets, required, isInvalid, id, errorMessage, wrapperClassName, disabled, calendarProps, popo... | 4-branch union, keys merged

### DateRangePicker

A date range picker component for selecting start and end dates with calendar and preset support.

- exports: DateRangePicker
- `DateRangePickerProps` optional: dateRange, onDateRangeChange, className, label, placeholder, numberOfMonths, dateFormat, presetPlaceholder, presets, required, isInvalid, id, errorMessage, wrapperClassName, dis... | 3-branch union, keys merged

### Dialog

A window overlaid on either the primary window or another dialog window, rendering the content underneath inert.

- exports: Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogRoot, DialogTitle, DialogTrigger
- `DialogProps` optional: trigger, children, triggerClassName, contentClassName, header, footer, dialogTitleProps, dialogDescriptionProps, dialogTriggerProps, dialogContentProps, dialogHeaderProps, dialo... | extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Root>
- data-slot: dialog, dialog-trigger, dialog-portal, dialog-close, dialog-overlay, dialog-content, dialog-header, dialog-footer, dialog-title, dialog-description

### Direction

Direction Component (Props API) A convenience wrapper that sets the reading direction for all Base UI components underneath it via DirectionProvider.

- exports: Direction, DirectionProvider
- hooks: useDirection
- `DirectionProps` optional: direction | 2-branch union, keys merged | extends React.ComponentProps<typeof DirectionProvider>
- data-slot: direction

### Drawer

Single-component Drawer that composes trigger, header, content, and footer via props.

- exports: Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerOverlay, DrawerPortal, DrawerRoot, DrawerTitle, DrawerTrigger
- `DrawerComponentProps` optional: trigger, title, description, footer, children, contentProps, headerProps, footerProps
- `DrawerRootProps` optional: trigger, title, description, footer, children, contentProps, headerProps, footerProps
- data-slot: drawer, drawer-trigger, drawer-portal, drawer-close, drawer-overlay, drawer-content, drawer-header, drawer-footer, drawer-title, drawer-description

### DropdownMenu

Displays a menu to the user — such as a set of actions or functions — triggered by a button.

- exports: DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuPortal, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuRoot, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger
- `DropdownMenuProps` required: items | optional: trigger, title, contentProps, triggerClassName, triggerProps, groupProps | extends DropdownMenuPrimitive.Root.Props
- data-slot: dropdown-menu, dropdown-menu-trigger, dropdown-menu-group, dropdown-menu-portal, dropdown-menu-sub, dropdown-menu-radio-group, dropdown-menu-sub-trigger, dro...

### Empty

Single-component Empty that composes all sub-components via props.

- exports: Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyRoot, EmptyTitle
- `EmptyMediaProps` no plain object keys | extends BoxPropsWithRef, VariantProps<typeof emptyMediaVariants>
- `EmptyProps` optional: media, mediaVariant, title, description, content, headerProps, mediaProps, titleProps, descriptionProps, contentProps | extends Omit<BoxPropsWithRef, 'title' | 'content'>
- variant `variant`: default, icon
- data-slot: empty, empty-header, empty-icon, empty-title, empty-description, empty-content

### Error

A React error boundary that catches JavaScript errors anywhere in the child component tree.

- exports: CustomErrorPage, ErrorBoundary, ErrorEmptyResponse, ErrorInternalResponse, ErrorInternalServer, ErrorInternalServerResponse, ErrorLayout, ErrorNotFoundResponse, ErrorRouterBoundary, ErrorRouterComponent
- `ErrorBoundaryProps` required: children, data, error, internal, status, statusText, props | optional: onError, FallbackComponent, resetKeys, statusCode, statusText, showErrorMessage, onRefresh, onGoBack, goBackText, refreshText, showErrorInConsole, heading, subHeading, icon, sho...
- `ErrorEmptyResponseProps` no plain object keys | extends Partial<ErrorLayoutProps>
- `ErrorInternalResponseProps` no plain object keys | extends Partial<ErrorLayoutProps>
- `ErrorInternalServerProps` required: error | optional: statusCode, statusText, showErrorMessage, onRefresh, onGoBack, goBackText, refreshText, showErrorInConsole
- `ErrorInternalServerResponseProps` no plain object keys | extends Partial<ErrorLayoutProps>
- `ErrorLayoutProps` required: children, props, error | optional: heading, subHeading, icon, showIcon, className, headingClassName, subHeadingClassName, error, errorInternalResponseProps, errorRouterComponentProps
- `ErrorNotFoundResponseProps` no plain object keys | extends Partial<ErrorLayoutProps>
- `ErrorRouterComponentProps` optional: heading, className
- `FallbackProps` required: resetErrorBoundary
- `IErrorBoundaryProps` required: children, data, error, internal, status, statusText, props | optional: statusCode, statusText, showErrorMessage, onRefresh, onGoBack, goBackText, refreshText, showErrorInConsole, heading, subHeading, icon, showIcon, className, headingClassName, sub...
- `IProps` optional: errorInternalResponseProps, errorRouterComponentProps

### ErrorMessage

Displays error messages for form fields and validation feedback.

- exports: ErrorMessage
- `ErrorMessageProps` optional: message, className, label | extends Omit<TextProps, 'children'>

### Field

Single-component Field that composes label, description, error, and control via props.

- exports: Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldRoot, FieldSeparator, FieldSet, FieldTitle
- `FieldErrorProps` optional: issues | extends Omit<TextProps, 'children'>
- `FieldLabelProps` no plain object keys | extends LabelProps
- `FieldLegendProps` no plain object keys | extends BoxProps, VariantProps<typeof fieldLegendVariants>
- `FieldProps` optional: label, description, error, errors, issues, labelProps, descriptionProps, errorProps, contentProps | extends Omit<FieldRootProps, 'title' | 'content'>
- `FieldRootProps` no plain object keys | extends BoxPropsWithRef<'div', VariantProps<typeof fieldVariants>>
- variant `orientation`: vertical, horizontal, responsive
- variant `variant`: legend, label
- data-slot: field-set, field-legend, field-group, field, field-content, field-label, field-description, field-separator, field-separator-content, field-error

### FileUpload

Root container for the file upload component.

- exports: FileUpload, FileUploadClear, FileUploadDropzone, FileUploadItem, FileUploadItemDelete, FileUploadItemMetadata, FileUploadItemPreview, FileUploadItemProgress, FileUploadList, FileUploadTrigger
- hooks: useFileUpload
- `FileUploadClearProps` optional: asChild | extends React.ComponentProps<'button'>
- `FileUploadDropzoneProps` no plain object keys | extends React.ComponentProps<'div'>
- `FileUploadItemDeleteProps` no plain object keys | extends React.ComponentProps<'button'>
- `FileUploadItemMetadataProps` optional: size | 2-branch union, keys merged | extends React.ComponentProps<'div'>
- `FileUploadItemPreviewProps` optional: asChild | extends React.ComponentProps<'div'>
- `FileUploadItemProgressProps` optional: size, asChild, forceMount | 3-branch union, keys merged | extends React.ComponentProps<'div'>
- `FileUploadItemProps` optional: asChild | extends React.ComponentProps<'div'>
- `FileUploadListProps` optional: asChild, forceMount | 2-branch union, keys merged | extends React.ComponentProps<'div'>
- `FileUploadProps` optional: defaultValue, onValueChange, onAccept, onFileAccept, onFileReject, onFileValidate, onUpload, accept, maxFiles, maxSize, dir, label, name, asChild, disabled, invalid, multiple, r... | extends Omit<React.ComponentProps<'div'>, 'defaultValue' | 'onChange'>
- `FileUploadTriggerProps` no plain object keys | extends React.ComponentProps<'button'>
- data-slot: file-upload, file-upload-trigger, file-upload-dropzone, file-upload-list, file-upload-item, file-upload-preview, file-upload-metadata, file-upload-progress, ...

### Form

A powerful form component built on react-hook-form with automatic field rendering.

- exports: Form, FormControl, FormDescription, FormField, FormFieldCustomRenderer, FormFieldFieldRenderer, FormFieldItem, FormFieldItems, FormItem, FormLabel, FormMessage, FormProvider, FormRoot
- hooks: useFormField
- `FormFieldCustomRendererProps` required: fieldState, item
- `FormFieldFieldRendererProps` required: item, label | optional: required, isInvalid, error
- `FormFieldItemProps` required: control, field, inline, name, type, options, render, form, fields | optional: label, labelDescription, description, required, placeholder, disabled, className, inline, formContainerClassName, formItemClassName, formLabelClassName, hideErrorMessage, autoCo...
- `FormFieldItemsProps` required: control, name, type, options, render, form, fields | optional: label, labelDescription, description, required, placeholder, disabled, className, inline, formContainerClassName, formItemClassName, formLabelClassName, hideErrorMessage, autoCo... | 49-branch union, keys merged
- `FormInputProps` required: type, options, render, form, fields | optional: autoComplete, inputType, inputProps, numberInputProps, textareaProps, triggerClassName, contentClassName, selectProps, variant, checkboxProps, nativeCheckboxProps, checkboxInlin...
- `FormProps` required: form, fields | optional: onSubmit, onSubmitError, submitText, SubmitButton, submitButtonVariant, submitButtonColor, submitButtonProps, resetButtonProps, submitClassName, isSubmitting, onReset, resetText... | 3-branch union, keys merged | extends React.PropsWithChildren

### HoverCard

Single-component HoverCard that composes trigger and content via props.

- exports: HoverCard, HoverCardContent, HoverCardRoot, HoverCardTrigger
- `HoverCardComponentProps` optional: trigger, title, description, children, contentProps | extends Omit<HoverCardRootProps, 'children'>
- `HoverCardRootProps` optional: trigger, title, description, children, contentProps | 5-branch union, keys merged
- data-slot: hover-card, hover-card-trigger, hover-card-portal, hover-card-content

### IconButton

A button component optimized for displaying icons.

- exports: IconButton
- `IconButtonProps` optional: icon, className, disabled, outline, rounded, variant, color

### Input

A flexible input component with label, error message, and validation states.

- exports: Input
- `InputProps` optional: isInvalid, label, labelProps, inline, inputClassName, onValueChange, errorMessage | extends HTMLTailwindStyledComponentProps<'input'>

### InputGroup

Single-component InputGroup that composes addons and input/textarea via props.

- exports: InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupRoot, InputGroupText, InputGroupTextarea
- `InputGroupAddonProps` required: id | optional: className, addonStart, addonStartAlign, addonEnd, addonEndAlign, inputProps, textareaProps, addonStartProps, addonEndProps, children
- `InputGroupButtonProps` required: id | optional: className, addonStart, addonStartAlign, addonEnd, addonEndAlign, inputProps, textareaProps, addonStartProps, addonEndProps, children
- `InputGroupProps` optional: className, addonStart, addonStartAlign, addonEnd, addonEndAlign, inputProps, textareaProps, addonStartProps, addonEndProps, children | 3-branch union, keys merged | extends Omit<React.ComponentPropsWithoutRef<typeof InputGroupRoot>, 'children'>
- variant `size`: xs, sm
- data-slot: input-group-control, input-group, input-group-addon, input-group-button, input-group-text

### InputOTP

InputOTP Component Family // Basic 6-digit OTP import { InputOTP, InputOTPGroup, InputOTPSlot } from '@paalstack/react-ui'; <InputOTP maxLength={6}> <InputOTPGroup> <InputOTPSlot index={0} /> <InputOTPSlot index={1} /> <InputOTPSlot inde...

- exports: InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot
- `InputOTPSeparatorProps` no plain object keys
- `InputOTPSlotComponentProps` required: index
- `InputOTPSlotProps` no plain object keys
- data-slot: input-otp, input-otp-group, input-otp-slot, input-otp-separator

### Item

Single-component Item that composes all sub-components via props.

- exports: Item, ItemActions, ItemContent, ItemDescription, ItemFooter, ItemGroup, ItemHeader, ItemMedia, ItemRoot, ItemSeparator, ItemTitle
- `ItemComponentProps` optional: header, media, mediaVariant, title, description, actions, footer, headerProps, mediaProps, contentProps, titleProps, descriptionProps, actionsProps, footerProps | 4-branch union, keys merged | extends Omit<ItemProps, 'title' | 'content'>
- `ItemMediaProps` no plain object keys | extends BoxProps, VariantProps<typeof itemMediaVariants>
- `ItemProps` no plain object keys | extends BoxProps, VariantProps<typeof itemVariants>
- variant `size`: default, sm, xs
- variant `variant`: default, icon, image, avatar
- data-slot: item, item-group, item-separator, item-media, item-content, item-title, item-description, item-actions, item-header, item-footer

### Kbd

- exports: Kbd, KbdGroup
- data-slot: kbd, kbd-group

### Label

Renders an accessible label associated with form controls.

- exports: Label
- `LabelProps` optional: required, text, isInvalid, disabled | extends BoxPropsWithRef<'label', VariantProps<typeof labelVariants>>
- data-slot: label

### Loading

Displays a spinning indicator with optional text content.

- exports: Loading
- `LoadingProps` no plain object keys

### Marker

- exports: Marker, MarkerContent, MarkerIcon
- variant `variant`: default, separator, border
- data-slot: marker, marker-icon, marker-content

### Menubar

A visually persistent menu bar for web applications, providing access to application commands.

- exports: Menubar, MenubarCheckboxItem, MenubarContent, MenubarGroup, MenubarItem, MenubarLabel, MenubarMenu, MenubarMenuCheckboxItem, MenubarMenuItem, MenubarMenuItems, MenubarMenuRadioItem, MenubarPortal, MenubarRadioGroup, MenubarRadioItem, MenubarRoot, MenubarSeparator, MenubarShortcut, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger
- `MenubarMenuCheckboxItemProps` required: label | extends Omit<React.ComponentPropsWithoutRef<typeof MenubarCheckboxItem>, 'label'>
- `MenubarMenuItemProps` optional: shortcut, subMenus | extends Omit<React.ComponentPropsWithoutRef<typeof MenubarItem>, 'label'>
- `MenubarMenuItemsProps` required: label, items, menus | 5-branch union, keys merged
- `MenubarMenuRadioItemProps` required: value, options | extends React.ComponentPropsWithoutRef<typeof MenubarRadioItem>
- `MenubarMenuSeparatorProps` no plain object keys | extends React.ComponentPropsWithoutRef<typeof MenubarSeparator>
- `MenubarProps` no plain object keys | extends Omit<React.ComponentPropsWithoutRef<typeof MenubarRoot>, 'children' | 'asChild'>
- data-slot: menubar, menubar-trigger, menubar-sub-trigger, menubar-sub-content, menubar-content, menubar-item, menubar-checkbox-item, menubar-radio-item, menubar-label, ...

### Message

- exports: Message, MessageAvatar, MessageContent, MessageFooter, MessageGroup, MessageHeader
- data-slot: message-group, message, message-avatar, message-content, message-header, message-footer

### MessageScroller

- exports: MessageScroller, MessageScrollerButton, MessageScrollerChat, MessageScrollerContent, MessageScrollerItem, MessageScrollerProvider, MessageScrollerViewport
- hooks: useMessageScroller, useMessageScrollerScrollable, useMessageScrollerVisibility
- `MessageScrollerChatProps` required: messages | optional: autoScroll, defaultScrollPosition, className, contentClassName, itemClassName, buttonClassName, providerProps, emptyState
- data-slot: message-scroller-provider, message-scroller, message-scroller-viewport, message-scroller-content, message-scroller-item, message-scroller-button

### MultiSelect

A multi-select dropdown component that allows users to select multiple options from a list.

- exports: MultiSelect
- `MultiSelectProps` required: options, selectedValues, onSelectedValueChange | optional: open, onOpenChange, id, label, labelProps, placeholder, triggerProps, contentProps, maxSelectedBadges, inline, required, disabled, isInvalid, errorMessage, containerClassName | 3-branch union, keys merged | extends Omit<PopoverModalContentProps, 'options'>

### NativeCheckbox

A simpler checkbox component using native HTML input with custom styling.

- exports: NativeCheckbox
- `NativeCheckboxProps` optional: label, labelProps, checked, disabled, onCheckedChange, swapRight, labelClassName, isInvalid, errorMessage, wrapperClassName | extends Omit<HTMLTailwindStyledComponentProps<'input'>, 'as' | 'children'>

### NativeCheckboxGroup

A group of checkboxes for selecting multiple options.

- exports: NativeCheckboxGroup
- `NativeCheckboxGroupProps` required: options | optional: defaultValue, value, label, labelProps, labelClassName, inline, onValuesChange | extends Omit<NativeCheckboxProps, 'checked' | 'onCheckedChange'>

### NativeRadio

A radio button input component for selecting a single option from a list.

- exports: NativeRadio
- `NativeRadioProps` optional: label, labelProps, checked, disabled, onCheckedChange, swapRight, labelClassName, isInvalid, errorMessage, wrapperClassName | extends Omit<HTMLTailwindStyledComponentProps<'input'>, 'as' | 'children'>

### NativeRadioGroup

A group of radio inputs for selecting a single option.

- exports: NativeRadioGroup
- `NativeRadioGroupProps` required: options | optional: defaultValue, value, label, labelProps, labelClassName, inline | extends NativeRadioProps

### NativeSelect

NativeSelect (Props API) A convenience wrapper around `NativeSelectRoot` that renders a label, the native `<select>` element and an error message from a structured `options` array.

- exports: NativeSelect, NativeSelectOptGroup, NativeSelectOption, NativeSelectRoot
- `NativeSelectProps` required: options | optional: label, placeholder, required, isInvalid, errorMessage, inline, labelProps, onValueChange | extends NativeSelectRootProps
- `NativeSelectRootProps` optional: wrapperClassName | 2-branch union, keys merged | extends Omit<React.ComponentProps<'select'>, 'size'>
- data-slot: native-select-wrapper, native-select, native-select-icon, native-select-option, native-select-optgroup

### NavigationMenu

A developer-friendly navigation menu component with support for simple links and dropdown menus.

- exports: NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuListItem, NavigationMenuPositioner, NavigationMenuRoot, NavigationMenuTrigger, NavigationMenuViewport
- `NavigationMenuProps` required: items | optional: listClassName | extends Omit<NavigationMenuPrimitive.Root.Props, 'children'>
- data-slot: navigation-menu, navigation-menu-list, navigation-menu-item, navigation-menu-trigger, navigation-menu-content, navigation-menu-link, navigation-menu-viewport...

### NumberInput

A specialized input component for numeric values with validation options.

- exports: NumberInput
- `NumberInputProps` optional: value, defaultValue, isPositiveInteger, isPositiveFloat, positiveIntegerStartsWithZero, positiveFloatStartsWithZero, onValueChange | 5-branch union, keys merged | extends Omit<InputProps, 'onValueChange' | 'value' | 'defaultValue'>

### Pagination

A controlled pagination component that renders link-based (`<a>` tag) page buttons.

- exports: NextAndPrevPagination, Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious, PaginationRoot, PaginationSizeOption
- `NextAndPrevPaginationProps` required: onPrev, isDisabledNext, isDisabledPrev
- `PaginationLinkProps` required: total, pageSize | optional: isActive, currentPage, pageSize, onPageChange, onPageSizeChange, getPageHref, pageSizeOptions, pageSizeText, showPageSizeOptions, showTotalResults, showOnlyNextAndPrevious, show...
- `PaginationProps` required: total | optional: currentPage, pageSize, onPageChange, onPageSizeChange, getPageHref, pageSizeOptions, pageSizeText, showPageSizeOptions, showTotalResults, showOnlyNextAndPrevious, showOnlyIfTota... | extends React.ComponentProps<'div'>, Omit<UsePaginationParams, 'onChange' | 'page'>
- `PaginationSizeOptionProps` required: setPageSize, isDisabled, options | optional: text
- data-slot: pagination, pagination-content, pagination-item, pagination-link, pagination-ellipsis

### Popover

Displays rich content in a portal, triggered by a button.

- exports: Popover, PopoverAnchor, PopoverContent, PopoverDescription, PopoverHeader, PopoverModalContent, PopoverRoot, PopoverTitle, PopoverTrigger
- `PopoverModalContentProps` required: options | optional: searchPlaceholder, value, onValueChange, commandClassName, commandInputClassName, commandGroupClassName, commandItemClassName, checkIconClassName, filter, filterBy, isMulti, isL... | extends Omit<CommandNoResultFoundProps, 'optionsLength' | 'searchValue'>
- `PopoverProps` required: trigger, content | optional: triggerClassName, contentClassName, triggerProps, contentProps | extends Omit<PopoverPrimitive.Root.Props, 'children'>
- data-slot: popover, popover-trigger, popover-anchor, popover-content, popover-header, popover-title, popover-description

### Progress

Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.

- exports: Progress, ProgressIndicator, ProgressLabel, ProgressRoot, ProgressTrack, ProgressValue
- `ProgressProps` optional: value, max | 2-branch union, keys merged | extends Omit<ProgressPrimitive.Root.Props, 'value'>, VariantProps<typeof progressIndicatorVaria...
- variant `variant`: default, primary, secondary, danger, warning, success, info, dark, accent
- data-slot: progress, progress-track, progress-indicator, progress-label, progress-value

### Questionnaire

A step-by-step questionnaire built on the @shadcn/react questionnaire primitive.

- exports: Questionnaire, QuestionnaireActions, QuestionnaireChoice, QuestionnaireChoiceDescription, QuestionnaireChoices, QuestionnaireDescription, QuestionnaireError, QuestionnaireInput, QuestionnaireItem, QuestionnaireNext, QuestionnairePrevious, QuestionnaireProgress, QuestionnaireSkip, QuestionnaireSubmit, QuestionnaireTitle
- `QuestionnaireProps` optional: questions, showProgress, showActions, labels | extends React.ComponentProps<typeof QuestionnairePrimitive.Root>
- data-slot: questionnaire, questionnaire-progress, questionnaire-item, questionnaire-title, questionnaire-description, questionnaire-choices, questionnaire-choice, quest...

### RadioGroup

- exports: RadioGroup, RadioGroupItem, RadioGroupRoot, RadioGroupRootItem
- `RadioGroupProps` required: options | optional: label, inline, swapRight, labelClassName, variant, required, isInvalid, errorMessage | extends RadioGroupRoot.Props<TValue>
- variant `variant`: primary, secondary, tertiary, destructive, info, success, warning, danger, muted, accent
- data-slot: radio-group, radio-group-item, radio-group-indicator

### Resizable

Resizable Component (Props API) A simplified API over the composition primitives that accepts a flat `panels` array and automatically inserts `ResizableHandle` separators between each panel.

- exports: Resizable, ResizableHandle, ResizablePanel, ResizablePanelGroup
- `ResizableProps` required: panels | optional: withHandle, orientation | 2-branch union, keys merged | extends Omit<GroupProps, 'children'>
- data-slot: resizable-panel-group, resizable-panel, resizable-handle

### ScrollArea

Augments native scroll functionality for custom, cross-browser styling.

- exports: ScrollArea, ScrollBar
- data-slot: scroll-area, scroll-area-viewport, scroll-area-scrollbar, scroll-area-thumb

### Select

- exports: Select, SelectContent, SelectGroup, SelectIcon, SelectItem, SelectLabel, SelectPortal, SelectRoot, SelectScrollDownButton, SelectScrollUpButton, SelectSeparator, SelectTrigger, SelectValue
- `SelectProps` required: options | optional: placeholder, label, labelProps, className, triggerClassName, contentClassName, id, required, isInvalid, onBlur, inline, errorMessage, noOptionsMessage | extends SelectRootProps<TValue, Multiple>
- data-slot: select, select-group, select-value, select-scroll-up-button, select-scroll-down-button, select-trigger, select-content, select-label, select-item, select-sep...

### Separator

Visually or semantically separates content.

- exports: Separator
- data-slot: separator

### Sheet

A slide-out panel that extends from the edge of the screen.

- exports: Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetRoot, SheetTitle, SheetTrigger
- `SheetProps` required: trigger, header | optional: children, footer, side, className, triggerProps, contentProps, headerProps, footerProps, titleProps, descriptionProps, closeProps | 4-branch union, keys merged | extends React.ComponentProps<typeof SheetRoot>
- data-slot: sheet-trigger, sheet-close, sheet-portal, sheet-overlay, sheet-content, sheet-header, sheet-footer, sheet-title, sheet-description

### Sidebar

- exports: Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInput, SidebarInset, SidebarMenu, SidebarMenuAction, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarMenuSkeleton, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, SidebarProvider, SidebarRail, SidebarSeparator, SidebarTrigger
- hooks: useSidebar
- `SidebarContextProps` required: state, open, setOpen, openMobile, setOpenMobile, isMobile, toggleSidebar, onOpenChange | optional: defaultOpen, open, onOpenChange, side, variant, collapsible, asChild, isActive, tooltip, showOnHover, showIcon, size
- variant `size`: default, sm, lg
- variant `variant`: default, outline
- data-slot: sidebar-wrapper, sidebar, sidebar-gap, sidebar-container, sidebar-inner, sidebar-trigger, sidebar-rail, sidebar-inset, sidebar-input, sidebar-header, sidebar...

### SimpleTable

A simplified table component with built-in pagination support.

- exports: SimpleTable
- `DefaultTableRowProps` required: children, row, index, primaryKey, props, columns, rows, accessorKey, title | optional: className, tableRowProps, caption, rowClassName, rowCellClassName, columnClassName, showPagination, paginationProps, emptyTableContent, emptyTableContentClassName, CustomTableRo... | 3-branch union, keys merged
- `SimpleTableProps` required: columns, rows, primaryKey, accessorKey, title | optional: caption, rowClassName, rowCellClassName, columnClassName, className, showPagination, paginationProps, emptyTableContent, emptyTableContentClassName, CustomTableRowComponent, the...

### Skeleton

A placeholder component that displays a loading skeleton while content is being fetched.

- exports: Skeleton, SkeletonContainer
- `SkeletonContainerProps` optional: circle, count, className, isFullWidth, wrapperClassName | extends Omit<HTMLTailwindStyledComponentProps<'div'>, 'as' | 'children'>
- `SkeletonProps` no plain object keys | extends Omit<HTMLTailwindStyledComponentProps<'div'>, 'children'>
- data-slot: skeleton

### Slider

An input where the user selects a value from within a given range.

- exports: Slider
- `SliderProps` optional: variant | extends React.ComponentProps<typeof SliderPrimitive.Root<TValue>>
- data-slot: slider, slider-control, slider-track, slider-range, slider-thumb

### Spinner

An indicator that can be used to show a loading state.

- exports: Spinner
- `SpinnerProps` optional: size | 5-branch union, keys merged | extends HTMLTailwindStyledComponentProps<'svg'>
- data-slot: spinner

### Switch

A toggle switch component for boolean on/off states.

- exports: Switch
- `SwitchProps` 4-branch union, keys merged | extends SwitchPrimitive.Root.Props, VariantProps<typeof switchVariants>
- variant `color`: default, secondary, tertiary, success, warning, destructive, info, danger
- data-slot: switch, switch-thumb

### Table

A set of layered sections of content—known as table—that present data in rows and columns.

- exports: Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow
- `TableProps` no plain object keys | extends BoxProps
- data-slot: table-container, table, table-header, table-body, table-footer, table-row, table-head, table-cell, table-caption

### Tabs

Tabs Component (Props API) A set of layered sections of content—known as tab panels—that are displayed one at a time.

- exports: Tabs, TabsContent, TabsList, TabsRoot, TabsTrigger
- `TabsProps` required: tabs | optional: variant, triggerClassName, contentClassName, tabsListProps, tabsTriggerProps, tabsContentProps, tabListClassName | 2-branch union, keys merged | extends React.ComponentProps<typeof TabsRoot>
- variant `variant`: default, line
- data-slot: tabs, tabs-list, tabs-trigger, tabs-content

### Textarea

A multi-line text input component for longer text content.

- exports: Textarea
- `TextareaProps` optional: isInvalid, label, labelProps, inline, className, wrapperClassName, errorMessage, value, onValueChange | extends BoxPropsWithRef<'textarea'>
- data-slot: textarea

### Toggle

A two-state button that can be either on or off.

- exports: Toggle
- `ToggleProps` no plain object keys | extends TogglePrimitive.Props, VariantProps<typeof toggleVariants>
- variant `size`: default, sm, lg
- variant `variant`: default, outline
- data-slot: toggle

### ToggleGroup

ToggleGroup Component (Props API) A set of two-state buttons that can be toggled on or off.

- exports: ToggleGroup, ToggleGroupItem, ToggleGroupRoot
- `ToggleGroupProps` required: items | optional: label, inline, type, value, defaultValue, onValueChange | 4-branch union, keys merged | extends Omit<React.ComponentProps<typeof ToggleGroupRoot>, 'value' | 'onValueChange' | 'default...
- data-slot: toggle-group, toggle-group-item

### Tooltip

A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.

- exports: Tooltip, TooltipContent, TooltipPortal, TooltipProvider, TooltipRoot, TooltipTrigger
- `TooltipContentProps` optional: open, defaultOpen, onOpenChange, rootProps | 8-branch union, keys merged
- `TooltipProps` optional: open, defaultOpen, onOpenChange, rootProps | 3-branch union, keys merged
- data-slot: tooltip-provider, tooltip, tooltip-trigger, tooltip-content, tooltip-arrow
