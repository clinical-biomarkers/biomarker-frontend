import React from "react";
import { Route, Routes as Switch } from "react-router-dom";
import Home from "./pages/Home";
import BiomarkerSearch from "./pages/BiomarkerSearch";
import BiomarkerList from "./pages/BiomarkerList";
import GlobalSearchResult from "./pages/GlobalSearchResult";
import HowToCite from "./pages/HowToCite";
import DataSubmission from "./pages/DataSubmission";
import ContactUs from "./pages/ContactUs";
import Disclaimer from "./pages/Disclaimer";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import License from "./pages/License";
import PrivacySettings from "./pages/PrivacySettings";
import routeConstants from "./data/json/routeConstants.json";
import About from "./pages/About";
import Frameworks from "./pages/Frameworks";
import OntologyViewer from "./pages/OntologyViewer";
import BiomarkerDetail from "./pages/BiomarkerDetail";
import EntityDetail from "./pages/EntityDetail";
import CanonicalList from "./pages/CanonicalList";
import ControlledVocabulary from "./pages/ControlledVocabulary";

/**
 * Defines route path for Biomarker portal. Use routeConstants from routeConstants.json.
 * Do not use direct url paths.
 */
const BiomarkerRoutes = (props) => (
  <Switch>
    <Route path={`${routeConstants.globalSearchResult}:id`} element={<GlobalSearchResult/>} />
    <Route path={routeConstants.howToCite} element={<HowToCite/>} />
    <Route path={routeConstants.dataSubmission} element={<DataSubmission/>} />
    <Route path={routeConstants.contactUs} element={<ContactUs/>} />
    <Route path={routeConstants.disclaimer} element={<Disclaimer/>} />
    <Route path={routeConstants.privacyPolicy} element={<PrivacyPolicy/>} />
    <Route path={routeConstants.license} element={<License/>} />
    <Route path={routeConstants.privacySettings} element={<PrivacySettings {...props}/>} />
    <Route path={routeConstants.about} element={<About/>} />
    <Route path={routeConstants.frameworks} element={<Frameworks/>} />
    <Route path={`${routeConstants.biomarkerList}:id/:searchId`} element={<BiomarkerList/>} />
    <Route path={`${routeConstants.biomarkerList}:id`} element={<BiomarkerList/>} />
    <Route path={`${routeConstants.biomarkerSearch}:id`} element={<BiomarkerSearch/>} />
    <Route path={routeConstants.biomarkerSearch} element={<BiomarkerSearch/>} />
    <Route path={`${routeConstants.entityDetail}:id1/:id2?`} element={<EntityDetail/>} />
    <Route path={`${routeConstants.biomarkerDetail}:id`} element={<BiomarkerDetail/>} />
    <Route path={`${routeConstants.canonicalList}:id`} element={<CanonicalList/>} />
    <Route path={routeConstants.ontologyViewer} element={<OntologyViewer/>} />
    <Route path={routeConstants.controlledVocabulary} element={<ControlledVocabulary/>} />
    {/* Keep path='/' at the bottom */}
    <Route path={routeConstants.home} element={<Home/>} />
    <Route path={routeConstants.default} element={<Home/>} />
  </Switch>
);

export default BiomarkerRoutes;
