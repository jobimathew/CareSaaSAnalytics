export interface Client {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  careNeeds: string;
  visitDuration: number; // minutes
  assignedCaregiver: string;
  status: "active" | "inactive" | "pending";
  lat: number;
  lng: number;
}

export interface Caregiver {
  id: string;
  name: string;
  phone: string;
  email: string;
  availability: string;
  assignedClients: number;
  workingHours: string;
  status: "available" | "on-duty" | "off-duty";
  specialization: string;
  avatar: string;
}

export interface Visit {
  id: string;
  clientName: string;
  clientAddress: string;
  caregiverName: string;
  date: string;
  plannedStart: string;
  plannedEnd: string;
  actualStart?: string;
  actualEnd?: string;
  status: "scheduled" | "in-progress" | "completed" | "missed";
  notes?: string;
}

export const clients: Client[] = [
  { id: "c1", name: "Martha Schmidt", address: "Berliner Str. 45", city: "München", phone: "+49 89 1234567", careNeeds: "Grundpflege, Medikamentengabe", visitDuration: 45, assignedCaregiver: "Anna Weber", status: "active", lat: 48.137, lng: 11.576 },
  { id: "c2", name: "Hans Müller", address: "Hauptstr. 12", city: "München", phone: "+49 89 2345678", careNeeds: "Mobilisation, Wundversorgung", visitDuration: 60, assignedCaregiver: "Thomas Braun", status: "active", lat: 48.142, lng: 11.582 },
  { id: "c3", name: "Erna Fischer", address: "Gartenweg 8", city: "München", phone: "+49 89 3456789", careNeeds: "Betreuung, Gesellschaft", visitDuration: 30, assignedCaregiver: "Anna Weber", status: "active", lat: 48.130, lng: 11.560 },
  { id: "c4", name: "Werner Bauer", address: "Schillerstr. 22", city: "München", phone: "+49 89 4567890", careNeeds: "Grundpflege, Ernährung", visitDuration: 45, assignedCaregiver: "Lisa Hoffmann", status: "active", lat: 48.148, lng: 11.570 },
  { id: "c5", name: "Helga Braun", address: "Mozartstr. 5", city: "München", phone: "+49 89 5678901", careNeeds: "Medikamentengabe", visitDuration: 20, assignedCaregiver: "Thomas Braun", status: "active", lat: 48.135, lng: 11.590 },
  { id: "c6", name: "Karl Zimmermann", address: "Lindenallee 33", city: "München", phone: "+49 89 6789012", careNeeds: "Mobilisation", visitDuration: 40, assignedCaregiver: "Lisa Hoffmann", status: "pending", lat: 48.155, lng: 11.555 },
  { id: "c7", name: "Ingrid Wolff", address: "Rosenstr. 17", city: "München", phone: "+49 89 7890123", careNeeds: "Grundpflege, Betreuung", visitDuration: 50, assignedCaregiver: "Anna Weber", status: "active", lat: 48.125, lng: 11.575 },
  { id: "c8", name: "Friedrich Hartmann", address: "Bahnhofstr. 9", city: "München", phone: "+49 89 8901234", careNeeds: "Wundversorgung", visitDuration: 35, assignedCaregiver: "Thomas Braun", status: "inactive", lat: 48.140, lng: 11.565 },
];

export const caregivers: Caregiver[] = [
  { id: "cg1", name: "Anna Weber", phone: "+49 171 1111111", email: "anna.weber@careroute.de", availability: "Mo-Fr 07:00-16:00", assignedClients: 3, workingHours: "40h/Woche", status: "on-duty", specialization: "Altenpflege", avatar: "AW" },
  { id: "cg2", name: "Thomas Braun", phone: "+49 171 2222222", email: "thomas.braun@careroute.de", availability: "Mo-Fr 08:00-17:00", assignedClients: 3, workingHours: "40h/Woche", status: "on-duty", specialization: "Krankenpflege", avatar: "TB" },
  { id: "cg3", name: "Lisa Hoffmann", phone: "+49 171 3333333", email: "lisa.hoffmann@careroute.de", availability: "Mo-Do 07:00-15:00", assignedClients: 2, workingHours: "32h/Woche", status: "available", specialization: "Betreuung", avatar: "LH" },
  { id: "cg4", name: "Markus Klein", phone: "+49 171 4444444", email: "markus.klein@careroute.de", availability: "Di-Sa 09:00-18:00", assignedClients: 0, workingHours: "40h/Woche", status: "off-duty", specialization: "Altenpflege", avatar: "MK" },
];

export const visits: Visit[] = [
  { id: "v1", clientName: "Martha Schmidt", clientAddress: "Berliner Str. 45", caregiverName: "Anna Weber", date: "2026-03-08", plannedStart: "07:30", plannedEnd: "08:15", actualStart: "07:32", actualEnd: "08:18", status: "completed" },
  { id: "v2", clientName: "Erna Fischer", clientAddress: "Gartenweg 8", caregiverName: "Anna Weber", date: "2026-03-08", plannedStart: "08:30", plannedEnd: "09:00", actualStart: "08:35", status: "in-progress" },
  { id: "v3", clientName: "Ingrid Wolff", clientAddress: "Rosenstr. 17", caregiverName: "Anna Weber", date: "2026-03-08", plannedStart: "09:15", plannedEnd: "10:05", status: "scheduled" },
  { id: "v4", clientName: "Hans Müller", clientAddress: "Hauptstr. 12", caregiverName: "Thomas Braun", date: "2026-03-08", plannedStart: "08:00", plannedEnd: "09:00", actualStart: "08:00", actualEnd: "09:05", status: "completed" },
  { id: "v5", clientName: "Helga Braun", clientAddress: "Mozartstr. 5", caregiverName: "Thomas Braun", date: "2026-03-08", plannedStart: "09:15", plannedEnd: "09:35", status: "scheduled" },
  { id: "v6", clientName: "Friedrich Hartmann", clientAddress: "Bahnhofstr. 9", caregiverName: "Thomas Braun", date: "2026-03-08", plannedStart: "10:00", plannedEnd: "10:35", status: "scheduled" },
  { id: "v7", clientName: "Werner Bauer", clientAddress: "Schillerstr. 22", caregiverName: "Lisa Hoffmann", date: "2026-03-08", plannedStart: "07:00", plannedEnd: "07:45", actualStart: "07:02", actualEnd: "07:50", status: "completed" },
  { id: "v8", clientName: "Karl Zimmermann", clientAddress: "Lindenallee 33", caregiverName: "Lisa Hoffmann", date: "2026-03-08", plannedStart: "08:00", plannedEnd: "08:40", status: "scheduled" },
  { id: "v9", clientName: "Martha Schmidt", clientAddress: "Berliner Str. 45", caregiverName: "Anna Weber", date: "2026-03-09", plannedStart: "07:30", plannedEnd: "08:15", status: "scheduled" },
  { id: "v10", clientName: "Hans Müller", clientAddress: "Hauptstr. 12", caregiverName: "Thomas Braun", date: "2026-03-09", plannedStart: "08:00", plannedEnd: "09:00", status: "scheduled" },
];

export const analyticsData = {
  weeklyWorkload: [
    { day: "Mo", anna: 7.5, thomas: 8, lisa: 7, markus: 0 },
    { day: "Di", anna: 8, thomas: 7.5, lisa: 6.5, markus: 8 },
    { day: "Mi", anna: 7, thomas: 8, lisa: 7, markus: 7.5 },
    { day: "Do", anna: 8, thomas: 7, lisa: 6, markus: 8 },
    { day: "Fr", anna: 7.5, thomas: 8, lisa: 0, markus: 7 },
    { day: "Sa", anna: 0, thomas: 0, lisa: 0, markus: 6 },
  ],
  travelTimePerDay: [
    { day: "Mo", minutes: 85 },
    { day: "Di", minutes: 72 },
    { day: "Mi", minutes: 90 },
    { day: "Do", minutes: 65 },
    { day: "Fr", minutes: 78 },
    { day: "Sa", minutes: 30 },
  ],
  visitCompletion: [
    { month: "Jan", completed: 92, missed: 8 },
    { month: "Feb", completed: 95, missed: 5 },
    { month: "Mär", completed: 88, missed: 12 },
    { month: "Apr", completed: 94, missed: 6 },
    { month: "Mai", completed: 96, missed: 4 },
    { month: "Jun", completed: 91, missed: 9 },
  ],
  punctuality: [
    { name: "Pünktlich (<5 min)", value: 72, color: "hsl(152, 60%, 40%)" },
    { name: "Leicht verspätet (5-15 min)", value: 20, color: "hsl(38, 92%, 50%)" },
    { name: "Verspätet (>15 min)", value: 8, color: "hsl(0, 72%, 51%)" },
  ],
};

export const routeData = {
  caregivers: [
    {
      name: "Anna Weber",
      color: "#0e9aa7",
      stops: [
        { client: "Martha Schmidt", address: "Berliner Str. 45", time: "07:30", lat: 48.137, lng: 11.576, travelMin: 0 },
        { client: "Erna Fischer", address: "Gartenweg 8", time: "08:30", lat: 48.130, lng: 11.560, travelMin: 12 },
        { client: "Ingrid Wolff", address: "Rosenstr. 17", time: "09:15", lat: 48.125, lng: 11.575, travelMin: 8 },
      ],
    },
    {
      name: "Thomas Braun",
      color: "#3b82f6",
      stops: [
        { client: "Hans Müller", address: "Hauptstr. 12", time: "08:00", lat: 48.142, lng: 11.582, travelMin: 0 },
        { client: "Helga Braun", address: "Mozartstr. 5", time: "09:15", lat: 48.135, lng: 11.590, travelMin: 10 },
        { client: "Friedrich Hartmann", address: "Bahnhofstr. 9", time: "10:00", lat: 48.140, lng: 11.565, travelMin: 14 },
      ],
    },
    {
      name: "Lisa Hoffmann",
      color: "#8b5cf6",
      stops: [
        { client: "Werner Bauer", address: "Schillerstr. 22", time: "07:00", lat: 48.148, lng: 11.570, travelMin: 0 },
        { client: "Karl Zimmermann", address: "Lindenallee 33", time: "08:00", lat: 48.155, lng: 11.555, travelMin: 11 },
      ],
    },
  ],
};
