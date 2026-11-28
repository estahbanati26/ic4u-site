import EstimateMaker from '../../../components/EstimateMaker';

export const metadata = {
  title: 'New estimate | I Connect 4 U admin',
  robots: { index: false, follow: false }
};

// Lives under /admin/, so Cloudflare Access guards it (functions/admin/_middleware.js).
export default function Estimate() {
  return (
    <main>
      <div className="wrap">
        <EstimateMaker />
      </div>
    </main>
  );
}
