import { HashRouter, Route, Routes } from "react-router";
import { Account } from "./screens/Account";
import { AddProperty } from "./screens/AddProperty";
import { Assistant } from "./screens/Assistant";
import { Compare } from "./screens/Compare";
import { History } from "./screens/History";
import { Saved } from "./screens/Saved";
import { Deals } from "./screens/Deals";
import { Offer } from "./screens/Offer";
import { Owner } from "./screens/Owner";
import { DealPage } from "./screens/Deal";
import { Messages } from "./screens/Messages";
import { Review } from "./screens/Review";
import { Reels } from "./screens/Reels";
import { Mortgage } from "./screens/Mortgage";
import { Services } from "./screens/Services";
import { Home } from "./screens/Home";
import { Missing } from "./screens/Missing";
import { PropertyPage } from "./screens/Property";
import { Search } from "./screens/Search";
import { Verify } from "./screens/Verify";

export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/reels" element={<Reels />} />
        <Route path="/search" element={<Search />} />
        <Route path="/property/:id" element={<PropertyPage />} />
        <Route path="/saved" element={<Saved />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="/history/:id" element={<History />} />
        <Route path="/deals" element={<Deals />} />
        <Route path="/owner" element={<Owner />} />
        <Route path="/add" element={<AddProperty />} />
        <Route path="/edit/:id" element={<AddProperty key="edit" />} />
        <Route path="/account" element={<Account />} />
        <Route path="/verify" element={<Verify />} />
        <Route path="/services" element={<Services />} />
        <Route path="/mortgage" element={<Mortgage />} />
        <Route path="/assistant" element={<Assistant />} />
        <Route path="/offer/:id" element={<Offer />} />
        <Route path="/messages/:id" element={<Messages />} />
        <Route path="/deal/:id" element={<DealPage />} />
        <Route path="/review/:id" element={<Review />} />
        <Route path="*" element={<Missing />} />
      </Routes>
    </HashRouter>
  );
}
