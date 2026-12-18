
import React, { useEffect, useMemo, useState } from "react";
import {LayoutDashboard,ShoppingBag,Package,Users,Tags,IndianRupee,Search,Bell, Menu,X,Plus,Pencil,Trash2,LogOut,TrendingUp,Eye,} from "lucide-react";
import API from "../api/axios";

function AdminDashboard() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Products", icon: Package },
    { name: "Orders", icon: ShoppingBag },
    { name: "Customers", icon: Users },
    { name: "Categories", icon: Tags },
  ];

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/products");
      const result = response.data;

      const list = Array.isArray(result)
        ? result
        : result.products || result.data || [];

      setProducts(list);
    } catch (err) {
      console.error(err);
      setError("Products load nahi ho paaye.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      `${product.name || ""} ${product.brand || ""} ${product.category || ""}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [products, search]);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Kya tum sach mein ye product delete karna chahti ho?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/products/${id}`);
      setProducts((previous) =>
        previous.filter((product) => product._id !== id && product.id !== id)
      );
    } catch (err) {
      console.error(err);
      alert("Product delete nahi hua. Admin login aur API permission check karo.");
    }
  };

  const stats = [
    {
      title: "Total Products",
      value: products.length,
      icon: Package,
      color: "bg-pink-100 text-pink-600",
    },
    {
      title: "Total Orders",
      value: "API pending",
      icon: ShoppingBag,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Total Customers",
      value: "API pending",
      icon: Users,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Total Revenue",
      value: "API pending",
      icon: IndianRupee,
      color: "bg-green-100 text-green-600",
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen bg-[#f6f7fb] flex">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-50 h-screen w-64 bg-white border-r border-gray-200 flex flex-col transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="h-20 px-6 flex items-center justify-between border-b">
          <h1 className="text-2xl font-extrabold text-pink-600">
            MYNTRA<span className="text-gray-800">.</span>
            <span className="block text-[10px] tracking-[4px] text-gray-400">
              ADMIN PANEL
            </span>
          </h1>

          <button
            className="md:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X />
          </button>
        </div>

        <div className="px-5 py-6">
          <p className="text-[11px] font-bold tracking-widest text-gray-400 mb-4">
            MENU
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = activePage === item.name;

              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActivePage(item.name);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition ${
                    active
                      ? "bg-pink-500 text-white shadow-md shadow-pink-200"
                      : "text-gray-500 hover:bg-pink-50 hover:text-pink-600"
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto p-5 border-t">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-red-500 hover:bg-red-50 rounded-lg"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">

        {/* Topbar */}
        <header className="h-20 bg-white border-b px-4 md:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden"
            >
              <Menu />
            </button>

            <div>
              <h2 className="font-bold text-xl text-gray-800">
                {activePage}
              </h2>
              <p className="text-xs text-gray-400">
                Welcome to Myntra Admin
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative text-gray-500">
              <Bell size={21} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-pink-500 rounded-full" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center font-bold">
                A
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-bold">Admin</p>
                <p className="text-xs text-gray-400">Administrator</p>
              </div>
            </div>
          </div>
        </header>

        <div className="p-4 md:p-8">

          {/* Dashboard */}
          {activePage === "Dashboard" && (
            <>
              <div className="flex flex-wrap justify-between items-center gap-3 mb-7">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    Dashboard Overview
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Manage your Myntra store from here.
                  </p>
                </div>

                <button
                  onClick={fetchProducts}
                  className="bg-pink-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-pink-600"
                >
                  Refresh Data
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
                {stats.map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={stat.title}
                      className="bg-white rounded-xl p-5 shadow-sm border border-gray-100"
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-sm text-gray-500">
                            {stat.title}
                          </p>
                          <h3 className="text-2xl font-extrabold mt-2 text-gray-800">
                            {stat.value}
                          </h3>
                        </div>

                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}>
                          <Icon size={23} />
                        </div>
                      </div>

                      <p className="text-xs text-gray-400 mt-4">
                        {stat.title === "Total Products"
                          ? "Live data from products API"
                          : "Connect backend API to show data"}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Welcome Card */}
              <div className="bg-gradient-to from-pink-500 to-rose-400 rounded-2xl p-7 md:p-9 text-white mb-8">
                <div className="flex flex-wrap justify-between items-center gap-5">
                  <div>
                    <p className="text-pink-100 text-sm font-semibold">
                      MYNTRA STORE MANAGEMENT
                    </p>
                    <h2 className="text-2xl md:text-3xl font-extrabold mt-2">
                      Welcome Back, Admin!
                    </h2>
                    <p className="text-pink-100 text-sm mt-2">
                      Your store products are ready to manage.
                    </p>
                  </div>

                  <Package size={65} className="opacity-80" />
                </div>
              </div>

              {/* Recent Products */}
              <ProductTable
                products={products.slice(0, 5)}
                loading={loading}
                error={error}
                onDelete={handleDelete}
                onViewAll={() => setActivePage("Products")}
              />
            </>
          )}

          {/* Products */}
          {activePage === "Products" && (
            <>
              <div className="flex flex-wrap justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl font-bold">All Products</h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Manage your store inventory.
                  </p>
                </div>

                <button
                  onClick={() => alert("Add Product form will be connected next.")}
                  className="flex items-center gap-2 bg-pink-500 text-white px-4 py-3 rounded-lg text-sm font-bold"
                >
                  <Plus size={18} />
                  Add Product
                </button>
              </div>

              <div className="bg-white rounded-xl p-4 mb-5 border flex items-center gap-3">
                <Search size={19} className="text-gray-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search product, brand or category..."
                  className="outline-none w-full text-sm"
                />
              </div>

              <ProductTable
                products={filteredProducts}
                loading={loading}
                error={error}
                onDelete={handleDelete}
              />
            </>
          )}

          {/* Other Sections */}
          {["Orders", "Customers", "Categories"].includes(activePage) && (
            <div className="bg-white rounded-xl p-10 text-center border">
              <Eye size={40} className="mx-auto text-pink-500 mb-4" />
              <h2 className="text-xl font-bold text-gray-800">
                {activePage} Management
              </h2>
              <p className="text-sm text-gray-500 mt-2">
                Is section ko backend API se connect karna abhi baaki hai.
              </p>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}

function ProductTable({ products, loading, error, onDelete, onViewAll }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="flex justify-between items-center p-5 border-b">
        <div>
          <h3 className="font-bold text-gray-800">Products</h3>
          <p className="text-xs text-gray-400 mt-1">
            Products available in your store
          </p>
        </div>

        {onViewAll && (
          <button
            onClick={onViewAll}
            className="text-pink-500 text-sm font-bold"
          >
            View All
          </button>
        )}
      </div>

      {loading ? (
        <p className="p-8 text-center text-gray-500">Loading products...</p>
      ) : error ? (
        <p className="p-8 text-center text-red-500">{error}</p>
      ) : products.length === 0 ? (
        <p className="p-8 text-center text-gray-500">No products available.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[650px">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="p-4">Product</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Stock</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr
                  key={product._id || product.id}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-12 h-14 object-cover rounded bg-gray-100"
                        onError={(e) => {
                          e.currentTarget.style.visibility = "hidden";
                        }}
                      />
                      <div>
                        <p className="font-bold text-sm">
                          {product.name || product.brand}
                        </p>
                        <p className="text-xs text-gray-400">
                          {product.brand}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="p-4 text-sm text-gray-600">
                    {product.category || "-"}
                  </td>

                  <td className="p-4 text-sm font-bold">
                    ₹{product.price ?? "-"}
                  </td>

                  <td className="p-4 text-sm">
                    {product.stock ?? "-"}
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() => alert("Edit Product form will be connected next.")}
                      className="text-blue-500 mr-3"
                      title="Edit"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      onClick={() => onDelete(product._id || product.id)}
                      className="text-red-500"
                      title="Delete"
                    >
                      <Trash2 size={17} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
