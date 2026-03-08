// ===== CareRoute Analytics — MVP Scoring & Algorithm Logic =====
// All logic uses explainable weighted scoring, designed to be replaced
// by real ML models (RandomForest, XGBoost, VRP solver) in production.

import type { Client, Caregiver, Visit, ServiceCategory, District } from "@/data/mockData";

// ===== CHURN PREDICTION MODEL =====
// Simulates RandomForest/XGBoost-style output using weighted feature scoring.
export interface ChurnPrediction {
  clientId: string;
  clientName: string;
  probability: number; // 0-100
  riskLevel: "Low" | "Medium" | "High";
  topDrivers: string[];
  suggestedAction: string;
  featureScores: {
    inactivity: number;
    frequencyDrop: number;
    satisfaction: number;
    cancellation: number;
    punctuality: number;
    budgetUnderuse: number;
    noFutureBooking: number;
  };
}

export function computeChurnPrediction(client: Client, visits: Visit[]): ChurnPrediction {
  const now = new Date("2026-03-08");
  const lastVisit = new Date(client.lastServiceDate);
  const daysSinceLastVisit = Math.max(0, Math.floor((now.getTime() - lastVisit.getTime()) / (1000 * 60 * 60 * 24)));

  // Feature scoring (0-1 each)
  const inactivity = Math.min(1, daysSinceLastVisit / 90); // 90 days = max risk
  const frequencyDrop = client.visitFrequency === 0 ? 1 : Math.max(0, 1 - client.visitFrequency / 8);
  const satisfaction = client.satisfactionScore < 3 ? 1 : client.satisfactionScore < 4 ? 0.5 : 0;
  const cancellation = client.status === "churned" ? 1 : client.status === "inactive" ? 0.7 : 0;
  const punctuality = 0.1; // mock: low risk for most
  const budgetUnderuse = client.approvedBudget > 0
    ? Math.max(0, 1 - client.usedBudget / client.approvedBudget)
    : 0;
  const futureVisits = visits.filter(v => v.clientId === client.id && v.date > "2026-03-08");
  const noFutureBooking = futureVisits.length === 0 ? 1 : 0;

  // Weighted score
  const churnScore =
    0.25 * inactivity +
    0.20 * frequencyDrop +
    0.15 * satisfaction +
    0.15 * cancellation +
    0.10 * punctuality +
    0.10 * budgetUnderuse +
    0.05 * noFutureBooking;

  const probability = Math.round(Math.min(100, Math.max(0, churnScore * 100)));
  const riskLevel: "Low" | "Medium" | "High" = probability >= 70 ? "High" : probability >= 40 ? "Medium" : "Low";

  // Top drivers
  const drivers: { name: string; score: number }[] = [
    { name: "Inactivity", score: inactivity },
    { name: "Frequency drop", score: frequencyDrop },
    { name: "Low satisfaction", score: satisfaction },
    { name: "Cancellation/churned", score: cancellation },
    { name: "Budget underuse", score: budgetUnderuse },
    { name: "No future booking", score: noFutureBooking },
  ];
  const topDrivers = drivers.sort((a, b) => b.score - a.score).filter(d => d.score > 0.2).slice(0, 3).map(d => d.name);

  // Suggested action
  let suggestedAction = "Monitor";
  if (probability >= 70) suggestedAction = "Call client urgently";
  else if (probability >= 50) suggestedAction = "Schedule next visit";
  else if (satisfaction > 0.3) suggestedAction = "Review dissatisfaction";
  else if (noFutureBooking > 0) suggestedAction = "Offer seasonal service";

  return {
    clientId: client.id,
    clientName: client.name,
    probability,
    riskLevel,
    topDrivers,
    suggestedAction,
    featureScores: {
      inactivity, frequencyDrop, satisfaction, cancellation,
      punctuality, budgetUnderuse, noFutureBooking,
    },
  };
}

// ===== FORECAST CONFIDENCE ALGORITHM =====
export interface ForecastConfidence {
  clientId: string;
  clientName: string;
  service: ServiceCategory;
  predictedMonth: string;
  confidence: number; // 0-100
  reasoning: string[];
  scores: {
    seasonal: number;
    frequency: number;
    recency: number;
    similarity: number;
  };
}

export function computeForecastConfidence(
  client: Client,
  targetMonth: number, // 1-12
  service: ServiceCategory,
  allClients: Client[]
): ForecastConfidence {
  // Seasonal pattern score
  const seasonalMatch = client.seasonalServices.find(s => s.category === service);
  const seasonal = seasonalMatch && seasonalMatch.months.includes(targetMonth) ? 1 : 0;

  // Frequency score
  const frequency = Math.min(1, client.visitFrequency / 10);

  // Recency score
  const now = new Date("2026-03-08");
  const lastVisit = new Date(client.lastServiceDate);
  const daysSince = Math.floor((now.getTime() - lastVisit.getTime()) / (1000 * 60 * 60 * 24));
  const recency = Math.max(0, 1 - daysSince / 180);

  // Similarity score: % of similar-district clients with same seasonal pattern
  const sameDistrict = allClients.filter(c => c.district === client.district && c.id !== client.id);
  const similarCount = sameDistrict.filter(c =>
    c.seasonalServices.some(s => s.category === service && s.months.includes(targetMonth))
  ).length;
  const similarity = sameDistrict.length > 0 ? similarCount / sameDistrict.length : 0;

  const score = 0.40 * seasonal + 0.25 * frequency + 0.20 * recency + 0.15 * similarity;
  const confidence = Math.round(Math.min(100, Math.max(0, score * 100)));

  const reasoning: string[] = [];
  if (seasonal > 0) reasoning.push(`Client usually requests ${service} in this season`);
  if (frequency > 0.5) reasoning.push("Regular booking pattern in the last 12 months");
  if (recency > 0.5) reasoning.push("Recent activity increases confidence");
  if (similarity > 0.3) reasoning.push("Similar clients in this district show seasonal demand");

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  return {
    clientId: client.id,
    clientName: client.name,
    service,
    predictedMonth: `${monthNames[targetMonth - 1]} 2026`,
    confidence,
    reasoning,
    scores: { seasonal, frequency, recency, similarity },
  };
}

// ===== ROUTE OPTIMIZATION ALGORITHM =====
export interface RouteMatchScore {
  caregiverId: string;
  caregiverName: string;
  matchScore: number; // 0-1
  skillMatch: number;
  proximityScore: number;
  workloadBalance: number;
  continuityScore: number;
  whyMatched: string[];
}

export function computeRouteMatchScore(
  caregiver: Caregiver,
  requestService: ServiceCategory,
  requestDistrict: District,
  clientId: string,
): RouteMatchScore {
  // Skill match
  const skillMatch = caregiver.skills.includes(requestService) ? 1 : 0;

  // Proximity score
  const proximityScore = caregiver.districts.includes(requestDistrict) ? 0.9 : 0.3;

  // Workload balance (lower utilization = higher score)
  const workloadBalance = Math.max(0, 1 - caregiver.utilizationPercent / 100);

  // Continuity (simplified: check if caregiver is assigned to client)
  const continuityScore = 0; // Placeholder, would need visit history

  const matchScore = 0.35 * skillMatch + 0.30 * proximityScore + 0.20 * workloadBalance + 0.15 * continuityScore;

  const whyMatched: string[] = [];
  if (skillMatch > 0) whyMatched.push("Best skill fit");
  if (proximityScore > 0.5) whyMatched.push("Closest caregiver");
  if (workloadBalance > 0.3) whyMatched.push("Good workload balance");
  if (continuityScore > 0) whyMatched.push("Existing client relationship");

  return {
    caregiverId: caregiver.id,
    caregiverName: caregiver.name,
    matchScore: Math.round(matchScore * 100) / 100,
    skillMatch, proximityScore, workloadBalance, continuityScore,
    whyMatched,
  };
}

// ===== ROUTE EFFICIENCY SCORING =====
export interface RouteOptimizationResult {
  caregiverId: string;
  caregiverName: string;
  orderedStops: { client: string; time: string; travelMin: number }[];
  totalTravelMin: number;
  totalVisits: number;
  efficiencyScore: number; // 0-100
  beforeTravelMin: number;
  afterTravelMin: number;
}

export function optimizeRoute(
  stops: { client: string; time: string; lat: number; lng: number; travelMin: number }[]
): { orderedStops: typeof stops; totalTravelMin: number; efficiencyScore: number } {
  if (stops.length <= 1) {
    return { orderedStops: stops, totalTravelMin: 0, efficiencyScore: 100 };
  }

  // Sort by time window first (already mostly sorted in mock data)
  const sorted = [...stops].sort((a, b) => a.time.localeCompare(b.time));

  // Nearest-next-stop reordering within time constraints
  // (simplified: keep time-sorted order, compute travel)
  let totalTravel = 0;
  for (let i = 1; i < sorted.length; i++) {
    const dist = Math.sqrt(
      Math.pow((sorted[i].lat - sorted[i - 1].lat) * 111, 2) +
      Math.pow((sorted[i].lng - sorted[i - 1].lng) * 111 * Math.cos(sorted[i].lat * Math.PI / 180), 2)
    );
    totalTravel += Math.round(dist * 3); // ~3 min per km
  }

  const maxPossibleTravel = stops.length * 20; // assume max 20 min per hop
  const efficiencyScore = Math.round(Math.max(0, Math.min(100, (1 - totalTravel / maxPossibleTravel) * 100)));

  return { orderedStops: sorted, totalTravelMin: totalTravel, efficiencyScore };
}

// ===== SEASONAL DEMAND FORECAST =====
export interface DemandForecast {
  month: string;
  totalDemand: number;
  byService: Record<string, number>;
  byDistrict: Record<string, number>;
  staffingNeed: number;
}

export function computeDemandForecast(
  historicalData: { month: string; [key: string]: number | string }[],
  targetMonthIndex: number // 0-11
): DemandForecast {
  const monthNames = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];

  // Get recent trend (last 3 months average)
  const recentData = historicalData.slice(-3);
  const serviceKeys = ["gartenarbeit", "fensterreinigung", "hausarbeit", "gesellschaft"];

  const byService: Record<string, number> = {};
  for (const key of serviceKeys) {
    const recentAvg = recentData.reduce((s, d) => s + (Number(d[key]) || 0), 0) / recentData.length;
    const seasonalBaseline = Number(historicalData[targetMonthIndex]?.[key]) || recentAvg;
    const growthAdj = 1.05; // 5% growth assumption

    byService[key] = Math.round(0.50 * recentAvg + 0.35 * seasonalBaseline + 0.15 * recentAvg * growthAdj);
  }

  const totalDemand = Object.values(byService).reduce((s, v) => s + v, 0);
  const staffingNeed = Math.ceil(totalDemand / 25); // ~25 visits per caregiver per month

  return {
    month: monthNames[targetMonthIndex],
    totalDemand,
    byService,
    byDistrict: {
      Schwabing: Math.round(totalDemand * 0.25),
      Sendling: Math.round(totalDemand * 0.18),
      Pasing: Math.round(totalDemand * 0.12),
      Bogenhausen: Math.round(totalDemand * 0.20),
      Neuhausen: Math.round(totalDemand * 0.13),
      Haidhausen: Math.round(totalDemand * 0.12),
    },
    staffingNeed,
  };
}

// ===== DEMOGRAPHIC-ENHANCED DEMAND FORECAST =====
export interface DemographicDemandForecast {
  district: string;
  seniorPopulation: number;
  demographicPressure: number;
  recentTrend: number;
  seasonalBaseline: number;
  forecastedDemand: number;
  growthPercent: number;
  insight: string;
}

export function computeDemographicDemandForecast(
  districtDemographics: { district: string; age65Plus: number; populationTotal: number; activeClients: number }[],
  historicalData: { month: string; [key: string]: number | string }[],
  targetMonthIndex: number
): DemographicDemandForecast[] {
  const recentData = historicalData.slice(-3);
  
  return districtDemographics.map(d => {
    const demographicPressure = d.age65Plus / d.populationTotal;
    const recentTrend = d.activeClients * 1.05; // 5% growth assumption
    const seasonalBaseline = d.activeClients * (1 + (targetMonthIndex >= 3 && targetMonthIndex <= 8 ? 0.15 : 0)); // spring/summer boost
    
    // Enhanced forecast formula with demographic pressure
    const forecastedDemand = Math.round(
      0.50 * recentTrend +
      0.30 * seasonalBaseline +
      0.20 * (d.activeClients * (1 + demographicPressure))
    );
    
    const growthPercent = Math.round(((forecastedDemand - d.activeClients) / d.activeClients) * 100);
    
    let insight = "";
    if (demographicPressure > 0.20 && growthPercent > 10) {
      insight = `Rising demand due to high senior population (${Math.round(demographicPressure * 100)}% seniors)`;
    } else if (growthPercent > 15) {
      insight = `Strong seasonal growth expected`;
    } else if (growthPercent > 5) {
      insight = `Moderate growth projected`;
    } else {
      insight = `Stable demand expected`;
    }
    
    return {
      district: d.district,
      seniorPopulation: d.age65Plus,
      demographicPressure: Math.round(demographicPressure * 100),
      recentTrend: Math.round(recentTrend),
      seasonalBaseline: Math.round(seasonalBaseline),
      forecastedDemand,
      growthPercent,
      insight,
    };
  }).sort((a, b) => b.growthPercent - a.growthPercent);
}

// ===== EXPANSION INSIGHTS GENERATOR =====
export interface ExpansionInsight {
  type: "market" | "growth" | "capacity";
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  district?: string;
}

export function generateExpansionInsights(
  opportunities: { district: string; seniorPopulation: number; penetrationPercent: number; opportunityScore: number }[],
  forecasts: DemographicDemandForecast[],
  caregiverCapacity: number
): ExpansionInsight[] {
  const insights: ExpansionInsight[] = [];
  
  // Market insight - highest opportunity district
  const topOpportunity = opportunities[0];
  if (topOpportunity && topOpportunity.opportunityScore > 60) {
    insights.push({
      type: "market",
      title: "Market Insight",
      description: `${topOpportunity.district} has ${topOpportunity.seniorPopulation.toLocaleString()} seniors but only ${topOpportunity.penetrationPercent}% market penetration.`,
      priority: "high",
      district: topOpportunity.district,
    });
  }
  
  // Growth insight - highest growth forecast
  const topGrowth = forecasts[0];
  if (topGrowth && topGrowth.growthPercent > 10) {
    insights.push({
      type: "growth",
      title: "Growth Insight",
      description: `${topGrowth.district} demand predicted to grow ${topGrowth.growthPercent}% next quarter.`,
      priority: topGrowth.growthPercent > 15 ? "high" : "medium",
      district: topGrowth.district,
    });
  }
  
  // Capacity insight
  const totalForecastedDemand = forecasts.reduce((sum, f) => sum + f.forecastedDemand, 0);
  const capacityUtilization = Math.round((totalForecastedDemand / caregiverCapacity) * 100);
  
  if (capacityUtilization > 90) {
    const highGrowthDistrict = forecasts.find(f => f.growthPercent > 10);
    insights.push({
      type: "capacity",
      title: "Capacity Insight",
      description: `Current caregiver capacity may not cover projected demand${highGrowthDistrict ? ` in ${highGrowthDistrict.district}` : ""}.`,
      priority: "high",
    });
  } else if (capacityUtilization > 75) {
    insights.push({
      type: "capacity",
      title: "Capacity Insight",
      description: `Caregiver utilization projected at ${capacityUtilization}%. Consider expansion planning.`,
      priority: "medium",
    });
  }
  
  return insights;
}
