import HeroScene from './sections/HeroScene';
import StorySection from './sections/StorySection';
import ActivitiesSection from './sections/ActivitiesSection';
import ArrivalSection from './sections/ArrivalSection';
import SteamGuideSection from './sections/SteamGuideSection';
import EpilogueSection from './sections/EpilogueSection';

export default function App() {
  return (
    <main>
      <HeroScene />
      <StorySection />
      <ActivitiesSection />
      <ArrivalSection />
      <SteamGuideSection />
      <EpilogueSection />
    </main>
  );
}
