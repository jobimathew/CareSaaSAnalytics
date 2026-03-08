import { useState } from "react";
import { clients, type Client } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Phone, MapPin, Clock, User } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const statusBadge: Record<string, string> = {
  active: "bg-success/10 text-success border-success/20",
  inactive: "bg-muted text-muted-foreground border-border",
  pending: "bg-warning/10 text-warning border-warning/20",
};

const statusLabel: Record<string, string> = {
  active: "Aktiv",
  inactive: "Inaktiv",
  pending: "Ausstehend",
};

export default function Clients() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Client | null>(null);
  const filtered = clients.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.address.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Klient suchen..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8"
          />
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="gradient-primary text-primary-foreground">
              <Plus className="h-4 w-4 mr-2" /> Klient hinzufügen
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Neuen Klienten anlegen</DialogTitle>
            </DialogHeader>
            <div className="space-y-3 pt-2">
              <div><Label>Name</Label><Input placeholder="Vor- und Nachname" /></div>
              <div><Label>Adresse</Label><Input placeholder="Straße und Hausnummer" /></div>
              <div><Label>Stadt</Label><Input placeholder="Stadt" /></div>
              <div><Label>Telefon</Label><Input placeholder="+49..." /></div>
              <div><Label>Pflegebedarf</Label><Textarea placeholder="Beschreibung der Pflegeleistungen" /></div>
              <div><Label>Besuchsdauer (Min.)</Label><Input type="number" placeholder="45" /></div>
              <Button className="w-full gradient-primary text-primary-foreground">Speichern</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((client) => (
          <Card key={client.id} className="hover:shadow-md transition-shadow cursor-pointer animate-fade-in" onClick={() => setSelected(client)}>
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <CardTitle className="text-base">{client.name}</CardTitle>
                <Badge variant="outline" className={statusBadge[client.status]}>{statusLabel[client.status]}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 shrink-0" />{client.address}, {client.city}
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-3.5 w-3.5 shrink-0" />{client.phone}
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-3.5 w-3.5 shrink-0" />{client.visitDuration} Min. Besuch
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <User className="h-3.5 w-3.5 shrink-0" />{client.assignedCaregiver}
              </div>
              <p className="text-xs text-muted-foreground pt-1 border-t">{client.careNeeds}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {selected && (
        <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{selected.name}</DialogTitle>
            </DialogHeader>
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div><p className="text-muted-foreground text-xs">Adresse</p><p className="font-medium">{selected.address}, {selected.city}</p></div>
                <div><p className="text-muted-foreground text-xs">Telefon</p><p className="font-medium">{selected.phone}</p></div>
                <div><p className="text-muted-foreground text-xs">Besuchsdauer</p><p className="font-medium">{selected.visitDuration} Min.</p></div>
                <div><p className="text-muted-foreground text-xs">Pflegekraft</p><p className="font-medium">{selected.assignedCaregiver}</p></div>
              </div>
              <div><p className="text-muted-foreground text-xs">Pflegebedarf</p><p className="font-medium">{selected.careNeeds}</p></div>
              <div className="flex gap-2 pt-2">
                <Button variant="outline" className="flex-1">Bearbeiten</Button>
                <Button className="flex-1 gradient-primary text-primary-foreground">Besuch planen</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
