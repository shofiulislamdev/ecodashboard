
import { Input } from "./components/ui/input"
import { SidebarProvider, SidebarTrigger } from "./components/ui/sidebar"
import { AppSidebar } from "./components/app-sidebar"

"use client"
import { Bar, BarChart } from "recharts"
import { ChartContainer } from "./components/ui/chart"

const chartData = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
]
const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "#2563eb",
  },
  mobile: {
    label: "Mobile",
    color: "#60a5fa",
  },
}



import { ArrowUpIcon } from "lucide-react"
import { Button } from "./components/ui/button"





function App() {


  return (
    <>
      <Input placeholder="Enter text" />

      <SidebarProvider>
        <AppSidebar />
        <main>
          <SidebarTrigger />
          ndvkdjkv
        </main>
      </SidebarProvider>

      <div>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
          <BarChart accessibilityLayer data={chartData}>
            <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
            <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
          </BarChart>
        </ChartContainer>
      </div>

      <div>
        <div className="flex flex-wrap items-center gap-2 md:flex-row">
          <Button variant="outline">Button</Button>
          <Button variant="outline" size="icon" aria-label="Submit">
            <ArrowUpIcon />
          </Button>
        </div>
      </div>

      <div>
        
      </div>
    </>
  )
}

export default App
