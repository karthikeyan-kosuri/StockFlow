// define permission-group shape (extend as needed)
export interface PermissionGroup {
  view?: boolean;
  add?: boolean;
  edit?: boolean;
  delete?: boolean;
}

// full permissions schema for a role
export interface PermissionSchema {
  add_manager: boolean;
  users: PermissionGroup;
  audit_log: PermissionGroup;
  inventory: PermissionGroup;
  reports: PermissionGroup;
  alerts: PermissionGroup;
  suppliers: PermissionGroup;
}

// roles container type
export type RolesConfig = {
  roles: Record<"admin" | "manager", PermissionSchema>;
};

// actual config (now typed to accept booleans)
export const rolesConfig: RolesConfig = {
  roles: {
    admin: {
      add_manager: true,
      users: { view: true, add: true, edit: true, delete: true },
      audit_log: { view: true },
      inventory: { view: true, add: true, edit: true, delete: true },
      reports: { view: true },
      alerts: { view: true,delete: true },
      suppliers: { view: true, add: true, edit: true, delete: true},
    },
    manager: {
      add_manager: false,
      users: { view: true, add: true, edit: true, delete: false },
      audit_log: { view: true },
      inventory: { view: true, add: true, edit: true, delete: true},
      reports: { view: true},
      alerts: { view: true, delete: true },
      suppliers: { view: true, add: true, edit: true, delete: true},
    },
  },
};
