// ===== ENUMS & TYPES =====

export type CareLevel = "Pflegegrad 1" | "Pflegegrad 2" | "Pflegegrad 3" | "Pflegegrad 4" | "Pflegegrad 5" | "Keine";

export type ServiceCategory =
  | "Gesellschaft" | "Hausarbeit" | "Körperpflege" | "Fensterreinigung"
  | "Gartenarbeit" | "Besorgungen" | "Mobilitätshilfe" | "Begleitdienst"
  | "Kochen" | "Wäsche";

export type District = "Schwabing" | "Sendling" | "Pasing" | "Bogenhausen" | "Neuhausen" | "Haidhausen";

export type BerlinDistrict = "Pankow" | "Mitte" | "Steglitz-Zehlendorf" | "Charlottenburg-Wilmersdorf" | "Friedrichshain-Kreuzberg" | "Tempelhof-Schöneberg" | "Neukölln" | "Lichtenberg" | "Treptow-Köpenick" | "Reinickendorf" | "Marzahn-Hellersdorf" | "Spandau";

export type ChurnReason =
  | "Inaktivität" | "Budgeterschöpfung" | "Unzufriedenheit" | "Terminkonflikt"
  | "Pflegekraft-Mismatch" | "Saisonende" | "Umzug" | "Finanzierungsablehnung" | "Verstorben";

export type ReferralSource = "Arztempfehlung" | "Krankenkasse" | "Familie" | "Online" | "Mundpropaganda" | "Pflegestützpunkt";

// ===== BERLIN DISTRICT DEMOGRAPHICS =====
export interface BerlinDistrictDemographics {
  district: BerlinDistrict;
  populationTotal: number;
  age65Plus: number;
  age75Plus: number;
  widowedPopulation: number;
  averageAge: number;
  activeClients: number; // simulated internal data
}

export const berlinDistrictDemographics: BerlinDistrictDemographics[] = [
  { district: "Pankow", populationTotal: 420000, age65Plus: 82000, age75Plus: 41000, widowedPopulation: 14500, averageAge: 44.5, activeClients: 28 },
  { district: "Mitte", populationTotal: 385000, age65Plus: 64000, age75Plus: 32000, widowedPopulation: 12000, averageAge: 42.1, activeClients: 42 },
  { district: "Steglitz-Zehlendorf", populationTotal: 310000, age65Plus: 71000, age75Plus: 38000, widowedPopulation: 15000, averageAge: 46.3, activeClients: 35 },
  { district: "Charlottenburg-Wilmersdorf", populationTotal: 340000, age65Plus: 76000, age75Plus: 36000, widowedPopulation: 14800, averageAge: 45.8, activeClients: 31 },
  { district: "Friedrichshain-Kreuzberg", populationTotal: 290000, age65Plus: 38000, age75Plus: 18000, widowedPopulation: 8200, averageAge: 38.2, activeClients: 18 },
  { district: "Tempelhof-Schöneberg", populationTotal: 350000, age65Plus: 68000, age75Plus: 34000, widowedPopulation: 13500, averageAge: 44.9, activeClients: 24 },
  { district: "Neukölln", populationTotal: 330000, age65Plus: 52000, age75Plus: 26000, widowedPopulation: 10800, averageAge: 40.7, activeClients: 15 },
  { district: "Lichtenberg", populationTotal: 300000, age65Plus: 58000, age75Plus: 29000, widowedPopulation: 11200, averageAge: 43.1, activeClients: 12 },
  { district: "Treptow-Köpenick", populationTotal: 275000, age65Plus: 56000, age75Plus: 28000, widowedPopulation: 10500, averageAge: 45.2, activeClients: 8 },
  { district: "Reinickendorf", populationTotal: 265000, age65Plus: 54000, age75Plus: 27000, widowedPopulation: 10200, averageAge: 44.8, activeClients: 11 },
  { district: "Marzahn-Hellersdorf", populationTotal: 270000, age65Plus: 48000, age75Plus: 24000, widowedPopulation: 9500, averageAge: 42.9, activeClients: 6 },
  { district: "Spandau", populationTotal: 245000, age65Plus: 51000, age75Plus: 25000, widowedPopulation: 9800, averageAge: 44.1, activeClients: 9 },
];

// ===== MARKET INTELLIGENCE FUNCTIONS =====
export interface MarketPenetration {
  district: BerlinDistrict;
  seniorPopulation: number;
  activeClients: number;
  penetrationPercent: number;
}

export interface DistrictOpportunity {
  district: BerlinDistrict;
  seniorPopulation: number;
  activeClients: number;
  penetrationPercent: number;
  opportunityScore: number;
  insight: string;
  demographicPressure: number;
}

export function calculateMarketPenetration(): MarketPenetration[] {
  return berlinDistrictDemographics.map(d => ({
    district: d.district,
    seniorPopulation: d.age65Plus,
    activeClients: d.activeClients,
    penetrationPercent: Math.round((d.activeClients / d.age65Plus) * 10000) / 100, // as percentage with 2 decimals
  }));
}

export function calculateDistrictOpportunities(): DistrictOpportunity[] {
  const allDemographics = berlinDistrictDemographics;
  const maxSeniors = Math.max(...allDemographics.map(d => d.age65Plus));
  const maxPenetration = Math.max(...allDemographics.map(d => d.activeClients / d.age65Plus));
  
  return allDemographics.map(d => {
    const penetration = d.activeClients / d.age65Plus;
    const demographicPressure = d.age65Plus / d.populationTotal;
    
    // Normalize factors (0-1)
    const seniorDensity = d.age65Plus / maxSeniors;
    const lowPenetration = 1 - (penetration / maxPenetration);
    const predictedGrowth = demographicPressure * 1.2; // simulated growth factor
    
    // Opportunity score formula
    const opportunityScore = Math.round(
      (0.40 * seniorDensity + 0.35 * lowPenetration + 0.25 * predictedGrowth) * 100
    );
    
    // Generate insight
    let insight = "";
    if (lowPenetration > 0.7 && seniorDensity > 0.5) {
      insight = `High expansion opportunity: large senior population with low service penetration`;
    } else if (lowPenetration > 0.5) {
      insight = `Growth potential: underserved relative to senior population`;
    } else if (seniorDensity > 0.7) {
      insight = `Maintain presence: high senior density, good current coverage`;
    } else {
      insight = `Moderate opportunity: balanced market position`;
    }
    
    return {
      district: d.district,
      seniorPopulation: d.age65Plus,
      activeClients: d.activeClients,
      penetrationPercent: Math.round(penetration * 10000) / 100,
      opportunityScore,
      insight,
      demographicPressure: Math.round(demographicPressure * 100),
    };
  }).sort((a, b) => b.opportunityScore - a.opportunityScore);
}

export interface Client {
  id: string;
  name: string;
  address: string;
  city: string;
  district: District;
  phone: string;
  careNeeds: string;
  careLevel: CareLevel;
  visitDuration: number;
  assignedCaregiver: string;
  status: "active" | "inactive" | "pending" | "churned";
  lat: number;
  lng: number;
  firstServiceDate: string;
  lastServiceDate: string;
  totalVisits: number;
  visitFrequency: number; // per month
  referralSource: ReferralSource;
  isReferred: boolean;
  approvedBudget: number;
  usedBudget: number;
  rejectedAmount: number;
  servicesUsed: ServiceCategory[];
  churnRisk: number; // 0-100
  churnReason?: ChurnReason;
  satisfactionScore: number; // 1-5
  seasonalServices: { category: ServiceCategory; months: number[] }[];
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
  district: District;
  districts: District[];
  totalVisits: number;
  completionRate: number;
  punctualityRate: number;
  satisfactionScore: number;
  avgTravelDistance: number;
  missedVisits: number;
  avgWorkingHours: number;
  overtimeHours: number;
  utilizationPercent: number;
  trainingCompletion: number;
  avgLateness: number;
  avgVisitDuration: number;
  scheduleAdherence: number;
  riskFlags: string[];
  shiftPattern: string;
  skills: ServiceCategory[];
}

export interface Visit {
  id: string;
  clientId: string;
  clientName: string;
  clientAddress: string;
  caregiverId: string;
  caregiverName: string;
  date: string;
  plannedStart: string;
  plannedEnd: string;
  actualStart?: string;
  actualEnd?: string;
  status: "scheduled" | "in-progress" | "completed" | "missed";
  notes?: string;
  serviceCategory: ServiceCategory;
  district: District;
}

export interface FundingUtilization {
  month: string;
  approved: number;
  used: number;
  rejected: number;
  remaining: number;
}

// ===== DISTRICTS =====
export const districts: District[] = ["Schwabing", "Sendling", "Pasing", "Bogenhausen", "Neuhausen", "Haidhausen"];

export const serviceCategories: ServiceCategory[] = [
  "Gesellschaft", "Hausarbeit", "Körperpflege", "Fensterreinigung",
  "Gartenarbeit", "Besorgungen", "Mobilitätshilfe", "Begleitdienst", "Kochen", "Wäsche",
];

// ===== CLIENTS (expanded) =====
export const clients: Client[] = [
  {
    id: "c1", name: "Martha Schmidt", address: "Berliner Str. 45", city: "München", district: "Schwabing",
    phone: "+49 89 1234567", careNeeds: "Grundpflege, Medikamentengabe", careLevel: "Pflegegrad 3",
    visitDuration: 45, assignedCaregiver: "Anna Weber", status: "active", lat: 48.137, lng: 11.576,
    firstServiceDate: "2024-03-15", lastServiceDate: "2026-03-08", totalVisits: 186,
    visitFrequency: 8, referralSource: "Arztempfehlung", isReferred: true,
    approvedBudget: 18000, usedBudget: 14200, rejectedAmount: 350,
    servicesUsed: ["Körperpflege", "Hausarbeit", "Besorgungen", "Gesellschaft"],
    churnRisk: 8, satisfactionScore: 4.7,
    seasonalServices: [{ category: "Gartenarbeit", months: [4, 5, 6, 7, 8] }, { category: "Fensterreinigung", months: [3, 6, 9] }],
  },
  {
    id: "c2", name: "Hans Müller", address: "Hauptstr. 12", city: "München", district: "Sendling",
    phone: "+49 89 2345678", careNeeds: "Mobilisation, Wundversorgung", careLevel: "Pflegegrad 4",
    visitDuration: 60, assignedCaregiver: "Thomas Braun", status: "active", lat: 48.142, lng: 11.582,
    firstServiceDate: "2024-06-01", lastServiceDate: "2026-03-07", totalVisits: 142,
    visitFrequency: 6, referralSource: "Krankenkasse", isReferred: true,
    approvedBudget: 24000, usedBudget: 19800, rejectedAmount: 1200,
    servicesUsed: ["Körperpflege", "Mobilitätshilfe", "Kochen"],
    churnRisk: 15, satisfactionScore: 4.3,
    seasonalServices: [{ category: "Fensterreinigung", months: [5, 9] }],
  },
  {
    id: "c3", name: "Erna Fischer", address: "Gartenweg 8", city: "München", district: "Pasing",
    phone: "+49 89 3456789", careNeeds: "Betreuung, Gesellschaft", careLevel: "Pflegegrad 1",
    visitDuration: 30, assignedCaregiver: "Anna Weber", status: "active", lat: 48.130, lng: 11.560,
    firstServiceDate: "2025-01-10", lastServiceDate: "2026-03-08", totalVisits: 52,
    visitFrequency: 4, referralSource: "Familie", isReferred: false,
    approvedBudget: 6000, usedBudget: 3900, rejectedAmount: 0,
    servicesUsed: ["Gesellschaft", "Begleitdienst"],
    churnRisk: 22, satisfactionScore: 4.9,
    seasonalServices: [{ category: "Gartenarbeit", months: [4, 5, 6, 7, 8, 9] }],
  },
  {
    id: "c4", name: "Werner Bauer", address: "Schillerstr. 22", city: "München", district: "Bogenhausen",
    phone: "+49 89 4567890", careNeeds: "Grundpflege, Ernährung", careLevel: "Pflegegrad 3",
    visitDuration: 45, assignedCaregiver: "Lisa Hoffmann", status: "active", lat: 48.148, lng: 11.570,
    firstServiceDate: "2024-09-01", lastServiceDate: "2026-03-06", totalVisits: 108,
    visitFrequency: 6, referralSource: "Pflegestützpunkt", isReferred: true,
    approvedBudget: 15000, usedBudget: 11400, rejectedAmount: 600,
    servicesUsed: ["Körperpflege", "Kochen", "Hausarbeit", "Wäsche"],
    churnRisk: 12, satisfactionScore: 4.5,
    seasonalServices: [{ category: "Fensterreinigung", months: [4, 8] }],
  },
  {
    id: "c5", name: "Helga Braun", address: "Mozartstr. 5", city: "München", district: "Neuhausen",
    phone: "+49 89 5678901", careNeeds: "Medikamentengabe", careLevel: "Pflegegrad 2",
    visitDuration: 20, assignedCaregiver: "Thomas Braun", status: "active", lat: 48.135, lng: 11.590,
    firstServiceDate: "2025-06-15", lastServiceDate: "2026-03-08", totalVisits: 34,
    visitFrequency: 4, referralSource: "Online", isReferred: false,
    approvedBudget: 8000, usedBudget: 3200, rejectedAmount: 200,
    servicesUsed: ["Körperpflege", "Besorgungen"],
    churnRisk: 35, satisfactionScore: 3.8,
    seasonalServices: [],
  },
  {
    id: "c6", name: "Karl Zimmermann", address: "Lindenallee 33", city: "München", district: "Haidhausen",
    phone: "+49 89 6789012", careNeeds: "Mobilisation", careLevel: "Pflegegrad 2",
    visitDuration: 40, assignedCaregiver: "Lisa Hoffmann", status: "pending", lat: 48.155, lng: 11.555,
    firstServiceDate: "2026-02-01", lastServiceDate: "2026-03-05", totalVisits: 8,
    visitFrequency: 2, referralSource: "Mundpropaganda", isReferred: true,
    approvedBudget: 10000, usedBudget: 1600, rejectedAmount: 0,
    servicesUsed: ["Mobilitätshilfe"],
    churnRisk: 45, satisfactionScore: 4.0,
    seasonalServices: [{ category: "Gartenarbeit", months: [5, 6, 7, 8] }],
  },
  {
    id: "c7", name: "Ingrid Wolff", address: "Rosenstr. 17", city: "München", district: "Schwabing",
    phone: "+49 89 7890123", careNeeds: "Grundpflege, Betreuung", careLevel: "Pflegegrad 3",
    visitDuration: 50, assignedCaregiver: "Anna Weber", status: "active", lat: 48.125, lng: 11.575,
    firstServiceDate: "2024-01-05", lastServiceDate: "2026-03-08", totalVisits: 210,
    visitFrequency: 8, referralSource: "Arztempfehlung", isReferred: true,
    approvedBudget: 20000, usedBudget: 17600, rejectedAmount: 800,
    servicesUsed: ["Körperpflege", "Gesellschaft", "Hausarbeit", "Kochen", "Wäsche"],
    churnRisk: 5, satisfactionScore: 4.8,
    seasonalServices: [{ category: "Gartenarbeit", months: [4, 5, 6, 7, 8, 9] }, { category: "Fensterreinigung", months: [4, 7, 10] }],
  },
  {
    id: "c8", name: "Friedrich Hartmann", address: "Bahnhofstr. 9", city: "München", district: "Sendling",
    phone: "+49 89 8901234", careNeeds: "Wundversorgung", careLevel: "Pflegegrad 4",
    visitDuration: 35, assignedCaregiver: "Thomas Braun", status: "inactive", lat: 48.140, lng: 11.565,
    firstServiceDate: "2024-11-01", lastServiceDate: "2025-12-15", totalVisits: 48,
    visitFrequency: 0, referralSource: "Krankenkasse", isReferred: true,
    approvedBudget: 22000, usedBudget: 9800, rejectedAmount: 2200,
    servicesUsed: ["Körperpflege", "Mobilitätshilfe"],
    churnRisk: 85, churnReason: "Budgeterschöpfung", satisfactionScore: 3.2,
    seasonalServices: [],
  },
  {
    id: "c9", name: "Gertrud Lehmann", address: "Leopoldstr. 88", city: "München", district: "Schwabing",
    phone: "+49 89 1112233", careNeeds: "Gesellschaft, Begleitung", careLevel: "Pflegegrad 1",
    visitDuration: 60, assignedCaregiver: "Lisa Hoffmann", status: "active", lat: 48.160, lng: 11.585,
    firstServiceDate: "2025-04-01", lastServiceDate: "2026-03-04", totalVisits: 40,
    visitFrequency: 3, referralSource: "Mundpropaganda", isReferred: true,
    approvedBudget: 5000, usedBudget: 3800, rejectedAmount: 0,
    servicesUsed: ["Gesellschaft", "Begleitdienst", "Besorgungen"],
    churnRisk: 28, satisfactionScore: 4.4,
    seasonalServices: [{ category: "Gartenarbeit", months: [5, 6, 7] }],
  },
  {
    id: "c10", name: "Wilhelm Krause", address: "Nymphenburger Str. 12", city: "München", district: "Neuhausen",
    phone: "+49 89 2223344", careNeeds: "Hausarbeit, Kochen", careLevel: "Pflegegrad 2",
    visitDuration: 90, assignedCaregiver: "Anna Weber", status: "active", lat: 48.152, lng: 11.540,
    firstServiceDate: "2025-07-01", lastServiceDate: "2026-03-07", totalVisits: 28,
    visitFrequency: 3, referralSource: "Pflegestützpunkt", isReferred: true,
    approvedBudget: 12000, usedBudget: 5600, rejectedAmount: 400,
    servicesUsed: ["Hausarbeit", "Kochen", "Wäsche", "Besorgungen"],
    churnRisk: 18, satisfactionScore: 4.6,
    seasonalServices: [{ category: "Fensterreinigung", months: [4, 9] }, { category: "Gartenarbeit", months: [5, 6, 7, 8] }],
  },
  {
    id: "c11", name: "Elfriede Vogel", address: "Prinzregentenstr. 45", city: "München", district: "Bogenhausen",
    phone: "+49 89 3334455", careNeeds: "Körperpflege, Mobilisation", careLevel: "Pflegegrad 5",
    visitDuration: 75, assignedCaregiver: "Thomas Braun", status: "active", lat: 48.145, lng: 11.600,
    firstServiceDate: "2023-11-01", lastServiceDate: "2026-03-08", totalVisits: 320,
    visitFrequency: 12, referralSource: "Arztempfehlung", isReferred: true,
    approvedBudget: 36000, usedBudget: 32400, rejectedAmount: 1800,
    servicesUsed: ["Körperpflege", "Mobilitätshilfe", "Kochen", "Hausarbeit", "Wäsche", "Gesellschaft"],
    churnRisk: 3, satisfactionScore: 4.9,
    seasonalServices: [],
  },
  {
    id: "c12", name: "Rudi Schwarz", address: "Trogerstr. 21", city: "München", district: "Haidhausen",
    phone: "+49 89 4445566", careNeeds: "Begleitung, Besorgungen", careLevel: "Keine",
    visitDuration: 40, assignedCaregiver: "Lisa Hoffmann", status: "churned", lat: 48.133, lng: 11.598,
    firstServiceDate: "2025-05-01", lastServiceDate: "2025-09-30", totalVisits: 15,
    visitFrequency: 0, referralSource: "Online", isReferred: false,
    approvedBudget: 0, usedBudget: 0, rejectedAmount: 0,
    servicesUsed: ["Begleitdienst", "Besorgungen"],
    churnRisk: 100, churnReason: "Saisonende", satisfactionScore: 3.5,
    seasonalServices: [{ category: "Gartenarbeit", months: [5, 6, 7, 8, 9] }],
  },
  {
    id: "c13", name: "Anneliese Richter", address: "Wörthstr. 10", city: "München", district: "Haidhausen",
    phone: "+49 89 5556677", careNeeds: "Gesellschaft", careLevel: "Pflegegrad 1",
    visitDuration: 30, assignedCaregiver: "Anna Weber", status: "churned", lat: 48.131, lng: 11.592,
    firstServiceDate: "2025-01-10", lastServiceDate: "2025-08-20", totalVisits: 22,
    visitFrequency: 0, referralSource: "Familie", isReferred: false,
    approvedBudget: 4000, usedBudget: 2200, rejectedAmount: 800,
    servicesUsed: ["Gesellschaft"],
    churnRisk: 100, churnReason: "Unzufriedenheit", satisfactionScore: 2.8,
    seasonalServices: [],
  },
  {
    id: "c14", name: "Otto Meier", address: "Goethestr. 7", city: "München", district: "Sendling",
    phone: "+49 89 6667788", careNeeds: "Hausarbeit", careLevel: "Pflegegrad 2",
    visitDuration: 45, assignedCaregiver: "Thomas Braun", status: "churned", lat: 48.128, lng: 11.558,
    firstServiceDate: "2024-10-01", lastServiceDate: "2025-11-30", totalVisits: 38,
    visitFrequency: 0, referralSource: "Krankenkasse", isReferred: true,
    approvedBudget: 9000, usedBudget: 7600, rejectedAmount: 0,
    servicesUsed: ["Hausarbeit", "Kochen"],
    churnRisk: 100, churnReason: "Umzug", satisfactionScore: 4.1,
    seasonalServices: [],
  },
  {
    id: "c15", name: "Lieselotte Werner", address: "Agnesstr. 30", city: "München", district: "Schwabing",
    phone: "+49 89 7778899", careNeeds: "Körperpflege, Hausarbeit", careLevel: "Pflegegrad 3",
    visitDuration: 55, assignedCaregiver: "Lisa Hoffmann", status: "active", lat: 48.158, lng: 11.578,
    firstServiceDate: "2024-07-01", lastServiceDate: "2026-03-06", totalVisits: 95,
    visitFrequency: 5, referralSource: "Arztempfehlung", isReferred: true,
    approvedBudget: 16000, usedBudget: 12800, rejectedAmount: 450,
    servicesUsed: ["Körperpflege", "Hausarbeit", "Wäsche"],
    churnRisk: 42, satisfactionScore: 3.9,
    seasonalServices: [{ category: "Fensterreinigung", months: [3, 7, 11] }],
  },
];

// ===== CAREGIVERS (expanded) =====
export const caregivers: Caregiver[] = [
  {
    id: "cg1", name: "Anna Weber", phone: "+49 171 1111111", email: "anna.weber@careroute.de",
    availability: "Mo-Fr 07:00-16:00", assignedClients: 5, workingHours: "40h/Woche",
    status: "on-duty", specialization: "Altenpflege", avatar: "AW",
    district: "Schwabing", districts: ["Schwabing", "Neuhausen", "Pasing"],
    totalVisits: 1240, completionRate: 97, punctualityRate: 94, satisfactionScore: 4.7,
    avgTravelDistance: 4.2, missedVisits: 12, avgWorkingHours: 38.5, overtimeHours: 3.2,
    utilizationPercent: 88, trainingCompletion: 92, avgLateness: 3.1, avgVisitDuration: 42,
    scheduleAdherence: 95, riskFlags: [],
    shiftPattern: "Frühschicht", skills: ["Körperpflege", "Hausarbeit", "Gesellschaft", "Kochen", "Gartenarbeit"],
  },
  {
    id: "cg2", name: "Thomas Braun", phone: "+49 171 2222222", email: "thomas.braun@careroute.de",
    availability: "Mo-Fr 08:00-17:00", assignedClients: 4, workingHours: "40h/Woche",
    status: "on-duty", specialization: "Krankenpflege", avatar: "TB",
    district: "Sendling", districts: ["Sendling", "Haidhausen", "Bogenhausen"],
    totalVisits: 980, completionRate: 94, punctualityRate: 88, satisfactionScore: 4.3,
    avgTravelDistance: 5.8, missedVisits: 22, avgWorkingHours: 41.2, overtimeHours: 5.5,
    utilizationPercent: 92, trainingCompletion: 85, avgLateness: 5.4, avgVisitDuration: 48,
    scheduleAdherence: 89, riskFlags: ["Überlastet", "Hohe Reisezeit"],
    shiftPattern: "Tagschicht", skills: ["Körperpflege", "Mobilitätshilfe", "Kochen", "Besorgungen"],
  },
  {
    id: "cg3", name: "Lisa Hoffmann", phone: "+49 171 3333333", email: "lisa.hoffmann@careroute.de",
    availability: "Mo-Do 07:00-15:00", assignedClients: 4, workingHours: "32h/Woche",
    status: "available", specialization: "Betreuung", avatar: "LH",
    district: "Bogenhausen", districts: ["Bogenhausen", "Schwabing", "Haidhausen"],
    totalVisits: 620, completionRate: 96, punctualityRate: 92, satisfactionScore: 4.6,
    avgTravelDistance: 3.5, missedVisits: 8, avgWorkingHours: 30.8, overtimeHours: 1.2,
    utilizationPercent: 78, trainingCompletion: 95, avgLateness: 2.8, avgVisitDuration: 38,
    scheduleAdherence: 94, riskFlags: ["Unterauslastung"],
    shiftPattern: "Frühschicht", skills: ["Gesellschaft", "Begleitdienst", "Besorgungen", "Hausarbeit", "Fensterreinigung"],
  },
  {
    id: "cg4", name: "Markus Klein", phone: "+49 171 4444444", email: "markus.klein@careroute.de",
    availability: "Di-Sa 09:00-18:00", assignedClients: 0, workingHours: "40h/Woche",
    status: "off-duty", specialization: "Altenpflege", avatar: "MK",
    district: "Pasing", districts: ["Pasing", "Neuhausen"],
    totalVisits: 450, completionRate: 91, punctualityRate: 85, satisfactionScore: 4.0,
    avgTravelDistance: 6.2, missedVisits: 18, avgWorkingHours: 36.5, overtimeHours: 0,
    utilizationPercent: 65, trainingCompletion: 78, avgLateness: 7.2, avgVisitDuration: 44,
    scheduleAdherence: 82, riskFlags: ["Unterauslastung", "Hohe Verspätung"],
    shiftPattern: "Spätschicht", skills: ["Körperpflege", "Hausarbeit", "Gartenarbeit", "Wäsche"],
  },
  {
    id: "cg5", name: "Sandra Neumann", phone: "+49 171 5555555", email: "sandra.neumann@careroute.de",
    availability: "Mo-Fr 06:00-14:00", assignedClients: 3, workingHours: "40h/Woche",
    status: "on-duty", specialization: "Hauswirtschaft", avatar: "SN",
    district: "Neuhausen", districts: ["Neuhausen", "Pasing", "Schwabing"],
    totalVisits: 780, completionRate: 98, punctualityRate: 96, satisfactionScore: 4.8,
    avgTravelDistance: 3.1, missedVisits: 5, avgWorkingHours: 39.2, overtimeHours: 2.0,
    utilizationPercent: 85, trainingCompletion: 100, avgLateness: 1.5, avgVisitDuration: 52,
    scheduleAdherence: 97, riskFlags: [],
    shiftPattern: "Frühschicht", skills: ["Hausarbeit", "Kochen", "Wäsche", "Fensterreinigung", "Besorgungen"],
  },
];

// ===== VISITS (expanded) =====
export const visits: Visit[] = [
  { id: "v1", clientId: "c1", clientName: "Martha Schmidt", clientAddress: "Berliner Str. 45", caregiverId: "cg1", caregiverName: "Anna Weber", date: "2026-03-08", plannedStart: "07:30", plannedEnd: "08:15", actualStart: "07:32", actualEnd: "08:18", status: "completed", serviceCategory: "Körperpflege", district: "Schwabing" },
  { id: "v2", clientId: "c3", clientName: "Erna Fischer", clientAddress: "Gartenweg 8", caregiverId: "cg1", caregiverName: "Anna Weber", date: "2026-03-08", plannedStart: "08:30", plannedEnd: "09:00", actualStart: "08:35", status: "in-progress", serviceCategory: "Gesellschaft", district: "Pasing" },
  { id: "v3", clientId: "c7", clientName: "Ingrid Wolff", clientAddress: "Rosenstr. 17", caregiverId: "cg1", caregiverName: "Anna Weber", date: "2026-03-08", plannedStart: "09:15", plannedEnd: "10:05", status: "scheduled", serviceCategory: "Körperpflege", district: "Schwabing" },
  { id: "v4", clientId: "c2", clientName: "Hans Müller", clientAddress: "Hauptstr. 12", caregiverId: "cg2", caregiverName: "Thomas Braun", date: "2026-03-08", plannedStart: "08:00", plannedEnd: "09:00", actualStart: "08:00", actualEnd: "09:05", status: "completed", serviceCategory: "Mobilitätshilfe", district: "Sendling" },
  { id: "v5", clientId: "c5", clientName: "Helga Braun", clientAddress: "Mozartstr. 5", caregiverId: "cg2", caregiverName: "Thomas Braun", date: "2026-03-08", plannedStart: "09:15", plannedEnd: "09:35", status: "scheduled", serviceCategory: "Körperpflege", district: "Neuhausen" },
  { id: "v6", clientId: "c11", clientName: "Elfriede Vogel", clientAddress: "Prinzregentenstr. 45", caregiverId: "cg2", caregiverName: "Thomas Braun", date: "2026-03-08", plannedStart: "10:00", plannedEnd: "11:15", status: "scheduled", serviceCategory: "Körperpflege", district: "Bogenhausen" },
  { id: "v7", clientId: "c4", clientName: "Werner Bauer", clientAddress: "Schillerstr. 22", caregiverId: "cg3", caregiverName: "Lisa Hoffmann", date: "2026-03-08", plannedStart: "07:00", plannedEnd: "07:45", actualStart: "07:02", actualEnd: "07:50", status: "completed", serviceCategory: "Kochen", district: "Bogenhausen" },
  { id: "v8", clientId: "c6", clientName: "Karl Zimmermann", clientAddress: "Lindenallee 33", caregiverId: "cg3", caregiverName: "Lisa Hoffmann", date: "2026-03-08", plannedStart: "08:00", plannedEnd: "08:40", status: "scheduled", serviceCategory: "Mobilitätshilfe", district: "Haidhausen" },
  { id: "v9", clientId: "c9", clientName: "Gertrud Lehmann", clientAddress: "Leopoldstr. 88", caregiverId: "cg3", caregiverName: "Lisa Hoffmann", date: "2026-03-08", plannedStart: "09:00", plannedEnd: "10:00", status: "scheduled", serviceCategory: "Gesellschaft", district: "Schwabing" },
  { id: "v10", clientId: "c10", clientName: "Wilhelm Krause", clientAddress: "Nymphenburger Str. 12", caregiverId: "cg5", caregiverName: "Sandra Neumann", date: "2026-03-08", plannedStart: "06:30", plannedEnd: "08:00", actualStart: "06:28", actualEnd: "07:55", status: "completed", serviceCategory: "Hausarbeit", district: "Neuhausen" },
  { id: "v11", clientId: "c15", clientName: "Lieselotte Werner", clientAddress: "Agnesstr. 30", caregiverId: "cg5", caregiverName: "Sandra Neumann", date: "2026-03-08", plannedStart: "08:15", plannedEnd: "09:10", actualStart: "08:18", status: "in-progress", serviceCategory: "Körperpflege", district: "Schwabing" },
  { id: "v12", clientId: "c1", clientName: "Martha Schmidt", clientAddress: "Berliner Str. 45", caregiverId: "cg1", caregiverName: "Anna Weber", date: "2026-03-09", plannedStart: "07:30", plannedEnd: "08:15", status: "scheduled", serviceCategory: "Körperpflege", district: "Schwabing" },
  { id: "v13", clientId: "c2", clientName: "Hans Müller", clientAddress: "Hauptstr. 12", caregiverId: "cg2", caregiverName: "Thomas Braun", date: "2026-03-09", plannedStart: "08:00", plannedEnd: "09:00", status: "scheduled", serviceCategory: "Mobilitätshilfe", district: "Sendling" },
  { id: "v14", clientId: "c5", clientName: "Helga Braun", clientAddress: "Mozartstr. 5", caregiverId: "cg2", caregiverName: "Thomas Braun", date: "2026-03-08", plannedStart: "14:00", plannedEnd: "14:20", status: "missed", serviceCategory: "Besorgungen", district: "Neuhausen" },
];

// ===== ANALYTICS DATA (expanded) =====
export const analyticsData = {
  weeklyWorkload: [
    { day: "Mo", anna: 7.5, thomas: 8, lisa: 7, markus: 0, sandra: 7.5 },
    { day: "Di", anna: 8, thomas: 7.5, lisa: 6.5, markus: 8, sandra: 8 },
    { day: "Mi", anna: 7, thomas: 8, lisa: 7, markus: 7.5, sandra: 7 },
    { day: "Do", anna: 8, thomas: 7, lisa: 6, markus: 8, sandra: 7.5 },
    { day: "Fr", anna: 7.5, thomas: 8, lisa: 0, markus: 7, sandra: 8 },
    { day: "Sa", anna: 0, thomas: 0, lisa: 0, markus: 6, sandra: 0 },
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
    { month: "Okt", completed: 92, missed: 8 },
    { month: "Nov", completed: 95, missed: 5 },
    { month: "Dez", completed: 88, missed: 12 },
    { month: "Jan", completed: 94, missed: 6 },
    { month: "Feb", completed: 96, missed: 4 },
    { month: "Mär", completed: 91, missed: 9 },
  ],
  punctuality: [
    { name: "Pünktlich (<5 min)", value: 72, color: "hsl(152, 60%, 40%)" },
    { name: "Leicht verspätet (5-15 min)", value: 20, color: "hsl(38, 92%, 50%)" },
    { name: "Verspätet (>15 min)", value: 8, color: "hsl(0, 72%, 51%)" },
  ],
  serviceUsageTrend: [
    { month: "Okt", gesellschaft: 45, hausarbeit: 62, koerperpflege: 88, besorgungen: 30, mobilitaet: 25, kochen: 35 },
    { month: "Nov", gesellschaft: 48, hausarbeit: 65, koerperpflege: 92, besorgungen: 28, mobilitaet: 27, kochen: 38 },
    { month: "Dez", gesellschaft: 52, hausarbeit: 70, koerperpflege: 90, besorgungen: 32, mobilitaet: 22, kochen: 42 },
    { month: "Jan", gesellschaft: 50, hausarbeit: 68, koerperpflege: 95, besorgungen: 35, mobilitaet: 28, kochen: 40 },
    { month: "Feb", gesellschaft: 47, hausarbeit: 72, koerperpflege: 98, besorgungen: 33, mobilitaet: 30, kochen: 44 },
    { month: "Mär", gesellschaft: 55, hausarbeit: 75, koerperpflege: 102, besorgungen: 38, mobilitaet: 32, kochen: 46 },
  ],
  clientsByCareLevel: [
    { level: "PG 1", count: 3, color: "hsl(185, 65%, 36%)" },
    { level: "PG 2", count: 4, color: "hsl(205, 80%, 50%)" },
    { level: "PG 3", count: 4, color: "hsl(38, 92%, 50%)" },
    { level: "PG 4", count: 2, color: "hsl(25, 85%, 55%)" },
    { level: "PG 5", count: 1, color: "hsl(0, 72%, 51%)" },
    { level: "Keine", count: 1, color: "hsl(215, 15%, 50%)" },
  ],
  districtPenetration: [
    { district: "Schwabing", clients: 5, potential: 120, penetration: 4.2 },
    { district: "Sendling", clients: 3, potential: 95, penetration: 3.2 },
    { district: "Pasing", clients: 1, potential: 80, penetration: 1.3 },
    { district: "Bogenhausen", clients: 3, potential: 110, penetration: 2.7 },
    { district: "Neuhausen", clients: 2, potential: 75, penetration: 2.7 },
    { district: "Haidhausen", clients: 2, potential: 90, penetration: 2.2 },
  ],
  fundingUtilization: [
    { month: "Okt", approved: 28000, used: 22400, rejected: 1800, remaining: 3800 },
    { month: "Nov", approved: 29500, used: 24600, rejected: 1200, remaining: 3700 },
    { month: "Dez", approved: 27000, used: 21800, rejected: 2400, remaining: 2800 },
    { month: "Jan", approved: 30000, used: 25200, rejected: 1600, remaining: 3200 },
    { month: "Feb", approved: 31000, used: 26800, rejected: 1400, remaining: 2800 },
    { month: "Mär", approved: 32000, used: 24000, rejected: 1900, remaining: 6100 },
  ],
  churnTrend: [
    { month: "Okt", rate: 3.2, atRisk: 2 },
    { month: "Nov", rate: 2.8, atRisk: 3 },
    { month: "Dez", rate: 4.1, atRisk: 4 },
    { month: "Jan", rate: 3.5, atRisk: 3 },
    { month: "Feb", rate: 2.9, atRisk: 2 },
    { month: "Mär", rate: 3.0, atRisk: 3 },
  ],
  churnReasons: [
    { reason: "Inaktivität", count: 8 },
    { reason: "Budgeterschöpfung", count: 5 },
    { reason: "Saisonende", count: 4 },
    { reason: "Umzug", count: 3 },
    { reason: "Unzufriedenheit", count: 3 },
    { reason: "Terminkonflikt", count: 2 },
    { reason: "Finanzierungsablehnung", count: 2 },
  ],
  referralSources: [
    { source: "Arztempfehlung", count: 5 },
    { source: "Krankenkasse", count: 3 },
    { source: "Familie", count: 2 },
    { source: "Mundpropaganda", count: 2 },
    { source: "Online", count: 2 },
    { source: "Pflegestützpunkt", count: 2 },
  ],
  retentionCohort: [
    { cohort: "Q1 2024", month1: 100, month3: 92, month6: 85, month12: 78 },
    { cohort: "Q2 2024", month1: 100, month3: 95, month6: 88, month12: 82 },
    { cohort: "Q3 2024", month1: 100, month3: 90, month6: 82, month12: 0 },
    { cohort: "Q4 2024", month1: 100, month3: 93, month6: 86, month12: 0 },
    { cohort: "Q1 2025", month1: 100, month3: 94, month6: 0, month12: 0 },
    { cohort: "Q2 2025", month1: 100, month3: 91, month6: 0, month12: 0 },
  ],
  businessMetrics: {
    cac: 280,
    referralRate: 60,
    avgLifetimeMonths: 14.5,
    repeatServiceRate: 72,
    reactivationOpportunities: 4,
  },
  seasonalDemand: [
    { month: "Jan", gartenarbeit: 0, fensterreinigung: 0, hausarbeit: 75, gesellschaft: 55 },
    { month: "Feb", gartenarbeit: 0, fensterreinigung: 0, hausarbeit: 72, gesellschaft: 52 },
    { month: "Mär", gartenarbeit: 5, fensterreinigung: 15, hausarbeit: 70, gesellschaft: 50 },
    { month: "Apr", gartenarbeit: 35, fensterreinigung: 25, hausarbeit: 65, gesellschaft: 48 },
    { month: "Mai", gartenarbeit: 55, fensterreinigung: 30, hausarbeit: 60, gesellschaft: 45 },
    { month: "Jun", gartenarbeit: 65, fensterreinigung: 35, hausarbeit: 58, gesellschaft: 42 },
    { month: "Jul", gartenarbeit: 70, fensterreinigung: 40, hausarbeit: 55, gesellschaft: 40 },
    { month: "Aug", gartenarbeit: 65, fensterreinigung: 35, hausarbeit: 58, gesellschaft: 42 },
    { month: "Sep", gartenarbeit: 40, fensterreinigung: 30, hausarbeit: 62, gesellschaft: 48 },
    { month: "Okt", gartenarbeit: 10, fensterreinigung: 15, hausarbeit: 68, gesellschaft: 52 },
    { month: "Nov", gartenarbeit: 0, fensterreinigung: 5, hausarbeit: 72, gesellschaft: 55 },
    { month: "Dez", gartenarbeit: 0, fensterreinigung: 0, hausarbeit: 78, gesellschaft: 60 },
  ],
};

// ===== ROUTE DATA (expanded) =====
export const routeData = {
  caregivers: [
    {
      name: "Anna Weber", id: "cg1", color: "#0e9aa7",
      stops: [
        { client: "Martha Schmidt", clientId: "c1", address: "Berliner Str. 45", time: "07:30", endTime: "08:15", lat: 48.137, lng: 11.576, travelMin: 0, service: "Körperpflege" as ServiceCategory },
        { client: "Erna Fischer", clientId: "c3", address: "Gartenweg 8", time: "08:30", endTime: "09:00", lat: 48.130, lng: 11.560, travelMin: 12, service: "Gesellschaft" as ServiceCategory },
        { client: "Ingrid Wolff", clientId: "c7", address: "Rosenstr. 17", time: "09:15", endTime: "10:05", lat: 48.125, lng: 11.575, travelMin: 8, service: "Körperpflege" as ServiceCategory },
        { client: "Wilhelm Krause", clientId: "c10", address: "Nymphenburger Str. 12", time: "10:30", endTime: "12:00", lat: 48.152, lng: 11.540, travelMin: 15, service: "Hausarbeit" as ServiceCategory },
      ],
    },
    {
      name: "Thomas Braun", id: "cg2", color: "#3b82f6",
      stops: [
        { client: "Hans Müller", clientId: "c2", address: "Hauptstr. 12", time: "08:00", endTime: "09:00", lat: 48.142, lng: 11.582, travelMin: 0, service: "Mobilitätshilfe" as ServiceCategory },
        { client: "Helga Braun", clientId: "c5", address: "Mozartstr. 5", time: "09:15", endTime: "09:35", lat: 48.135, lng: 11.590, travelMin: 10, service: "Körperpflege" as ServiceCategory },
        { client: "Elfriede Vogel", clientId: "c11", address: "Prinzregentenstr. 45", time: "10:00", endTime: "11:15", lat: 48.145, lng: 11.600, travelMin: 14, service: "Körperpflege" as ServiceCategory },
      ],
    },
    {
      name: "Lisa Hoffmann", id: "cg3", color: "#8b5cf6",
      stops: [
        { client: "Werner Bauer", clientId: "c4", address: "Schillerstr. 22", time: "07:00", endTime: "07:45", lat: 48.148, lng: 11.570, travelMin: 0, service: "Kochen" as ServiceCategory },
        { client: "Karl Zimmermann", clientId: "c6", address: "Lindenallee 33", time: "08:00", endTime: "08:40", lat: 48.155, lng: 11.555, travelMin: 11, service: "Mobilitätshilfe" as ServiceCategory },
        { client: "Gertrud Lehmann", clientId: "c9", address: "Leopoldstr. 88", time: "09:00", endTime: "10:00", lat: 48.160, lng: 11.585, travelMin: 13, service: "Gesellschaft" as ServiceCategory },
      ],
    },
    {
      name: "Sandra Neumann", id: "cg5", color: "#f59e0b",
      stops: [
        { client: "Wilhelm Krause", clientId: "c10", address: "Nymphenburger Str. 12", time: "06:30", endTime: "08:00", lat: 48.152, lng: 11.540, travelMin: 0, service: "Hausarbeit" as ServiceCategory },
        { client: "Lieselotte Werner", clientId: "c15", address: "Agnesstr. 30", time: "08:15", endTime: "09:10", lat: 48.158, lng: 11.578, travelMin: 9, service: "Körperpflege" as ServiceCategory },
      ],
    },
  ],
};

// ===== SEASONAL PREDICTIONS =====
export interface SeasonalPrediction {
  clientId: string;
  clientName: string;
  predictedService: ServiceCategory;
  predictedMonth: string;
  confidence: number;
  lastUsed: string;
  reason: string;
}

export const seasonalPredictions: SeasonalPrediction[] = [
  { clientId: "c1", clientName: "Martha Schmidt", predictedService: "Gartenarbeit", predictedMonth: "April 2026", confidence: 92, lastUsed: "Aug 2025", reason: "Jährlich Apr–Aug gebucht seit 2024" },
  { clientId: "c1", clientName: "Martha Schmidt", predictedService: "Fensterreinigung", predictedMonth: "März 2026", confidence: 85, lastUsed: "Sep 2025", reason: "Quartalsweise Buchung (Mär, Jun, Sep)" },
  { clientId: "c3", clientName: "Erna Fischer", predictedService: "Gartenarbeit", predictedMonth: "April 2026", confidence: 88, lastUsed: "Sep 2025", reason: "Saisonale Nutzung Apr–Sep" },
  { clientId: "c7", clientName: "Ingrid Wolff", predictedService: "Gartenarbeit", predictedMonth: "April 2026", confidence: 95, lastUsed: "Sep 2025", reason: "Starke jährliche Wiederholung Apr–Sep" },
  { clientId: "c7", clientName: "Ingrid Wolff", predictedService: "Fensterreinigung", predictedMonth: "April 2026", confidence: 82, lastUsed: "Okt 2025", reason: "3x jährlich (Apr, Jul, Okt)" },
  { clientId: "c10", clientName: "Wilhelm Krause", predictedService: "Fensterreinigung", predictedMonth: "April 2026", confidence: 78, lastUsed: "Sep 2025", reason: "Halbjährlich (Apr, Sep)" },
  { clientId: "c10", clientName: "Wilhelm Krause", predictedService: "Gartenarbeit", predictedMonth: "Mai 2026", confidence: 80, lastUsed: "Aug 2025", reason: "Saisonale Nutzung Mai–Aug" },
  { clientId: "c6", clientName: "Karl Zimmermann", predictedService: "Gartenarbeit", predictedMonth: "Mai 2026", confidence: 65, lastUsed: "Neu", reason: "Erster Frühling – basierend auf Profil" },
  { clientId: "c12", clientName: "Rudi Schwarz", predictedService: "Gartenarbeit", predictedMonth: "Mai 2026", confidence: 70, lastUsed: "Sep 2025", reason: "Saisonal-Klient, Reaktivierungschance" },
  { clientId: "c9", clientName: "Gertrud Lehmann", predictedService: "Gartenarbeit", predictedMonth: "Mai 2026", confidence: 72, lastUsed: "Jul 2025", reason: "Saisonale Nutzung Mai–Jul" },
  { clientId: "c15", clientName: "Lieselotte Werner", predictedService: "Fensterreinigung", predictedMonth: "März 2026", confidence: 80, lastUsed: "Nov 2025", reason: "3x jährlich (Mär, Jul, Nov)" },
];

// ===== CAREGIVER MATCHING =====
export interface CaregiverMatch {
  caregiverId: string;
  caregiverName: string;
  rank: number;
  availableSlot: string;
  nearbyClients: string[];
  addedTravelMin: number;
  dayWorkload: number; // hours
  skillMatch: boolean;
  routeEfficiency: number; // 0-100
  reason: string;
}

export function getMatchesForNewRequest(
  _requestDistrict: District,
  _requestTime: string,
  _requestService: ServiceCategory
): CaregiverMatch[] {
  return [
    {
      caregiverId: "cg3", caregiverName: "Lisa Hoffmann", rank: 1,
      availableSlot: "10:15–11:00", nearbyClients: ["Gertrud Lehmann", "Karl Zimmermann"],
      addedTravelMin: 6, dayWorkload: 5.5, skillMatch: true, routeEfficiency: 92,
      reason: "Nächste Pflegekraft im Bezirk, passt zwischen bestehende Termine, niedrige Reisezeit",
    },
    {
      caregiverId: "cg1", caregiverName: "Anna Weber", rank: 2,
      availableSlot: "12:30–13:15", nearbyClients: ["Wilhelm Krause"],
      addedTravelMin: 12, dayWorkload: 7.0, skillMatch: true, routeEfficiency: 78,
      reason: "Erfahrene Pflegekraft, passt am Tagesende, moderate Reisezeit",
    },
    {
      caregiverId: "cg5", caregiverName: "Sandra Neumann", rank: 3,
      availableSlot: "09:30–10:15", nearbyClients: ["Lieselotte Werner"],
      addedTravelMin: 15, dayWorkload: 4.0, skillMatch: true, routeEfficiency: 71,
      reason: "Unterauslastet, kann Route erweitern, höhere Reisezeit",
    },
  ];
}
