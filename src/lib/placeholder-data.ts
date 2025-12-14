
import type { Bar, Line, Pie } from 'recharts';
import { Droplet, Leaf, Sun, Thermometer, Wind } from 'lucide-react';
import { PlaceHolderImages } from './placeholder-images';

function createSeededRandom(seed: number) {
  let state = seed;
  return function() {
    state = (state * 9301 + 49297) % 233280;
    return state / 233280;
  };
}

function generatePriceHistory(basePrice: number, seed: number) {
  const history = [];
  const today = new Date();
  const seededRandom = createSeededRandom(seed);
  for (let i = 10; i > 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const priceFluctuation = (seededRandom() - 0.5) * (basePrice * 0.1);
    const price = basePrice + priceFluctuation;
    history.push({
      date: date.toISOString().split('T')[0],
      price: parseFloat(price.toFixed(2)),
    });
  }
  return history;
}

export const investmentProjects = [
  {
    id: '1',
    title: 'Sustainable Wheat Farming',
    description: 'Invest in high-yield, drought-resistant wheat crops using sustainable agricultural practices.',
    roi: 15,
    risk: 'Low',
    imageId: 'project-wheat',
    currentPrice: 2050,
    lastYearPrice: 1980,
    priceHistory: generatePriceHistory(2050, 1),
  },
  {
    id: '2',
    title: 'Organic Corn Cultivation',
    description: 'A project focused on organic corn farming, catering to the growing market for non-GMO products.',
    roi: 18,
    risk: 'Medium',
    imageId: 'project-corn',
    currentPrice: 2100,
    lastYearPrice: 2050,
    priceHistory: generatePriceHistory(2100, 2),
  },
    {
    id: '7',
    title: 'Basmati Rice',
    description: 'Cultivation of premium Basmati rice known for its aroma and long grains.',
    roi: 20,
    risk: 'Medium',
    imageId: 'project-rice',
    currentPrice: 3500,
    lastYearPrice: 3300,
    priceHistory: generatePriceHistory(3500, 7),
  },
  {
    id: '3',
    title: 'Premium Vineyard Development',
    description: 'Cultivate premium grape varieties for the boutique wine industry. High-growth potential.',
    roi: 25,
    risk: 'High',
    imageId: 'project-grapes',
    currentPrice: 8500,
    lastYearPrice: 8200,
    priceHistory: generatePriceHistory(8500, 3),
  },
  {
    id: '4',
    title: 'Automated Soybean Harvest',
    description: 'Utilizing AI-driven robotics for efficient soybean harvesting and processing.',
    roi: 22,
    risk: 'Medium',
    imageId: 'project-soy',
    currentPrice: 4500,
    lastYearPrice: 4600,
    priceHistory: generatePriceHistory(4500, 4),
  },
  {
    id: '5',
    title: 'Olive Oil Production',
    description: 'From grove to bottle, an integrated project for producing extra virgin olive oil.',
    roi: 19,
    risk: 'Low',
    imageId: 'project-olives',
    currentPrice: 750,
    lastYearPrice: 720,
    priceHistory: generatePriceHistory(750, 5),
  },
  {
    id: '6',
    title: 'Avocado Agribusiness',
    description: 'Large-scale avocado plantation to meet the global demand for this superfood.',
    roi: 28,
    risk: 'High',
    imageId: 'project-avocado',
    currentPrice: 1200,
    lastYearPrice: 1100,
    priceHistory: generatePriceHistory(1200, 6),
  },
  {
    id: '8',
    title: 'Mustard Farming',
    description: 'High-quality mustard cultivation for oil production and culinary uses.',
    roi: 16,
    risk: 'Low',
    imageId: 'project-mustard',
    currentPrice: 5400,
    lastYearPrice: 5200,
    priceHistory: generatePriceHistory(5400, 8),
  },
  {
    id: '9',
    title: 'Sugarcane Plantation',
    description: 'Large-scale sugarcane farming for sugar and biofuel production.',
    roi: 17,
    risk: 'Medium',
    imageId: 'project-sugarcane',
    currentPrice: 350,
    lastYearPrice: 330,
    priceHistory: generatePriceHistory(350, 9),
  },
  {
    id: '10',
    title: 'Cotton Cultivation',
    description: 'Growing high-quality cotton for the textile industry.',
    roi: 21,
    risk: 'Medium',
    imageId: 'project-cotton',
    currentPrice: 7000,
    lastYearPrice: 6800,
    priceHistory: generatePriceHistory(7000, 10),
  },
  {
    id: '11',
    title: 'Potato Farming',
    description: 'Cultivation of potatoes for fresh markets and processing.',
    roi: 14,
    risk: 'Low',
    imageId: 'project-potato',
    currentPrice: 1500,
    lastYearPrice: 1450,
    priceHistory: generatePriceHistory(1500, 11),
  },
];

export const userInvestments = [
  { id: 'inv1', projectId: '1', amountInvested: 500000, dateInvested: '2023-08-15' },
  { id: 'inv2', projectId: '7', amountInvested: 750000, dateInvested: '2023-09-01' },
  { id: 'inv3', projectId: '4', amountInvested: 300000, dateInvested: '2023-10-20' },
];

export const performanceChartData = {
  Overall: [
    { month: 'Jan', performance: 65, goal: 80 },
    { month: 'Feb', performance: 59, goal: 80 },
    { month: 'Mar', performance: 80, goal: 80 },
    { month: 'Apr', performance: 81, goal: 85 },
    { month: 'May', performance: 85, goal: 85 },
    { month: 'Jun', performance: 90, goal: 85 },
    { month: 'Jul', performance: 88, goal: 90 },
  ],
  Wheat: [
    { month: 'Jan', performance: 70, goal: 75 },
    { month: 'Feb', performance: 65, goal: 75 },
    { month: 'Mar', performance: 78, goal: 80 },
    { month: 'Apr', performance: 82, goal: 80 },
    { month: 'May', performance: 88, goal: 85 },
    { month: 'Jun', performance: 92, goal: 90 },
    { month: 'Jul', performance: 90, goal: 90 },
  ],
  Rice: [
    { month: 'Jan', performance: 60, goal: 85 },
    { month: 'Feb', performance: 62, goal: 85 },
    { month: 'Mar', performance: 75, goal: 85 },
    { month: 'Apr', performance: 78, goal: 88 },
    { month: 'May', performance: 82, goal: 88 },
    { month: 'Jun', performance: 85, goal: 90 },
    { month: 'Jul', performance: 84, goal: 90 },
  ],
  Corn: [
    { month: 'Jan', performance: 55, goal: 70 },
    { month: 'Feb', performance: 58, goal: 70 },
    { month: 'Mar', performance: 65, goal: 75 },
    { month: 'Apr', performance: 70, goal: 75 },
    { month: 'May', performance: 72, goal: 80 },
    { month: 'Jun', performance: 78, goal: 80 },
    { month: 'Jul', performance: 75, goal: 80 },
  ],
};


export const performanceChartConfig = {
  performance: {
    label: 'Crop Performance',
    color: 'hsl(var(--primary))',
  },
  goal: {
    label: 'Performance Goal',
    color: 'hsl(var(--accent))',
  },
} satisfies Parameters<typeof Bar | typeof Line>[0]['dataKey'];

export const resourceUtilizationData = [
  { name: 'Water', value: 45, fill: 'var(--color-water)' },
  { name: 'Fertilizer', value: 30, fill: 'var(--color-fertilizer)' },
  { name: 'Pesticides', value: 15, fill: 'var(--color-pesticides)' },
  { name: 'Energy', value: 10, fill: 'var(--color-energy)' },
];

export const resourceUtilizationConfig = {
  value: {
    label: 'Used',
  },
  water: {
    label: 'Water',
    color: 'hsl(var(--chart-1))',
  },
  fertilizer: {
    label: 'Fertilizer',
    color: 'hsl(var(--chart-2))',
  },
  pesticides: {
    label: 'Pesticides',
    color: 'hsl(var(--chart-3))',
  },
  energy: {
    label: 'Energy',
    color: 'hsl(var(--chart-4))',
  },
} satisfies Parameters<typeof Pie>[0]['dataKey'];

export const environmentalConditionsData = [
  {
    name: 'Temperature',
    value: '24°C',
    icon: Thermometer,
  },
  {
    name: 'Humidity',
    value: '68%',
    icon: Droplet,
  },
  {
    name: 'Soil Health',
    value: 'Optimal',
    icon: Leaf,
  },
  {
    name: 'Sunlight',
    value: '9h/day',
    icon: Sun,
  },
  {
    name: 'Wind Speed',
    value: '12 km/h',
    icon: Wind,
  },
];
