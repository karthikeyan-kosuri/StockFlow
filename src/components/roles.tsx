import React, { useState } from 'react';
import { X, Edit, Trash2, UserPlus, Check } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// Types
type Role = 'Admin' | 'Manager' | 'Staff';

type Permissions = {
  canViewInventory: boolean;
  canEditStock: boolean;
  canAddProduct: boolean;
  canDeleteProduct: boolean;
  canManageUsers: boolean;
};

type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  permissions: Permissions;
};

// Reusable Toggle Switch Component
const ToggleSwitch = ({ 
  checked, 
  onChange, 
  label 
}: { 
  checked: boolean; 
  onChange: (checked: boolean) => void; 
  label: string;
}) => {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-sm font-medium text-gray-700">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
          checked ? 'bg-blue-600' : 'bg-gray-300'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
};

// Reusable Role Badge Component
const RoleBadge = ({ role }: { role: Role }) => {
  const styles = {
    Admin: 'bg-purple-100 text-purple-800 border-purple-300',
    Manager: 'bg-blue-100 text-blue-800 border-blue-300',
    Staff: 'bg-gray-100 text-gray-800 border-gray-300'
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[role]}`}>
      {role}
    </span>
  );
};

// Toast Notification Component
const Toast = ({ 
  message, 
  type = 'success', 
  onClose 
}: { 
  message: string; 
  type?: 'success' | 'error' | 'info'; 
  onClose: () => void;
}) => {
  const styles = {
    success: 'bg-green-50 text-green-800 border-green-200',
    error: 'bg-red-50 text-red-800 border-red-200',
    info: 'bg-blue-50 text-blue-800 border-blue-200'
  };

  React.useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-lg border shadow-lg ${styles[type]}`}>
      {type === 'success' && <Check className="w-5 h-5" />}
      <span className="text-sm font-medium">{message}</span>
      <button onClick={onClose} className="ml-2">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

// Manage User Modal Component
const ManageUserModal = ({ 
  user, 
  isOpen, 
  onClose, 
  onSave, 
  onDelete 
}: {
  user: User | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (user: User) => void;
  onDelete: (userId: string) => void;
}) => {
  const [editedUser, setEditedUser] = useState<User | null>(user);

  React.useEffect(() => {
    setEditedUser(user);
  }, [user]);

  if (!editedUser) return null;

  const handlePermissionToggle = (permission: keyof Permissions) => {
    setEditedUser({
      ...editedUser,
      permissions: {
        ...editedUser.permissions,
        [permission]: !editedUser.permissions[permission]
      }
    });
  };

  const handleRoleChange = (newRole: Role) => {
    setEditedUser({
      ...editedUser,
      role: newRole
    });
  };

  const handleSave = () => {
    onSave(editedUser);
    onClose();
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${editedUser.name}?`)) {
      onDelete(editedUser.id);
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Manage User</DialogTitle>
          <DialogDescription>
            Edit role, permissions, or delete user
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* User Info */}
          <div className="space-y-2">
            <div>
              <p className="text-sm text-gray-500">Name</p>
              <p className="font-medium">{editedUser.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-medium">{editedUser.email}</p>
            </div>
          </div>

          {/* Role Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Role</label>
            <Select value={editedUser.role} onValueChange={handleRoleChange}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Admin">Admin</SelectItem>
                <SelectItem value="Manager">Manager</SelectItem>
                <SelectItem value="Staff">Staff</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Permissions */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Permissions</label>
            <div className="space-y-1 border rounded-lg p-3 bg-gray-50">
              <ToggleSwitch
                checked={editedUser.permissions.canViewInventory}
                onChange={() => handlePermissionToggle('canViewInventory')}
                label="Can View Inventory"
              />
              <ToggleSwitch
                checked={editedUser.permissions.canEditStock}
                onChange={() => handlePermissionToggle('canEditStock')}
                label="Can Edit Stock"
              />
              <ToggleSwitch
                checked={editedUser.permissions.canAddProduct}
                onChange={() => handlePermissionToggle('canAddProduct')}
                label="Can Add Product"
              />
              <ToggleSwitch
                checked={editedUser.permissions.canDeleteProduct}
                onChange={() => handlePermissionToggle('canDeleteProduct')}
                label="Can Delete Product"
              />
              <ToggleSwitch
                checked={editedUser.permissions.canManageUsers}
                onChange={() => handlePermissionToggle('canManageUsers')}
                label="Can Manage Users"
              />
            </div>
          </div>

          {/* Delete User Button */}
          <Button
            onClick={handleDelete}
            variant="destructive"
            className="w-full"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Delete User
          </Button>
        </div>

        {/* Footer Actions */}
        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button onClick={onClose} variant="outline">
            Cancel
          </Button>
          <Button onClick={handleSave}>
            Save Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

// Main User Management Component
export default function RolesSection() {
  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      role: 'Admin',
      permissions: {
        canViewInventory: true,
        canEditStock: true,
        canAddProduct: true,
        canDeleteProduct: true,
        canManageUsers: true
      }
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane@example.com',
      role: 'Manager',
      permissions: {
        canViewInventory: true,
        canEditStock: true,
        canAddProduct: true,
        canDeleteProduct: false,
        canManageUsers: false
      }
    },
    {
      id: '3',
      name: 'Bob Wilson',
      email: 'bob@example.com',
      role: 'Staff',
      permissions: {
        canViewInventory: true,
        canEditStock: false,
        canAddProduct: false,
        canDeleteProduct: false,
        canManageUsers: false
      }
    }
  ]);

  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleSaveUser = (updatedUser: User) => {
    setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
    setToast({ message: 'User updated successfully!', type: 'success' });
  };

  const handleDeleteUser = (userId: string) => {
    setUsers(users.filter(u => u.id !== userId));
    setToast({ message: 'User deleted successfully!', type: 'success' });
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen p-2">
      <div className="max-w-full mx-auto">
        {/* Search and Add User */}
        <Card className="p-6 mb-6">
          <div className="flex gap-4">
            <Input
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
            />
            <Button>
              <UserPlus className="w-4 h-4 mr-2" />
              Add User
            </Button>
          </div>
        </Card>

        {/* Users Table */}
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Permissions
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium text-gray-900">{user.name}</div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <RoleBadge role={user.role} />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {Object.entries(user.permissions).filter(([_, value]) => value).length} active
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEditUser(user)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Manage User Modal */}
        <ManageUserModal
          user={selectedUser}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveUser}
          onDelete={handleDeleteUser}
        />

        {/* Toast Notifications */}
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </div>
    </div>
  );
}