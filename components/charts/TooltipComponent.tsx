interface TooltipProps {
    text: string;
    position: { top: number; left: number };
  }
  
  const Tooltip: React.FC<TooltipProps> = ({ text, position }) => {
    const tooltipStyle: React.CSSProperties = {
      position: 'absolute',
      top: `${position.top}px`,
      left: `${position.left}px`,
      backgroundColor: 'rgba(0, 0, 0, 0.7)',
      color: '#fff',
      padding: '5px 10px',
      borderRadius: '4px',
      fontSize: '12px',
      whiteSpace: 'nowrap',
      zIndex: 1000,
    };
  
    return <div style={tooltipStyle}>{text}</div>;
  };
  
  export default Tooltip;
  