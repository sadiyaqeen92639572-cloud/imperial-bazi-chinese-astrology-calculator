import React from 'react';
import ArticleView from '@/components/ArticleView';

export const metadata = {
  title: 'BaZi Personality & Character Analysis: Your Astrological DNA',
  description: 'BaZi character analysis explained: how your Day Master, Yin/Yang balance and Five Elements describe your personality, strengths and shadow traits in Chinese astrology.',
  alternates: { canonical: 'https://fourpillarscalculator.com/bazi-personality-analysis/' },
  openGraph: {
    title: 'BaZi Personality & Character Analysis: Your Astrological DNA',
    description: 'BaZi character analysis explained: how your Day Master, Yin/Yang balance and Five Elements describe your personality, strengths and shadow traits in Chinese astrology.',
    url: 'https://fourpillarscalculator.com/bazi-personality-analysis/',
    siteName: 'Imperial Bazi',
    type: 'website',
  },
};

export default function BaziPersonalityAnalysisPage() {
  return <ArticleView slug="bazi-personality-analysis" />;
}
