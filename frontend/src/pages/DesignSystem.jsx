import {
  LayoutDashboard,
  ClipboardList,
  Users,
  Plus,
  Search,
  CircleCheck,
} from "lucide-react";

function DesignSystem() {
  return (
  <main className="min-h-screen w-full bg-background p-4 md:p-6">
  <div className="w-full">

        {/* Page Header */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="page-title">
              Office Task Management
            </h1>

            <p className="page-description">
              Premium dark theme - Design System
            </p>
          </div>

          <button className="btn-primary">
            <Plus size={18} />
            Add Task
          </button>
        </header>

        {/* Dashboard Cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="app-card">
            <LayoutDashboard
              className="mb-4 text-accent"
              size={24}
            />
            <p className="text-muted">Total Teams</p>
            <h2 className="mt-2 text-3xl font-semibold">
              3
            </h2>
          </div>

          <div className="app-card">
            <Users
              className="mb-4 text-accent"
              size={24}
            />
            <p className="text-muted">Employees</p>
            <h2 className="mt-2 text-3xl font-semibold">
              24
            </h2>
          </div>

          <div className="app-card">
            <ClipboardList
              className="mb-4 text-accent"
              size={24}
            />
            <p className="text-muted">Total Tasks</p>
            <h2 className="mt-2 text-3xl font-semibold">
              48
            </h2>
          </div>

        </section>

        {/* Button Preview */}
        <section className="app-card mt-6">
          <h2 className="mb-4 text-lg font-semibold">
            Buttons
          </h2>

          <div className="flex flex-wrap gap-3">
            <button className="btn-primary">
              Save Task
            </button>

            <button className="btn-secondary">
              Cancel
            </button>

            <button className="btn-primary" disabled>
              Disabled
            </button>
          </div>
        </section>

        {/* Input Preview */}
        <section className="app-card mt-6">
          <h2 className="mb-4 text-lg font-semibold">
            Form Elements
          </h2>

          <div className="max-w-md space-y-4">
            <div>
              <label
                htmlFor="employee-name"
                className="mb-2 block text-sm text-muted"
              >
                Employee Name
              </label>

              <input
                id="employee-name"
                className="input-field"
                placeholder="Enter employee name"
              />
            </div>

            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-3 text-muted"
              />

              <input
                aria-label="Search tasks"
                className="input-field pl-10"
                placeholder="Search tasks..."
              />
            </div>
          </div>
        </section>

        {/* Status Preview */}
        <section className="app-card mt-6">
          <h2 className="mb-4 text-lg font-semibold">
            Task Status
          </h2>

          <div className="flex flex-wrap gap-3">
            <span className="status-not-started">
              Not Started
            </span>

            <span className="status-ongoing">
              Ongoing
            </span>

            <span className="status-completed">
              Completed
            </span>
          </div>
        </section>

        {/* Setup Message */}
        <div className="mt-6 flex items-center gap-2 text-success">
          <CircleCheck size={18} />
          <p>Global design system setup completed!</p>
        </div>

      </div>
    </main>
  );
}

export default DesignSystem;