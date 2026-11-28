import CityPage, { cityMeta } from '../../components/CityPage';
import { CITIES } from '../../components/cities';

const c = CITIES['mustang'];
export const metadata = cityMeta(c);

export default function Page() {
  return <CityPage c={c} />;
}
