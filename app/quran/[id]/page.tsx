import SurahDetail from './SurahDetail';

export async function generateStaticParams() {
  return Array.from({ length: 114 }, (_, i) => ({
    id: String(i + 1)
  }));
}

export default function SurahDetailPage({ params }: { params: { id: string } }) {
  const surahId = parseInt(params.id);

  return <SurahDetail surahId={surahId} />;
}
