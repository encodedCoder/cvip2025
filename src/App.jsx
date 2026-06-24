import { Suspense, lazy } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CameraReadySubmissions from "./pages/submissions/CameraReadySubmissions";

// Lazy load components
const Home = lazy(() => import("./pages/home/Home"));
const ImpDatesPage = lazy(() => import("./pages/imp-dates/ImpDates"));
const Keynotes = lazy(() => import("./pages/key-notes/Keynotes"));
const Awards = lazy(() => import("./pages/awards/Awards"));
const Sponsorship = lazy(() => import("./pages/sponsorship/Sponsorship"));
const Registrations = lazy(() => import("./pages/submissions/Registrations"));

const AuthorGuidelines = lazy(() =>
  import("./pages/submissions/AuthorGuidelines")
);
const CallForPapersPage = lazy(() =>
  import("./pages/submissions/CallForPapers")
);
const AdvisoryCommittee = lazy(() =>
  import("./pages/committee/AdvisoryCommittee")
);
const OrganizingCommittee = lazy(() =>
  import("./pages/committee/OrganizingCommittee")
);
const SteeringCommittee = lazy(() =>
  import("./pages/committee/SteeringCommittee")
);
const Accomodation = lazy(() => import("./pages/venue/Accomodation"));
const ConferenceVenue = lazy(() => import("./pages/venue/ConferenceVenue"));
const HowToReach = lazy(() => import("./pages/venue/HowToReach"));
const TouristPlacesNearby = lazy(() =>
  import("./pages/venue/TouristPlaceNearby")
);

const App = () => {
  return (
    <Router basename="/cvip2025">
      <div className="antialiased min-h-screen flex flex-col overflow-hidden">
        <Header />
        <main className="flex-grow">
          <Suspense fallback={<div>Loading...</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/imp-dates" element={<ImpDatesPage />} />
              <Route path="/key-notes" element={<Keynotes />} />
              <Route path="/awards" element={<Awards />} />
              <Route path="/sponsorships" element={<Sponsorship />} />
              <Route path="/registrations" element={<Registrations />} />
              <Route
                path="/submissions/author-guidelines"
                element={<AuthorGuidelines />}
              />
              <Route
                path="/submissions/call-for-papers"
                element={<CallForPapersPage />}
              />
              <Route
                path="/submissions/camera-ready-submissions"
                element={<CameraReadySubmissions />}
              />
              <Route
                path="/committee/advisory-committee"
                element={<AdvisoryCommittee />}
              />
              <Route
                path="/committee/organizing-committee"
                element={<OrganizingCommittee />}
              />
              <Route
                path="/committee/steering-committee"
                element={<SteeringCommittee />}
              />
              <Route
                path="/venue&travel/accomodation"
                element={<Accomodation />}
              />
              <Route
                path="/venue&travel/conference-venue"
                element={<ConferenceVenue />}
              />
              <Route
                path="/venue&travel/how-to-reach"
                element={<HowToReach />}
              />
              <Route
                path="/venue&travel/tourist-places-nearby"
                element={<TouristPlacesNearby />}
              />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
