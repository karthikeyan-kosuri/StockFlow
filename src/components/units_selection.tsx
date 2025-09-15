"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export function PopoverUnits() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" className="justify-start text-muted-foreground font-normal">Set Units</Button>
      </PopoverTrigger>
      <PopoverContent className="w-96">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Units</h4>
            <p className="text-sm text-muted-foreground">
              Define packaging, quantity, and metric units for stock.
            </p>
          </div>

          <div className="grid gap-3">
            {/* Packaging Units */}
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="packaging">Packaging Units</Label>
              <Input
                id="packaging"
                placeholder="e.g. Carton, Box"
                className="col-span-2 h-8"
              />
            </div>

            {/* Pieces Per Unit */}
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="pieces">Pieces / Unit</Label>
              <Input
                id="pieces"
                type="number"
                placeholder="e.g. 12"
                className="col-span-2 h-8"
              />
            </div>

            {/* Metric Units */}
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="metric">Metric Units</Label>
              <Input
                id="metric"
                placeholder="e.g. kg, L, pcs"
                className="col-span-2 h-8"
              />
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
