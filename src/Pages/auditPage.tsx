import React, { useState, useMemo } from "react";
import { Activity, Users, TrendingUp, Clock, Search, Download, PlusCircle, Edit3, Trash2, Package, ShoppingCart, UserCog, ChevronLeft, ChevronRight } from "lucide-react"; 
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"; 
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ResponsiveContainer, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Line } from "recharts";

const generateAuditLogs = () => {
  const actions = ["Added Item", "Updated Stock", "Deleted Item", "Added Supplier", "Updated Supplier", "Deleted Supplier", "Stock Received", "Stock Consumed", "User Login", "Role Changed"];
  const users = ["Admin", "Manager", "Staff", "Supervisor"];
  const entities = ["Coffee Beans", "Milk Pack", "Sugar", "Tea Leaves", "ABC Traders", "FreshDairy Co.", "SupplyHub Ltd", "Old Snack Pack"];
  const statuses = ["Success", "Warning", "Error"];

  const logs = [];
  for (let i = 0; i < 50; i++) {
    const date = new Date();
    date.setHours(date.getHours() - Math.floor(Math.random() * 168));
    const action = actions[Math.floor(Math.random() * actions.length)];
    let details = "";
    if (action.includes("Stock")) {
      details = `Quantity: ${Math.floor(Math.random() * 50)} → ${Math.floor(Math.random() * 100)}`;
    } else if (action.includes("Supplier")) {
      details = `Contact: +91 ${Math.floor(Math.random() * 9000000000 + 1000000000)}`;
    } else if (action === "Role Changed") {
      details = `Role: Staff → Manager`;
    }
    logs.push({
      id: i + 1,
      timestamp: date.getTime(),
      user: users[Math.floor(Math.random() * users.length)],
      action,
      entity: entities[Math.floor(Math.random() * entities.length)],
      details,
      status: statuses[Math.floor(Math.random() * statuses.length)],
    });
  }
  return logs.sort((a, b) => b.timestamp - a.timestamp);
};

interface AuditLog {
  id: number;
  timestamp: number;
  user: string;
  action: string;
  entity: string;
  details: string;
  status: string;
}

const Audit = () => {
  const [logs] = useState<AuditLog[]>(generateAuditLogs());
  const [searchTerm, setSearchTerm] = useState("");
  const [filterAction, setFilterAction] = useState("All");
  const [filterUser, setFilterUser] = useState("All");
  const [dateRange, setDateRange] = useState("7");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const metrics = useMemo(() => {
    const actionCounts: Record<string, number> = {};
    logs.forEach((log) => {
      actionCounts[log.action] = (actionCounts[log.action] || 0) + 1;
    });
    const mostCommon = Object.entries(actionCounts).sort((a, b) => b[1] - a[1])[0];
    return {
      totalLogs: logs.length,
      mostCommonAction: mostCommon ? mostCommon[0] : "None",
      activeUsers: new Set(logs.map((log) => log.user)).size,
      lastActivity: logs.length > 0 ? new Date(logs[0].timestamp) : null,
    };
  }, [logs]);

  const chartData = useMemo(() => {
    const cutoffTime = Date.now() - parseInt(dateRange) * 24 * 60 * 60 * 1000;
    const filtered = logs.filter(log => log.timestamp >= cutoffTime);
    
    const grouped = filtered.reduce((acc, log) => {
      const date = new Date(log.timestamp).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
      acc[date] = (acc[date] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    return Object.entries(grouped).map(([date, activities]) => ({ date, activities })).sort((a, b) => {
      const dateA = new Date(a.date + ' 2024');
      const dateB = new Date(b.date + ' 2024');
      return dateA.getTime() - dateB.getTime();
    });
  }, [logs, dateRange]);

  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = log.action.toLowerCase().includes(searchLower) || log.user.toLowerCase().includes(searchLower) || log.entity.toLowerCase().includes(searchLower) || log.details.toLowerCase().includes(searchLower);
      const matchesAction = filterAction === "All" || log.action === filterAction;
      const matchesUser = filterUser === "All" || log.user === filterUser;
      return matchesSearch && matchesAction && matchesUser;
    });
  }, [logs, searchTerm, filterAction, filterUser]);

  const totalPages = Math.ceil(filteredLogs.length / itemsPerPage);
  const paginatedLogs = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredLogs.slice(start, start + itemsPerPage);
  }, [filteredLogs, currentPage]);

  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterAction, filterUser]);

  const uniqueActions = ["All", ...new Set(logs.map((log) => log.action))];
  const uniqueUsers = ["All", ...new Set(logs.map((log) => log.user))];

  const getActionIcon = (action: string) => {
    if (action.includes("Added")) return <PlusCircle className="w-4 h-4" />;
    if (action.includes("Updated")) return <Edit3 className="w-4 h-4" />;
    if (action.includes("Deleted")) return <Trash2 className="w-4 h-4" />;
    if (action.includes("Stock")) return <Package className="w-4 h-4" />;
    if (action.includes("Supplier")) return <ShoppingCart className="w-4 h-4" />;
    if (action.includes("User") || action.includes("Role")) return <UserCog className="w-4 h-4" />;
    return <Activity className="w-4 h-4" />;
  };

  const getActionVariant = (action: string): "default" | "secondary" | "destructive" | "outline" => {
    if (action.includes("Added")) return "default";
    if (action.includes("Updated")) return "secondary";
    if (action.includes("Deleted")) return "destructive";
    return "outline";
  };

  const getStatusVariant = (status: string): "default" | "secondary" | "destructive" | "outline" => {
    if (status === "Success") return "default";
    if (status === "Warning") return "secondary";
    if (status === "Error") return "destructive";
    return "outline";
  };

  const formatIndianDateTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  };

  const formatIndianTime = (date: Date) => {
    return date.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  };

  const exportToCSV = () => {
    const csvContent = ['Timestamp,Action,User,Entity,Details,Status', ...filteredLogs.map(log => `"${formatIndianDateTime(log.timestamp)}","${log.action}","${log.user}","${log.entity}","${log.details}","${log.status}"`)].join('\n');
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `audit_logs_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <p className="text-muted-foreground">Track and monitor all system activities and user actions</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Activities</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.totalLogs}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.activeUsers}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Most Common</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold">{metrics.mostCommonAction}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Last Activity</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-sm font-bold">{metrics.lastActivity ? formatIndianTime(metrics.lastActivity) : "N/A"}</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Activity Over Time</CardTitle>
                <CardDescription>View activity trends and patterns</CardDescription>
              </div>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">Last 7 Days</SelectItem>
                  <SelectItem value="14">Last 14 Days</SelectItem>
                  <SelectItem value="30">Last 30 Days</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="date" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--background))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
                <Line type="monotone" dataKey="activities" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ fill: "hsl(var(--primary))" }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="grid gap-4 md:grid-cols-4">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search logs..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-8" />
              </div>
              <Select value={filterAction} onValueChange={setFilterAction}>
                <SelectTrigger><SelectValue placeholder="Filter by action" /></SelectTrigger>
                <SelectContent>{uniqueActions.map((action) => (<SelectItem key={action} value={action}>{action}</SelectItem>))}</SelectContent>
              </Select>
              <Select value={filterUser} onValueChange={setFilterUser}>
                <SelectTrigger><SelectValue placeholder="Filter by user" /></SelectTrigger>
                <SelectContent>{uniqueUsers.map((user) => (<SelectItem key={user} value={user}>{user}</SelectItem>))}</SelectContent>
              </Select>
              <Button onClick={exportToCSV} className="w-full"><Download className="mr-2 h-4 w-4" />Export CSV</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity Timeline</CardTitle>
            <CardDescription>Latest system activities and user actions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredLogs.slice(0, 5).map((log) => (
                <div key={log.id} className="flex items-start gap-4 pb-4 border-b last:border-0">
                  <div className="mt-1">{getActionIcon(log.action)}</div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold">{log.user}</span>
                      <span className="text-muted-foreground">{log.action.toLowerCase()}</span>
                      <span className="font-medium">{log.entity}</span>
                    </div>
                    {log.details && <p className="text-sm text-muted-foreground">{log.details}</p>}
                    <p className="text-xs text-muted-foreground">{formatIndianDateTime(log.timestamp)}</p>
                  </div>
                  <Badge variant={getStatusVariant(log.status)}>{log.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Detailed Activity Log</CardTitle>
            <CardDescription>Showing {((currentPage - 1) * itemsPerPage) + 1}-{Math.min(currentPage * itemsPerPage, filteredLogs.length)} of {filteredLogs.length} activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr className="border-b">
                    <th className="px-4 py-3 text-left text-sm font-medium">Timestamp</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">User</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Action</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Entity</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Details</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedLogs.length > 0 ? paginatedLogs.map((log) => (
                    <tr key={log.id} className="border-b hover:bg-muted/50">
                      <td className="px-4 py-3 font-mono text-sm">{formatIndianDateTime(log.timestamp)}</td>
                      <td className="px-4 py-3 font-medium">{log.user}</td>
                      <td className="px-4 py-3"><Badge variant={getActionVariant(log.action)} className="gap-1">{getActionIcon(log.action)}{log.action}</Badge></td>
                      <td className="px-4 py-3">{log.entity}</td>
                      <td className="px-4 py-3 text-muted-foreground">{log.details || "—"}</td>
                      <td className="px-4 py-3"><Badge variant={getStatusVariant(log.status)}>{log.status}</Badge></td>
                    </tr>
                  )) : (
                    <tr><td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">No activities found matching your filters</td></tr>
                  )}
                </tbody>
              </table>
            </div>
            
            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-4">
                <div className="text-sm text-muted-foreground">Page {currentPage} of {totalPages}</div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>
                    <ChevronLeft className="h-4 w-4 mr-1" />Previous
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>
                    Next<ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="text-center text-sm text-muted-foreground">
          <p>Retention Policy: Logs are kept for 90 days • Last updated: {new Date().toLocaleString("en-IN")}</p>
        </div>
      </div>
    </div>
  );
};

export default Audit;