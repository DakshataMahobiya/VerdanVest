'use server';
import { investmentProjects } from '@/lib/placeholder-data';

export type CropPriceInfo = {
  cropName: string;
  currentPrice: number;
  priceHistory: { date: string; price: number }[];
  lastYearPrice: number;
};

/**
 * Fetches price information for a specific crop.
 * This is a simulated service that reads from placeholder data.
 * @param cropName The name of the crop to search for.
 * @returns {Promise<CropPriceInfo | null>} The price information or null if not found.
 */
export async function getCropPrice(
  cropName: string
): Promise<CropPriceInfo | null> {
  // Normalize the input for better matching
  const normalizedCropName = cropName.toLowerCase().trim();

  const project = investmentProjects.find(p =>
    p.title.toLowerCase().includes(normalizedCropName)
  );

  if (!project) {
    return null;
  }

  return {
    cropName: project.title,
    currentPrice: project.currentPrice,
    priceHistory: project.priceHistory,
    lastYearPrice: project.lastYearPrice,
  };
}
