export const batches = [
  {
    id: 'batch-001',
    type: 'Watermelon',
    date: 'May 06, 2026',
    data: [
      { id: 'f-001', status: 'Ripe', confidence: 92 },
      { id: 'f-002', status: 'Unripe', confidence: 88 },
      { id: 'f-003', status: 'Ripe', confidence: 95 },
      { id: 'f-004', status: 'Overripe', confidence: 80 },
      { id: 'f-005', status: 'Ripe', confidence: 89 },
      { id: 'f-006', status: 'Ripe', confidence: 94 },
      { id: 'f-007', status: 'Unripe', confidence: 82 }
    ]
  },
  {
    id: 'batch-002',
    type: 'Jackfruit',
    date: 'May 06, 2026',
    data: [
      { id: 'f-008', status: 'Ripe', confidence: 95 },
      { id: 'f-009', status: 'Ripe', confidence: 91 },
      { id: 'f-010', status: 'Unripe', confidence: 85 },
      { id: 'f-011', status: 'Ripe', confidence: 96 },
      { id: 'f-012', status: 'Unripe', confidence: 88 }
    ]
  },
  {
    id: 'batch-003',
    type: 'Watermelon',
    date: 'May 05, 2026',
    data: [
      { id: 'f-013', status: 'Unripe', confidence: 92 },
      { id: 'f-014', status: 'Unripe', confidence: 88 },
      { id: 'f-015', status: 'Overripe', confidence: 95 },
      { id: 'f-016', status: 'Unripe', confidence: 80 },
      { id: 'f-017', status: 'Ripe', confidence: 89 }
    ]
  },
  {
    id: 'batch-004',
    type: 'Jackfruit',
    date: 'May 05, 2026',
    data: [
      { id: 'f-018', status: 'Ripe', confidence: 90 },
      { id: 'f-019', status: 'Ripe', confidence: 92 },
      { id: 'f-020', status: 'Ripe', confidence: 95 },
      { id: 'f-021', status: 'Ripe', confidence: 91 },
      { id: 'f-022', status: 'Ripe', confidence: 89 },
      { id: 'f-023', status: 'Overripe', confidence: 82 }
    ]
  }
];

export const calculateStats = (data) => {
  const total = data.length;
  if (total === 0) return { total: 0, ripe: 0, unripe: 0, overripe: 0, ripePercentage: 0 };
  
  const ripe = data.filter(item => item.status === 'Ripe').length;
  const unripe = data.filter(item => item.status === 'Unripe').length;
  const overripe = data.filter(item => item.status === 'Overripe').length;
  
  const ripePercentage = Math.round((ripe / total) * 100);
  
  return {
    total,
    ripe,
    unripe,
    overripe,
    ripePercentage
  };
};
