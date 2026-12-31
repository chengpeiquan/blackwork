# Blackwork component index

## Client components

Import the following named exports from `blackwork`. For static markup, check the [server subset](#server-components) first. [Props and types](./dist/index.d.mts)

### Page layout and typography

`AspectRatio`, `Heading`, `HolyGrailAside`, `HolyGrailContent`, `LayoutFooter`, `LayoutHeader`, `LayoutMain`, `Paragraph`, `ResizableHandle`, `ResizablePanel`, `ResizablePanelGroup`, `RootLayout`, `ScrollArea`, `ScrollBar`, `ScrollToTop`, `Separator`

### Navigation and pagination

`Breadcrumb`, `BreadcrumbEllipsis`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbList`, `BreadcrumbPage`, `BreadcrumbSeparator`, `ExternalLink`, `GeneratedPageType`, `LanguageToggle`, `NavigationMenu`, `NavigationMenuContent`, `NavigationMenuIndicator`, `NavigationMenuItem`, `NavigationMenuLink`, `NavigationMenuList`, `NavigationMenuTrigger`, `NavigationMenuViewport`, `Pagination`, `PaginationContent`, `PaginationEllipsis`, `PaginationItem`, `PaginationLink`, `PaginationNext`, `PaginationPrevious`, `SocialLink`, `SocialLinks`, `generatePages`, `navigationMenuTriggerStyle`

`generatePages` returns pagination data. Match `GeneratedPageType.Previous`, `.Page`, `.Ellipsis` and `.Next` when rendering custom controls.

### Search and feedback

`Empty`, `EmptyContent`, `EmptyDescription`, `EmptyHeader`, `EmptyMedia`, `EmptyTitle`, `Progress`, `QuickSearch`, `QuickSearchDialog`, `QuickSearchEmpty`, `QuickSearchInput`, `QuickSearchItem`, `QuickSearchList`, `QuickSearchTrigger`, `SearchInput`, `Skeleton`, `Spinner`, `Toaster`, `TopProgress`, `toast`, `useKeyword`, `useQuickSearchState`

Mount `Toaster` once for notifications. Use `toast.promise` to follow a task or `toast.dismiss` to close a notification. `QuickSearch` displays a search interface; `SearchInput` supplies just the input.

### Forms and controls

`Button`, `ButtonGroup`, `ButtonGroupSeparator`, `ButtonGroupText`, `Checkbox`, `Combobox`, `ComboboxChip`, `ComboboxChips`, `ComboboxChipsInput`, `ComboboxClear`, `ComboboxCollection`, `ComboboxContent`, `ComboboxEmpty`, `ComboboxGroup`, `ComboboxInput`, `ComboboxItem`, `ComboboxLabel`, `ComboboxList`, `ComboboxSeparator`, `ComboboxTrigger`, `ComboboxValue`, `Field`, `FieldContent`, `FieldDescription`, `FieldError`, `FieldGroup`, `FieldLabel`, `FieldLegend`, `FieldSeparator`, `FieldSet`, `FieldTitle`, `Input`, `InputGroup`, `InputGroupAddon`, `InputGroupButton`, `InputGroupInput`, `InputGroupText`, `InputGroupTextarea`, `Label`, `RadioGroup`, `RadioGroupItem`, `Select`, `SelectContent`, `SelectGroup`, `SelectItem`, `SelectLabel`, `SelectScrollDownButton`, `SelectScrollUpButton`, `SelectSeparator`, `SelectTrigger`, `SelectValue`, `Slider`, `Switch`, `Textarea`, `Toggle`, `ToggleGroup`, `ToggleGroupItem`, `buttonGroupVariants`, `buttonVariants`, `toggleVariants`, `useComboboxAnchor`

### Dialogs and menus

`AlertDialog`, `AlertDialogAction`, `AlertDialogCancel`, `AlertDialogContent`, `AlertDialogDescription`, `AlertDialogFooter`, `AlertDialogHeader`, `AlertDialogOverlay`, `AlertDialogPortal`, `AlertDialogTitle`, `AlertDialogTrigger`, `Dialog`, `DialogClose`, `DialogContent`, `DialogDescription`, `DialogFooter`, `DialogHeader`, `DialogOverlay`, `DialogPortal`, `DialogTitle`, `DialogTrigger`, `DropdownMenu`, `DropdownMenuCheckboxItem`, `DropdownMenuContent`, `DropdownMenuGroup`, `DropdownMenuItem`, `DropdownMenuLabel`, `DropdownMenuPortal`, `DropdownMenuRadioGroup`, `DropdownMenuRadioItem`, `DropdownMenuSeparator`, `DropdownMenuShortcut`, `DropdownMenuSub`, `DropdownMenuSubContent`, `DropdownMenuSubTrigger`, `DropdownMenuTrigger`, `HoverCard`, `HoverCardContent`, `HoverCardTrigger`, `Menubar`, `MenubarCheckboxItem`, `MenubarContent`, `MenubarGroup`, `MenubarItem`, `MenubarLabel`, `MenubarMenu`, `MenubarPortal`, `MenubarRadioGroup`, `MenubarRadioItem`, `MenubarSeparator`, `MenubarShortcut`, `MenubarSub`, `MenubarSubContent`, `MenubarSubTrigger`, `MenubarTrigger`, `Popover`, `PopoverClose`, `PopoverContent`, `PopoverDescription`, `PopoverTitle`, `PopoverTrigger`, `Sheet`, `SheetClose`, `SheetContent`, `SheetDescription`, `SheetFooter`, `SheetHeader`, `SheetOverlay`, `SheetPortal`, `SheetTitle`, `SheetTrigger`, `Tooltip`, `TooltipContent`, `TooltipProvider`, `TooltipTrigger`

### Display and disclosure

`Accordion`, `AccordionContent`, `AccordionItem`, `AccordionTrigger`, `Alert`, `AlertDescription`, `AlertTitle`, `Attachment`, `Avatar`, `AvatarFallback`, `AvatarImage`, `Badge`, `Card`, `CardContent`, `CardDescription`, `CardFooter`, `CardHeader`, `CardTitle`, `Collapsible`, `CollapsibleClosed`, `CollapsibleContent`, `CollapsibleOpened`, `CollapsibleTrigger`, `Item`, `Kbd`, `Table`, `TableBody`, `TableCaption`, `TableCell`, `TableFooter`, `TableHead`, `TableHeader`, `TableRow`, `Tabs`, `TabsContent`, `TabsList`, `TabsTrigger`, `badgeVariants`

### Theme, effects and utilities

`FluidGlass`, `GlassMaterial`, `GlassSurface`, `ThemeProvider`, `ThemeScript`, `ThemeToggle`, `cn`, `defaultStorageKey`, `defaultThemeToggleIconMap`, `defaultThemeToggleOptions`, `defaultThemeToggleValues`, `defaultThemeValue`, `themeScript`, `useIsomorphicLayoutEffect`, `useMediaQuery`, `useTheme`

## Server components

Import from `blackwork/rsc`. [Props and types](./dist/rsc.d.mts) · [Layout example](./README.md#usage)

`Alert`, `AlertDescription`, `AlertTitle`, `Attachment`, `Badge`, `Button`, `Card`, `CardContent`, `CardDescription`, `CardFooter`, `CardHeader`, `CardTitle`, `Empty`, `EmptyContent`, `EmptyDescription`, `EmptyHeader`, `EmptyMedia`, `EmptyTitle`, `Field`, `FieldDescription`, `FieldGroup`, `FieldLabel`, `Input`, `Item`, `Kbd`, `LayoutFooter`, `LayoutMain`, `Skeleton`, `Spinner`, `ThemeScript`, `buttonVariants`

## Form state

Import from `blackwork/form` with `@tanstack/react-form` installed. [Props and types](./dist/form.d.mts) · [Form example](./README.md#usage)

`CheckboxField`, `Field`, `FieldContent`, `FieldDescription`, `FieldError`, `FieldGroup`, `FieldLabel`, `FieldLegend`, `FieldSeparator`, `FieldSet`, `FieldTitle`, `Form`, `TextField`, `TextareaField`, `getFieldInvalid`, `toFieldErrors`, `useAppForm`, `useFieldContext`, `useFormContext`, `withForm`

## Lint plugin

Use the default export of `blackwork/lint` for ESLint or the plugin path for Oxlint. [Rule and options](./README.md#linting-ui-controls) · [Plugin declaration](./dist/lint.d.mts)
