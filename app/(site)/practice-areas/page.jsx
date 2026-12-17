import { PracticeDirectory } from '../../../components/practice-directory';
import '../home.css';
import './practice-areas.css';

export const metadata = {
  title: 'Practice Areas',
  description: 'Explore nine practice areas at LEXAURAA Law Firm and find document checklists for your consultation.',
};

export default function PracticeAreasPage() {
  return <PracticeDirectory />;
}
