"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Plus, ChevronDown, Settings, Users } from "lucide-react"

interface Workspace {
  id: string
  name: string
  description: string
  type: "personal" | "team"
  teamMembers?: number
  collections: number
  requests: number
  createdAt: string
}

interface WorkspaceManagerProps {
  currentWorkspace: Workspace
  workspaces: Workspace[]
  onWorkspaceChange: (workspace: Workspace) => void
  onCreateWorkspace: (workspace: Omit<Workspace, "id" | "createdAt">) => void
  onEditWorkspace: (id: string, updates: Partial<Workspace>) => void
  onDeleteWorkspace: (id: string) => void
}

export function WorkspaceManager({
  currentWorkspace,
  workspaces,
  onWorkspaceChange,
  onCreateWorkspace,
  onEditWorkspace,
  onDeleteWorkspace,
}: WorkspaceManagerProps) {
  if (!currentWorkspace) {
    return <div className="p-4">No workspace selected.</div>;
  }
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [newWorkspace, setNewWorkspace] = useState({
    name: "",
    description: "",
    type: "personal" as "personal" | "team",
  })

  const handleCreateWorkspace = () => {
    if (newWorkspace.name.trim()) {
      onCreateWorkspace({
        ...newWorkspace,
        collections: 0,
        requests: 0,
        teamMembers: newWorkspace.type === "team" ? 1 : undefined,
      })
      setNewWorkspace({ name: "", description: "", type: "personal" })
      setIsCreateOpen(false)
    }
  }

  return (
    <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
      <div className="flex items-center space-x-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-auto p-0 hover:bg-transparent">
              <div className="flex items-center space-x-2">
                <div className="text-left">
                  <h1 className="text-xl font-bold text-sidebar-foreground font-[family-name:var(--font-playfair)]">
                    {currentWorkspace.name}
                  </h1>
                  <div className="flex items-center space-x-2">
                    <Badge variant={currentWorkspace.type === "team" ? "default" : "secondary"} className="text-xs">
                      {currentWorkspace.type === "team" ? "Team" : "Personal"}
                    </Badge>
                    {currentWorkspace.type === "team" && (
                      <span className="text-xs text-sidebar-foreground/70">{currentWorkspace.teamMembers} members</span>
                    )}
                  </div>
                </div>
                <ChevronDown className="w-4 h-4 text-sidebar-foreground/70" />
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-80">
            <div className="p-2">
              <div className="text-xs font-medium text-muted-foreground mb-2">WORKSPACES</div>
              {workspaces.map((workspace) => (
                <DropdownMenuItem
                  key={workspace.id}
                  className="flex items-center justify-between p-3 cursor-pointer"
                  onClick={() => onWorkspaceChange(workspace)}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center">
                      <span className="text-sm font-semibold text-primary">
                        {workspace.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium">{workspace.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {workspace.collections} collections • {workspace.requests} requests
                      </div>
                    </div>
                  </div>
                  {workspace.id === currentWorkspace.id && <div className="w-2 h-2 rounded-full bg-primary" />}
                </DropdownMenuItem>
              ))}
            </div>
            <DropdownMenuSeparator />
            <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
              <DialogTrigger asChild>
                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Workspace
                </DropdownMenuItem>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Workspace</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="workspace-name">Workspace Name</Label>
                    <Input
                      id="workspace-name"
                      placeholder="My Lab"
                      value={newWorkspace.name}
                      onChange={(e) => setNewWorkspace({ ...newWorkspace, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="workspace-description">Description (Optional)</Label>
                    <Textarea
                      id="workspace-description"
                      placeholder="Describe your workspace..."
                      value={newWorkspace.description}
                      onChange={(e) => setNewWorkspace({ ...newWorkspace, description: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="workspace-type">Workspace Type</Label>
                    <Select
                      value={newWorkspace.type}
                      onValueChange={(value: "personal" | "team") => setNewWorkspace({ ...newWorkspace, type: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="personal">Personal</SelectItem>
                        <SelectItem value="team">Team</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleCreateWorkspace}>Create Workspace</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex items-center space-x-2">
        <Button variant="ghost" size="sm">
          <Users className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Settings className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
