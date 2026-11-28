import CityPage, { cityMeta } from '../../components/CityPage';
import { CITIES } from '../../components/cities';

const c = CITIES['guthrie'];
export const metadata = cityMeta(c);

export default function Page() {
  return <CityPage c={c} />;
}
