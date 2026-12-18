
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

// Common Components
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import HomeLiving from "./Components/HomeLiving";

// Home Components
import MenBanner from "./Components/MenBanner";
import OMGDeals from "./Components/OMGDeals";
import ShopByCategory from "./Components/ShopByCategory";

// Collection Pages
import Men from "./Pages/Men";
import Women from "./Pages/Women";
import Kids from "./Pages/Kids";
import GenZ from "./Pages/Genz";
import Studio from "./Pages/Studio";
import Beauty from "./Pages/Beauty";
import Product from "./pages/Product";
import AdminDashboard from "./Pages/AdminDashboard";

// Collection Component
import CollectionPage from "./Components/CollectionPage";

// Collection Data Function
import { getCollectionPageData } from "./data/collectionData";

// Account Pages
import Profile from "./Pages/Profile";
import Wishlist from "./Pages/Wishlist";
import Bag from "./Pages/Bag";

// ================= HOME PAGE =================

function Home() {
  return (
    <>
      <MenBanner />
      <OMGDeals />
      <ShopByCategory />
    </>
  );
}

// ================= PRODUCTS PAGE =================

function Products() {
  const params = new URLSearchParams(window.location.search);

  const category = params.get("category");
  const search = params.get("search");

  const title = search || category || "All Products";

  // Get correct collection data
  const selectedData = getCollectionPageData(title);

  console.log("Selected Category:", title);
  console.log("Selected Data:", selectedData);
  console.log("Products:", selectedData.products);

  return (
    <div className="min-h-screen bg-white">

      <CollectionPage data={selectedData} />

    </div>
  );
}

// ================= LAYOUT =================

function AppLayout() {
  const location = useLocation();

  const hideNavbar =
    location.pathname === "/bag" ||
    location.pathname === "/cart";

  const hideFooter =
    location.pathname === "/bag" ||
    location.pathname === "/cart";

  return (
    <div className="min-h-screen w-full bg-white">

      {!hideNavbar && <Navbar />}

      <main className="w-full">

        <Routes>

          {/* HOME */}
          <Route path="/" element={<Home />} />

          {/* MEN */}
          <Route path="/men" element={<Men />} />
          <Route path="/category/men" element={<Men />} />

          {/* WOMEN */}
          <Route path="/women" element={<Women />} />
          <Route path="/category/women" element={<Women />} />

          {/* KIDS */}
          <Route path="/kids" element={<Kids />} />
          <Route path="/category/kids" element={<Kids />} />

          {/* BEAUTY */}
          <Route path="/beauty" element={<Beauty />} />
          <Route path="/category/beauty" element={<Beauty />} />

          {/* HOME AND LIVING */}
          <Route
            path="/category/home-&-living"
            element={<HomeLiving />}
          />

          {/* GEN Z */}
          <Route path="/genz" element={<GenZ />} />

          {/* STUDIO */}
          <Route path="/studio" element={<Studio />} />

          {/* PRODUCT DETAILS */}
          <Route path="/product" element={<Product />} />

          {/* PRODUCT LISTING */}
          <Route path="/products" element={<Products />} />

          {/* PROFILE */}
          <Route path="/profile" element={<Profile />} />

          {/* WISHLIST */}
          <Route path="/wishlist" element={<Wishlist />} />

          {/* BAG */}
          <Route path="/bag" element={<Bag />} />
          <Route path="/cart" element={<Bag />} />

          {/* ADMIN DASHBOARD */}
           <Route path="/admin" element={<AdminDashboard />} />

        </Routes>

      </main>

      {!hideFooter && <Footer />}

    </div>
  );
}

// ================= MAIN APP =================

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
