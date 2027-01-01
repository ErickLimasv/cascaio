import * as React from "react"
import { cn } from "cn"

function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div
      data-slot="table-container"
      className="relative w-full overflow-x-auto"
    >
      <table
        data-slot="table"
        className={cn("w-full @max-[850px]:block caption-bottom text-sm", className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("@max-[850px]:sr-only [&_tr]:border-b", className)}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("@max-[850px]:block [&_tr:last-child]:border-b-0", className)}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
        className
      )}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b @max-[850px]:relative @max-[850px]:grid @max-[850px]:grid-cols-2 @max-[850px]:gap-3.5 @max-[850px]:border-t @max-[850px]:border-b-0 @max-[850px]:py-4.5 transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted",
        className
      )}
      {...props}
    />
  )
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "px-3 py-3.5 text-left align-middle text-xs font-[550] tracking-[.045em] whitespace-nowrap uppercase text-[#a2adc9] [&:has([role=checkbox])]:pr-0",
        className
      )}
      {...props}
    />
  )
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "px-3 py-3.5 text-left align-middle whitespace-nowrap first:max-w-[280px] first:text-sm first:font-[550] first:wrap-anywhere first:whitespace-normal first:text-[#e8f1ee] first:capitalize last:w-11.5 [&_button]:text-[#afc1be] [&_[data-slot=badge]]:rounded-lg [&_[data-slot=badge]]:px-2.5 [&_[data-slot=badge]]:py-1.5",
        "@max-[850px]:min-w-0 @max-[850px]:p-0 @max-[850px]:wrap-anywhere @max-[850px]:whitespace-normal @max-[850px]:first:col-span-full @max-[850px]:first:max-w-none @max-[850px]:first:py-1.5 @max-[850px]:first:pr-10 @max-[850px]:first:text-base @max-[850px]:last:absolute @max-[850px]:last:top-4 @max-[850px]:last:right-0 @max-[850px]:last:w-auto",
        "@max-[850px]:before:mb-1 @max-[850px]:before:block @max-[850px]:before:text-xs @max-[850px]:before:normal-case @max-[850px]:before:text-[#a2adc9] @max-[850px]:before:content-[attr(data-label)] first:before:hidden last:before:hidden [&:has([role=checkbox])]:pr-0",
        className
      )}
      {...props}
    />
  )
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-4 text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}
