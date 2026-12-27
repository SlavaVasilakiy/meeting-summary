import { MeetingPage } from '../components/meeting-page';
import { getInitialPreferences } from '../lib/initial-preferences';

export default async function Home() {
  const { initialLanguage, initialTheme } = await getInitialPreferences();
  return (
    <MeetingPage
      initialLanguage={initialLanguage}
      initialTheme={initialTheme}
    />
  );
}
