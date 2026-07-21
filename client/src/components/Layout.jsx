import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import BackgroundBlobs from "./BackgroundBlobs";

function Layout({ children, title = "Dashboard" }) {
  return (
    <div className="min-h-screen relative">
      <BackgroundBlobs />
      <Sidebar />
      <div className="md:pl-24">
        <TopBar title={title} />
        <main className="px-6 md:pr-6 pb-10">{children}</main>
      </div>
    </div>
  );
}

export default Layout;
