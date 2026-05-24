import { type ReactNode } from "react";
import { AppSidebar } from "@/components/app-sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export default function Dashboard({
  children,
  breadcrumbItems,
}: {
  children: ReactNode;
  breadcrumbItems: Array<{ name: string; link: string }>;
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
            <Breadcrumb>
              <BreadcrumbList>
                {breadcrumbItems &&
                  breadcrumbItems.map((item, index) => {
                    if (index !== breadcrumbItems.length - 1) {
                      return (
                        <div key={index} className="flex items-center gap-2">
                          <BreadcrumbItem className="hidden md:block">
                            <BreadcrumbLink href={item.link}>
                              {item.name}
                            </BreadcrumbLink>
                          </BreadcrumbItem>
                          <span>/</span>
                        </div>
                      );
                    } else {
                      return (
                        <div key={index}>
                          <BreadcrumbItem>
                            <BreadcrumbPage>{item.name}</BreadcrumbPage>
                          </BreadcrumbItem>
                        </div>
                      );
                    }
                  })}
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
