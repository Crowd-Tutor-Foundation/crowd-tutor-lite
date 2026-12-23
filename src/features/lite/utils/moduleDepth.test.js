import { describe, it, expect } from 'vitest';
import { DEMO_REGISTRY } from '../data/demoRegistry.js';
import { auditModuleDepth } from './moduleDepthAudit.js';

describe('Concept hierarchy, micro-concept, and MMMAAP depth audit', () => {
  it('wyndham has micro-concepts, valid JIT attachments, and grounded sources', () => {
    const report = auditModuleDepth(DEMO_REGISTRY.wyndham.pkg);
    expect(report.microCount).toBeGreaterThanOrEqual(4);
    expect(report.jitAttachmentCount).toBeGreaterThanOrEqual(4);
    expect(report.invalidJitCount).toBe(0);
    expect(report.sourcedActivitiesCount).toBeGreaterThan(0);
  });

  it('moon-landing has a concept hierarchy, micro-concepts, JIT links, and full Ep 1-4 mode coverage', () => {
    const report = auditModuleDepth(DEMO_REGISTRY['moon-landing'].pkg);
    expect(report.coreCount).toBeGreaterThanOrEqual(4);
    expect(report.microCount).toBeGreaterThanOrEqual(4);
    expect(report.jitAttachmentCount).toBeGreaterThanOrEqual(4);
    expect(report.invalidJitCount).toBe(0);
    expect(report.sourcedActivitiesCount).toBeGreaterThanOrEqual(4);
    // Every core concept in moon-landing must cover all 6 MMMAAP modes
    expect(report.conceptsMissingModes).toEqual([]);
  });

  it('mcdonalds has 5 core concepts, 5 micro-concepts, JIT links, and full 6-mode MMMAAP coverage', () => {
    const report = auditModuleDepth(DEMO_REGISTRY.mcdonalds.pkg);
    expect(report.coreCount).toBeGreaterThanOrEqual(5);
    expect(report.microCount).toBeGreaterThanOrEqual(5);
    expect(report.jitAttachmentCount).toBeGreaterThanOrEqual(5);
    expect(report.invalidJitCount).toBe(0);
    expect(report.sourcedActivitiesCount).toBeGreaterThanOrEqual(4);
    expect(report.conceptsMissingModes).toEqual([]);
  });
});
