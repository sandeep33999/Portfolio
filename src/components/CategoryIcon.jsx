import { FiCpu, FiRadio, FiSun, FiLayers, FiCompass, FiAward } from 'react-icons/fi';

const ICON_MAP = {
  cpu: FiCpu,
  radio: FiRadio,
  sun: FiSun,
  layers: FiLayers,
  compass: FiCompass,
  award: FiAward,
};

const CategoryIcon = ({ iconKey, size = 18, className = '', style }) => {
  const Icon = ICON_MAP[iconKey] || FiLayers;
  return <Icon size={size} className={className} style={style} />;
};

export default CategoryIcon;
