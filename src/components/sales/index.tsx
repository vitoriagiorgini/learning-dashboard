import { CircleDollarSign } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

export function Sales() {
  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-bold text-gray-800">
            Últimos clientes
          </CardTitle>
          <CircleDollarSign className="w-4 h-4 text-gray-500" />
        </div>
        <CardDescription>
          Novos clientes nas últimas 24 horas
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-6">
        <article className="flex items-center gap-4 border-b pb-4 last:border-0 last:pb-0">
          <Avatar className="w-10 h-10 border">
            <AvatarImage src="https://github.com/vitoriagiorgini.png" />
            <AvatarFallback>VB</AvatarFallback>
          </Avatar>
          <div className="flex flex-col overflow-hidden">
            <p className="text-sm font-semibold truncate">Vitória Beatriz</p>
            <span className="text-xs text-gray-500 truncate">vibeatrizg@gmail.com</span>
          </div>
        </article>

        <article className="flex items-center gap-4 border-b pb-4 last:border-0 last:pb-0">
          <Avatar className="w-10 h-10 border">
            <AvatarImage src="https://github.com/vitoriagiorgini.png" />
            <AvatarFallback>VB</AvatarFallback>
          </Avatar>
          <div className="flex flex-col overflow-hidden">
            <p className="text-sm font-semibold truncate">Vitória Beatriz</p>
            <span className="text-xs text-gray-500 truncate">vibeatrizg@gmail.com</span>
          </div>
        </article>

        <article className="flex items-center gap-4 border-b pb-4 last:border-0 last:pb-0">
          <Avatar className="w-10 h-10 border">
            <AvatarImage src="https://github.com/vitoriagiorgini.png" />
            <AvatarFallback>VB</AvatarFallback>
          </Avatar>
          <div className="flex flex-col overflow-hidden">
            <p className="text-sm font-semibold truncate">Vitória Beatriz</p>
            <span className="text-xs text-gray-500 truncate">vibeatrizg@gmail.com</span>
          </div>
        </article>
      </CardContent>
    </Card>
  );
}