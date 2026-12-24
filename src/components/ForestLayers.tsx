type ForestLayersProps = {
  className?: string;
  layer: 'distant' | 'middle' | 'foreground';
};

const trees = {
  distant: [
    { left: '2%', height: '48%', width: '12%' },
    { left: '15%', height: '63%', width: '15%' },
    { left: '34%', height: '52%', width: '13%' },
    { left: '49%', height: '69%', width: '16%' },
    { left: '70%', height: '54%', width: '14%' },
    { left: '86%', height: '65%', width: '15%' },
  ],
  middle: [
    { left: '-3%', height: '74%', width: '19%' },
    { left: '19%', height: '88%', width: '20%' },
    { left: '43%', height: '76%', width: '18%' },
    { left: '66%', height: '91%', width: '21%' },
    { left: '88%', height: '78%', width: '18%' },
  ],
  foreground: [
    { left: '-7%', height: '94%', width: '24%' },
    { left: '21%', height: '82%', width: '21%' },
    { left: '72%', height: '96%', width: '25%' },
    { left: '91%', height: '79%', width: '20%' },
  ],
} satisfies Record<ForestLayersProps['layer'], { left: string; height: string; width: string }[]>;

export default function ForestLayers({ className = '', layer }: ForestLayersProps) {
  return (
    <div className={`forest-layer forest-layer--${layer} ${className}`} aria-hidden="true">
      {trees[layer].map((tree, index) => (
        <span
          className="pine"
          key={index}
          style={{ left: tree.left, height: tree.height, width: tree.width }}
        >
          <i />
          <i />
          <i />
        </span>
      ))}
    </div>
  );
}
