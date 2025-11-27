import React from 'react';

export interface SlideData {
  id: string;
  type: 'cover' | 'content' | 'section' | 'document';
  title: string | React.ReactNode;
  subtitle?: string;
  content?: React.ReactNode;
  bullets?: string[];
  customVisual?: React.ReactNode;
  image?: string;
  decorations?: boolean;
}

export interface SlideProps {
  data: SlideData;
  isActive: boolean;
}