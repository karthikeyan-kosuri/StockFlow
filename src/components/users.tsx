import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Edit2,
  Trash2,
  UserPlus,
  Search,
  Filter,
  Users,
  Shield,
  UserCheck,
  X,
} from "lucide-react";
import { ToggleSwitch } from "./ui/toggleswitch";
import { rolesConfig } from "@/Data/permissionconfig";

type RoleName = keyof typeof rolesConfig.roles;
type JsonPermissions = typeof rolesConfig.roles.admin;
type UIKey =
  | "addManager"
  | "deleteUser"
  | "auditlog"
  | "inventoryops"
  | "viewreports"
  | "alerts"
  | "supplierandbuyerops";
type UIPermissions = Record<UIKey, boolean>;

interface User {
  id?: number;
  name: string;
  email: string;
  role: string;
  organisationId: string;
  status: string;
  createdAt: string;
}

interface FormData {
  organisationId: string;
  email: string;
  role: string;
  permissions: JsonPermissions | [];
}

interface FormStatus {
  submitted: boolean;
  success: boolean;
  message: string;
}

// Bridges UI toggle keys to the nested permission structure expected by the backend
const uiToJsonMapping: Record<
  UIKey,
  {
    group: keyof JsonPermissions | "add_manager";
    mode: "groupAll" | "subfield";
    subfield?: string;
  }
> = {
  addManager: {
    group: "add_manager",
    mode: "subfield",
    subfield: "add_manager",
  },
  deleteUser: { group: "users", mode: "subfield", subfield: "delete" },
  auditlog: { group: "audit_log", mode: "groupAll" },
  inventoryops: { group: "inventory", mode: "groupAll" },
  viewreports: { group: "reports", mode: "groupAll" },
  alerts: { group: "alerts", mode: "groupAll" },
  supplierandbuyerops: { group: "suppliers", mode: "groupAll" },
};

export default function UsersSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showFilterDialog, setShowFilterDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);

  const [formData, setFormData] = useState<FormData>({
    organisationId: "",
    email: "",
    role: "",
    permissions: [],
  });

  const [UIPermissions, setUIPermissions] = useState<UIPermissions>({
    addManager: false,
    deleteUser: false,
    auditlog: false,
    inventoryops: false,
    viewreports: false,
    alerts: false,
    supplierandbuyerops: false,
  });

  const [hasCustomPermissions, setHasCustomPermissions] = useState(false);
  const [formStatus, setFormStatus] = useState<FormStatus>({
    submitted: false,
    success: false,
    message: "",
  });

  const stats = [
    { label: "Total Users", value: users.length.toString(), icon: Users },
    {
      label: "Active Users",
      value: users.filter((u) => u.status === "active").length.toString(),
      icon: UserCheck,
    },
    {
      label: "Managers & Admins",
      value: users
        .filter((u) => u.role === "manager" || u.role === "admin")
        .length.toString(),
      icon: Shield,
    },
  ];

  const API_BASE_URL =
    import.meta.env.MODE === "production"
      ? "https://stockflow-n9d1.onrender.com"
      : "http://localhost:3000";

  // Fetch users on mount
  useEffect(() => {
    fetchUsers();
  }, []);

  // Update UI permissions when role changes
  useEffect(() => {
    const role = formData.role as RoleName | "";
    if (!role) {
      setUIPermissions(uiFromJson(undefined));
      setHasCustomPermissions(false);
      return;
    }
    if (!hasCustomPermissions) {
      const roleJson = rolesConfig.roles[role];
      setUIPermissions(uiFromJson(roleJson));
    }
  }, [formData.role, hasCustomPermissions]);

  // Convert backend permission JSON into UI-friendly toggle states
  const uiFromJson = (
    jsonPerms?: Partial<JsonPermissions> & { add_manager?: boolean }
  ): UIPermissions => {
    const defaultUI: UIPermissions = {
      addManager: false,
      deleteUser: false,
      auditlog: false,
      inventoryops: false,
      viewreports: false,
      alerts: false,
      supplierandbuyerops: false,
    };

    if (!jsonPerms) return defaultUI;

    if ("add_manager" in jsonPerms)
      defaultUI.addManager = !!jsonPerms.add_manager;
    if ("users" in jsonPerms && jsonPerms.users)
      defaultUI.deleteUser = !!(jsonPerms as any).users.delete;

    const groupAll = (g: keyof JsonPermissions) => {
      const grp = (jsonPerms as any)[g];
      if (!grp || typeof grp !== "object") return false;
      return Object.values(grp).some(Boolean);
    };

    defaultUI.auditlog = groupAll("audit_log");
    defaultUI.inventoryops = groupAll("inventory");
    defaultUI.viewreports = groupAll("reports");
    defaultUI.alerts = groupAll("alerts");
    defaultUI.supplierandbuyerops = groupAll("suppliers");

    return defaultUI;
  };

  // Convert UI toggles back into the JSON payload shape the API expects
  const jsonFromUi = (
    ui: UIPermissions,
    baseTemplate?: JsonPermissions | null
  ): JsonPermissions => {
    const base: any = baseTemplate
      ? JSON.parse(JSON.stringify(baseTemplate))
      : JSON.parse(JSON.stringify(rolesConfig.roles.admin));

    (Object.keys(ui) as UIKey[]).forEach((k) => {
      const mapping = uiToJsonMapping[k];
      const val = ui[k];

      if (mapping.group === "add_manager" && mapping.mode === "subfield") {
        base.add_manager = !!val;
        return;
      }

      const groupKey = mapping.group as keyof JsonPermissions;
      if (mapping.mode === "groupAll") {
        if (base[groupKey] && typeof base[groupKey] === "object") {
          Object.keys(base[groupKey]).forEach((sub) => {
            base[groupKey][sub] = !!val;
          });
        } else {
          base[groupKey] = {};
          const reference = (rolesConfig.roles.admin as any)[groupKey];
          if (reference && typeof reference === "object") {
            Object.keys(reference).forEach((sub) => {
              base[groupKey][sub] = !!val;
            });
          }
        }
      } else if (mapping.mode === "subfield" && mapping.subfield) {
        if (!base[groupKey]) base[groupKey] = {};
        base[groupKey][mapping.subfield] = !!val;
      }
    });

    return base as JsonPermissions;
  };

  // Submit new user with merged role template + custom permission toggles
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const roleTemplate = formData.role
        ? rolesConfig.roles[formData.role as RoleName]
        : undefined;
      const finalPermissionsPayload = jsonFromUi(
        UIPermissions,
        roleTemplate ?? undefined
      );
      const payload = { ...formData, permissions: finalPermissionsPayload };

      const res = await fetch(`${API_BASE_URL}/api/dev/create-user`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(payload),
        credentials: "include",
      });
      const data = await res.json();

      if (res.ok) {
        setFormStatus({
          submitted: true,
          success: true,
          message: data.message || "User created successfully",
        });
      } else {
        setFormStatus({
          submitted: true,
          success: false,
          message: "Please enter valid details",
        });
      }
    } catch (error) {
      setFormStatus({
        submitted: false,
        success: false,
        message: "Something went wrong. Please try again later.",
      });
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleToggle = (key: UIKey) => {
    setUIPermissions((prev) => ({ ...prev, [key]: !prev[key] }));
    setHasCustomPermissions(true);
  };

  // Search across name/email/org ID
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.organisationId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setShowEditDialog(true);
  };

  const handleDeleteUser = (user: User) => {
    setSelectedUser(user);
    setShowDeleteDialog(true);
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/users/get-users`, {
        method: "GET",
        credentials: "include",
      });
      if (res.ok){
        const data = await res.json();
        setUsers(data);
      }
      else{
        return null;
      }
    } catch (error) {
      return null;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="flex flex-col w-full gap-6 bg-background min-h-screen">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-card rounded-lg p-5 shadow-sm border border-border hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </p>
                <p className="text-3xl font-bold text-foreground mt-1">
                  {stat.value}
                </p>
              </div>
              <div className="bg-primary p-3 rounded-lg">
                <stat.icon className="h-6 w-6 text-primary-foreground" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Card */}
      <div className="bg-card rounded-lg shadow-sm border border-border">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-6 border-b border-border">
          <div className="relative w-full sm:w-[350px]">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, email, or org ID..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <Button
              variant="outline"
              className="flex items-center gap-2"
              onClick={() => setShowFilterDialog(true)}
            >
              <Filter className="h-4 w-4" />
              <span className="hidden sm:inline">Filter</span>
            </Button>
            <Button
              className="flex items-center gap-2"
              onClick={() => setShowAddDialog(true)}
            >
              <UserPlus className="h-4 w-4" />
              <span className="hidden sm:inline">Add User</span>
            </Button>
          </div>
        </div>

        {/* Users Table */}
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-semibold">User</TableHead>
                <TableHead className="font-semibold">Org ID</TableHead>
                <TableHead className="font-semibold">Role</TableHead>
                <TableHead className="font-semibold">Status</TableHead>
                <TableHead className="font-semibold">Created At</TableHead>
                <TableHead className="text-right font-semibold">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user, index) => (
                  <TableRow key={index} className="hover:bg-muted/50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold text-sm">
                          {user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">
                            {user.name}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-foreground font-mono text-sm">
                        {user.organisationId}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          user.role === "admin"
                            ? "destructive"
                            : user.role === "manager"
                            ? "secondary"
                            : "outline"
                        }
                        className="capitalize"
                      >
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            user.status === "active"
                              ? "bg-green-500"
                              : "bg-muted-foreground"
                          }`}
                        ></span>
                        <span className="text-sm text-foreground capitalize">
                          {user.status}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-muted-foreground text-sm">
                        {formatDate(user.createdAt)}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEditUser(user)}
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteUser(user)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="text-center py-12 text-muted-foreground"
                  >
                    No users found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-4 border-t border-border bg-muted/30">
          <p className="text-sm text-muted-foreground">
            Showing{" "}
            <span className="font-medium text-foreground">
              {filteredUsers.length}
            </span>{" "}
            of{" "}
            <span className="font-medium text-foreground">{users.length}</span>{" "}
            users
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled>
              Previous
            </Button>
            <Button variant="outline" size="sm" disabled>
              Next
            </Button>
          </div>
        </div>
      </div>

      {/* Add User Dialog */}
      {showAddDialog && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setShowAddDialog(false)}
        >
          <div
            className="bg-card rounded-lg p-6 w-full max-w-3xl shadow-xl border border-border"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-foreground">
                Add New User
              </h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowAddDialog(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            {formStatus.submitted && (
              <div
                className={`p-2 my-3 border rounded-lg flex items-center justify-center ${
                  formStatus.success
                    ? "text-green-500 border-green-500"
                    : "text-red-500 border-red-500"
                }`}
              >
                {formStatus.message}
              </div>
            )}
            <form
              onSubmit={handleFormSubmit}
              className="grid grid-cols-2 gap-6"
            >
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">
                    Organisation ID
                  </label>
                  <Input
                    id="organisationId"
                    type="text"
                    placeholder="ORG-1234-TYU"
                    value={formData.organisationId}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="user@company.com"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">
                    Role
                  </label>
                  <select
                    id="role"
                    className="w-full px-3 py-2 bg-background border border-input rounded-md text-foreground"
                    onChange={handleInputChange}
                    value={formData.role}
                  >
                    <option value="">Select a role</option>
                    <option value="manager">Manager</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </div>
              <div>
                <h2 className="text-md font-medium mb-2">Permissions</h2>
                <div className="space-y-4">
                  <ToggleSwitch
                    label="Add Manager"
                    checked={UIPermissions.addManager}
                    onChange={() => handleToggle("addManager")}
                  />
                  <ToggleSwitch
                    label="Delete User"
                    checked={UIPermissions.deleteUser}
                    onChange={() => handleToggle("deleteUser")}
                  />
                  <ToggleSwitch
                    label="Audit Log Access"
                    checked={UIPermissions.auditlog}
                    onChange={() => handleToggle("auditlog")}
                  />
                  <ToggleSwitch
                    label="Inventory Operations"
                    checked={UIPermissions.inventoryops}
                    onChange={() => handleToggle("inventoryops")}
                  />
                  <ToggleSwitch
                    label="View Reports"
                    checked={UIPermissions.viewreports}
                    onChange={() => handleToggle("viewreports")}
                  />
                  <ToggleSwitch
                    label="Alerts"
                    checked={UIPermissions.alerts}
                    onChange={() => handleToggle("alerts")}
                  />
                  <ToggleSwitch
                    label="Supplier and Buyer operations"
                    checked={UIPermissions.supplierandbuyerops}
                    onChange={() => handleToggle("supplierandbuyerops")}
                  />
                </div>
              </div>
              <div className="flex flex-row gap-10 pt-2 justify-end col-span-2">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowAddDialog(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1">
                  Create User
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit User Dialog */}
      {showEditDialog && selectedUser && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setShowEditDialog(false)}
        >
          <div
            className="bg-card rounded-lg p-6 w-full max-w-md shadow-xl border border-border"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-foreground">Edit User</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowEditDialog(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">
                  Name
                </label>
                <Input defaultValue={selectedUser.name} />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">
                  Email
                </label>
                <Input type="email" defaultValue={selectedUser.email} />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">
                  Organisation ID
                </label>
                <Input defaultValue={selectedUser.organisationId} />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">
                  Role
                </label>
                <select
                  className="w-full px-3 py-2 bg-background border border-input rounded-md text-foreground"
                  defaultValue={selectedUser.role}
                >
                  <option value="staff">Staff</option>
                  <option value="manager">Manager</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">
                  Status
                </label>
                <select
                  className="w-full px-3 py-2 bg-background border border-input rounded-md text-foreground"
                  defaultValue={selectedUser.status}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <div className="flex gap-2 pt-4">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowEditDialog(false)}
                >
                  Cancel
                </Button>
                <Button
                  className="flex-1"
                  onClick={() => setShowEditDialog(false)}
                >
                  Save Changes
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {showDeleteDialog && selectedUser && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setShowDeleteDialog(false)}
        >
          <div
            className="bg-card rounded-lg p-6 w-full max-w-md shadow-xl border border-border"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-foreground">Delete User</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowDeleteDialog(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-muted-foreground mb-6">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-foreground">
                {selectedUser.name}
              </span>
              ? This action cannot be undone.
            </p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setShowDeleteDialog(false)}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                className="flex-1"
                onClick={() => setShowDeleteDialog(false)}
              >
                Delete User
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Filter Dialog */}
      {showFilterDialog && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setShowFilterDialog(false)}
        >
          <div
            className="bg-card rounded-lg p-6 w-full max-w-md shadow-xl border border-border"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-foreground">
                Filter Users
              </h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowFilterDialog(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">
                  Role
                </label>
                <select className="w-full px-3 py-2 bg-background border border-input rounded-md text-foreground">
                  <option value="">All Roles</option>
                  <option value="staff">Staff</option>
                  <option value="manager">Manager</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">
                  Status
                </label>
                <select className="w-full px-3 py-2 bg-background border border-input rounded-md text-foreground">
                  <option value="">All Statuses</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <div className="flex gap-2 pt-4">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowFilterDialog(false)}
                >
                  Clear
                </Button>
                <Button
                  className="flex-1"
                  onClick={() => setShowFilterDialog(false)}
                >
                  Apply Filters
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
