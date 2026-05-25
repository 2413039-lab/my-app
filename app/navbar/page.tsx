export default function Navbar() {
  return (
    <section className="flex h-screen bg-purple-200">
      
      {/* Sidebar */}
      <div className="bg-blue-950 p-4 w-64">

        {/* Logo */}
        <h1 className="text-white text-2xl font-bold text-center">
          Codingle
        </h1>

        {/* Main Menu */}
        <div className="w-56 mt-4">
          <p className="text-[14px] font-bold text-white">
            Main Menu
          </p>

          <div className="mt-1 flex flex-col gap-2">
            <button>
                <img src="layout-dashboard.svg" alt="" />
            </button>
            <button>
                <img src="file-analytics.svg" alt="" />
            </button>
            <button>
                <img src="chart-histogram.svg" alt="" />
            </button>
          </div>
        </div>

        {/* General */}
        <div className="w-56 mt-4">
          <p className="text-[14px] font-bold text-white">
            General
          </p>

          <div className="mt-1 flex flex-col gap-2">
                <button>
                    <img src="folder.svg" alt="" />
                </button>
                <button>
                    <img src="users-group.svg" alt="" />
                </button>
                <button>
                    <img src="flag.svg" alt="" />
                </button>
          </div>
        </div>

        {/* Account */}
        <div className="w-56 mt-4">
          <p className="text-[14px] font-bold text-white">
            Account
          </p>

          <div className="mt-1 flex flex-col gap-2">
            <button>
                <img src="user-square-rounded.svg" alt="" />
            </button>
            <button>
                <img src="settings.svg" alt="" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}