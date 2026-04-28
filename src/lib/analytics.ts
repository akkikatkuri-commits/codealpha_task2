import * as ss from 'simple-statistics';
import { kmeans } from 'ml-kmeans';

export interface SalesData {
  date: string;
  tvAds: number;
  socialMediaAds: number;
  googleAds: number;
  sales: number;
  customerSegment?: string;
}

export interface PredictionResult {
  predictedSales: number;
  confidence: number;
  equation: string;
}

export interface ROIResult {
  tvRoi: number;
  socialRoi: number;
  googleRoi: number;
  totalRoi: number;
}

export const analyzeSales = (data: SalesData[]) => {
  if (data.length < 2) return null;

  const tvValues = data.map(d => d.tvAds);
  const socialValues = data.map(d => d.socialMediaAds);
  const googleValues = data.map(d => d.googleAds);
  const salesValues = data.map(d => d.sales);

  // Simple Linear Regression for each
  const tvReg = ss.linearRegression(tvValues.map((v, i) => [v, salesValues[i]]));
  const socialReg = ss.linearRegression(socialValues.map((v, i) => [v, salesValues[i]]));
  const googleReg = ss.linearRegression(googleValues.map((v, i) => [v, salesValues[i]]));

  // Multiple Linear Regression (Simplified as weighted sum for this demo context)
  // In a real app, we'd use a matrix-based MLR
  const totalSpend = data.map(d => d.tvAds + d.socialMediaAds + d.googleAds);
  const compositeReg = ss.linearRegression(totalSpend.map((v, i) => [v, salesValues[i]]));

  return {
    tvReg,
    socialReg,
    googleReg,
    compositeReg,
    avgSales: ss.mean(salesValues),
    maxSales: Math.max(...salesValues),
  };
};

export const predictSales = (
  tv: number,
  social: number,
  google: number,
  analysis: any
): PredictionResult => {
  if (!analysis) return { predictedSales: 0, confidence: 0, equation: '' };

  // Simplified combination model
  const tvPred = analysis.tvReg.m * tv;
  const socialPred = analysis.socialReg.m * social;
  const googlePred = analysis.googleReg.m * google;
  const intercept = analysis.compositeReg.b;

  const predicted = tvPred + socialPred + googlePred + intercept;

  return {
    predictedSales: Math.max(0, predicted),
    confidence: 0.85, // Static for demo
    equation: `Sales = (${analysis.tvReg.m.toFixed(2)} * TV) + (${analysis.socialReg.m.toFixed(2)} * Social) + (${analysis.googleReg.m.toFixed(2)} * Google) + ${intercept.toFixed(2)}`
  };
};

export const clusterCustomers = (data: SalesData[]) => {
  if (data.length < 10) return null;

  const points = data.map(d => [d.tvAds + d.socialMediaAds + d.googleAds, d.sales]);
  const clusters = kmeans(points, 3, {});

  return clusters.clusters;
};

export const calculateROI = (data: SalesData[]): ROIResult => {
  const totalTv = ss.sum(data.map(d => d.tvAds));
  const totalSocial = ss.sum(data.map(d => d.socialMediaAds));
  const totalGoogle = ss.sum(data.map(d => d.googleAds));
  const totalSales = ss.sum(data.map(d => d.sales));
  const totalSpend = totalTv + totalSocial + totalGoogle;

  return {
    tvRoi: totalTv > 0 ? (totalSales * 0.4) / totalTv : 0, // Mock attribution
    socialRoi: totalSocial > 0 ? (totalSales * 0.35) / totalSocial : 0,
    googleRoi: totalGoogle > 0 ? (totalSales * 0.25) / totalGoogle : 0,
    totalRoi: totalSpend > 0 ? totalSales / totalSpend : 0
  };
};
