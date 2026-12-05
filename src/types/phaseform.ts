// Copyright (c) 2024-2026 Anyone-Hub LLC. All rights reserved.

export type ScreenshotPlatform = 'daw' | 'midi';

export type ScreenshotCategory =
  | 'workspace'
  | 'synths'
  | 'mixing'
  | 'performance'
  | 'companion';

export interface ScreenshotItem {
  id: string;
  src: string;
  webpSrc?: string;
  title: string;
  subtitle: string;
  caption: string;
  platform: ScreenshotPlatform;
  category: ScreenshotCategory;
  width: number;
  height: number;
  orientation: 'landscape' | 'portrait';
  badge: string;
  tags: string[];
  heroFeatured?: boolean;
  unitIds?: number[];
}

export type ParityOsId = 'windows' | 'macos' | 'linux';

export interface ParityOsCapture {
  os: ParityOsId;
  label: string;
  shortLabel: string;
  platformTag: string;
  accent: string;
  webpSrc: string;
  pngSrc: string;
  lightboxId: string;
}

export interface ParityDockView {
  id: string;
  index: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  caption: string;
  width: number;
  height: number;
  badge: string;
  captures: Record<ParityOsId, ParityOsCapture>;
}

export type HardwareSuiteTier =
  | 'sound-design'
  | 'mixing-mastering'
  | 'performance-hosting';

export interface HardwareUnit {
  number: number;
  name: string;
  alias?: string;
  tier: HardwareSuiteTier;
  summary: string;
  highlights: string[];
  screenshotId?: string;
  isFlagshipNew?: boolean;
}

export interface StudioPillarSpec {
  tag: string;
  title: string;
  accent: 'sapphire' | 'crimson' | 'violet';
  description: string;
  details: string[];
}

export interface WorkflowCapability {
  id: string;
  index: string;
  title: string;
  category: 'arranger' | 'pianoroll' | 'interchange';
  summary: string;
  specs: string[];
  screenshotId: string;
}
