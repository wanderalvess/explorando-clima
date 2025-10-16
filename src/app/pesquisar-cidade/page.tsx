"use client";

import { useState } from "react";
import { PageLayout } from "@/components/page-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search } from "lucide-react";

export default function PesquisarCidadePage() {
  const [city, setCity] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui viria a lógica para buscar a cidade numa API de clima
    // Por enquanto, vamos apenas exibir o nome da cidade pesquisada.
    alert(`Buscando dados para: ${city}`);
  };

  return (
    <PageLayout
      title="Pesquisar Cidade"
      description="Encontre a previsão do tempo para qualquer cidade."
    >
      <Card>
        <CardHeader>
          <CardTitle>Buscar Previsão do Tempo</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
            <Input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Digite o nome da cidade"
              className="flex-grow"
            />
            <Button type="submit" className="flex items-center gap-2">
              <Search className="h-4 w-4" />
              Buscar
            </Button>
          </form>
        </CardContent>
      </Card>
    </PageLayout>
  );
}
