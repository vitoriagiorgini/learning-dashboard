import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { 
  HomeIcon, 
  Package, 
  PanelBottom, 
  Settings2, 
  ShoppingBag, 
  Users,
  LogOut, // Ícone extra caso queira usar no rodapé da barra
  Package2
} from "lucide-react";
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";

export function Sidebar() {
  return (
    <div className="flex w-full flex-col bg-muted/40">
      {/* Barra Lateral Fixa (Desktop - sm:flex) */}
      <aside className="fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r bg-background sm:flex">
        <nav className="flex flex-col items-center gap-4 px-2 py-5">
          <TooltipProvider>
            {/* Logo do Projeto */}
            <Link
              href="#"
              className="flex h-9 w-9 shrink-0 items-center justify-center bg-primary text-primary-foreground rounded-full"
            >
              <Package className="h-4 w-4" />
              <span className="sr-only">Dashboard Avatar</span>
            </Link>

            {/* Item Início com Tooltip */}
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  href="#"
                  className="flex h-9 w-9 shrink-0 items-center justify-center
                  text-muted-foreground transition-colors hover:text-foreground rounded-lg"
                >
                  <HomeIcon className="h-5 w-5" /> {/* Corrigido de Home para HomeIcon */}
                  <span className="sr-only">Início</span>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right">Início</TooltipContent>
            </Tooltip>

            {/* Item Pedidos com Tooltip */}
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  href="#"
                  className="flex h-9 w-9 shrink-0 items-center justify-center text-muted-foreground transition-colors hover:text-foreground rounded-lg"
                >
                  <ShoppingBag className="h-5 w-5" />
                  <span className="sr-only">Pedidos</span>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right">Pedidos</TooltipContent>
            </Tooltip>

            {/* Item Produtos com Tooltip */}
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  href="#"
                  className="flex h-9 w-9 shrink-0 items-center justify-center text-muted-foreground transition-colors hover:text-foreground rounded-lg"
                >
                  <Package className="h-5 w-5" />
                  <span className="sr-only">Produtos</span>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right">Produtos</TooltipContent>
            </Tooltip>

            
            {/* Item Clientes com Tooltip */}
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  href="#"
                  className="flex h-9 w-9 shrink-0 items-center justify-center text-muted-foreground transition-colors hover:text-foreground rounded-lg"
                >
                  <Users className="h-5 w-5" />
                  <span className="sr-only">Clientes</span>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right">Clientes</TooltipContent>
            </Tooltip>

            
            {/* Item Configurações com Tooltip */}
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  href="#"
                  className="flex h-9 w-9 shrink-0 items-center justify-center text-muted-foreground transition-colors hover:text-foreground rounded-lg"
                >
                  <Settings2 className="h-5 w-5" />
                  <span className="sr-only">Configurações</span>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right">Configurações</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </nav>





        <nav className="mt-auto flex flex-col items-center gap-4 px-2 py-5">
            <TooltipProvider>

                {/* Item Configurações com Tooltip */}
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  href="#"
                  className="flex h-9 w-9 shrink-0 items-center justify-center text-muted-foreground transition-colors hover:text-foreground rounded-lg"
                >
                  <LogOut className="h-5 w-5" />
                  <span className="sr-only">Sair</span>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right">Sair</TooltipContent>
            </Tooltip>
            </TooltipProvider>
        </nav>

        

        {/* Link de Configurações na parte inferior da barra fixa */}
            <nav className="mt-auto flex flex-col items-center gap-4 px-2 py-5">
            <TooltipProvider>
                <Tooltip>
                <TooltipTrigger asChild>
                    <Link
                    href="#"
                    className="flex h-9 w-9 shrink-0 items-center justify-center text-muted-foreground transition-colors hover:text-foreground rounded-lg"
                    >
                    <LogOut className="h-5 w-5 text-red-500" />
                    <span className="sr-only">Sair</span>
                    </Link>
                </TooltipTrigger>
                <TooltipContent side="right">Sair</TooltipContent>
                </Tooltip>
            </TooltipProvider>
            </nav>
      </aside>

      {/* Cabeçalho e Menu Mobile (Sheet) */}
      <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
        <header className="sticky top-0 z-30 flex h-14 items-center px-4 border-b bg-background gap-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button size="icon" variant="outline" className="sm:hidden">
                <PanelBottom className="w-5 h-5" />
                <span className="sr-only">Abrir / fechar menu</span>
              </Button>
            </SheetTrigger>

            <SheetContent side="left" className="sm:max-w-xs">
              <nav className="grid gap-6 text-lg font-medium">
                <Link 
                  href="#" 
                  className="flex h-10 w-10 ml-2 bg-primary rounded-full items-center justify-center text-primary-foreground gap-2"
                  prefetch={false}
                >
                  <Package className="h-5 w-5"/>
                  <span className="sr-only">Logo do projeto</span>
                </Link>

                <Link href="#" className="flex items-center gap-4 pl-5 text-muted-foreground hover:text-foreground">
                  <HomeIcon className="h-5 w-5"/>
                  Início
                </Link>

                <Link href="#" className="flex items-center gap-4 pl-5 text-muted-foreground hover:text-foreground">
                  <ShoppingBag className="h-5 w-5"/>
                  Pedidos
                </Link>

                <Link href="#" className="flex items-center gap-4 pl-5 text-muted-foreground hover:text-foreground">
                  <Users className="h-5 w-5"/>
                  Clientes
                </Link>

                <Link href="#" className="flex items-center gap-4 pl-5 text-muted-foreground hover:text-foreground">
                  <Settings2 className="h-5 w-5"/>
                  Configurações
                </Link>
              </nav>
            </SheetContent>
          </Sheet>

          <h1 className="text-lg font-semibold sm:hidden">Menu</h1>
        </header>
      </div>
    </div>
  );
}