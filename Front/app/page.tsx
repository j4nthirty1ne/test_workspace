"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Settings } from "lucide-react";
import { WorkspaceManager } from "@/components/workspace-manager";
import { TeamManagement } from "@/components/team-management";
import { CollectionManager } from "@/components/collection-manager";
import { RequestBuilder } from "@/components/request-builder";
import type {
  Workspace,
  TeamMember,
  KeyValuePair,
  ApiRequest,
  Collection,
  CollectionFolder,
} from "@/types/restlab";

export default function RestLabPage() {
  // Fetch collections from backend
  const [collectionsBackend, setCollectionsBackend] = useState([]);
  useEffect(() => {
    fetch("http://localhost:8080/api/v1/collections")
      .then((res) => res.json())
      .then((data) => setCollectionsBackend(data));
  }, []);

  // Fetch folders from backend
  const [foldersBackend, setFoldersBackend] = useState([]);
  useEffect(() => {
    fetch("http://localhost:8080/api/v1/folders")
      .then((res) => res.json())
      .then((data) => setFoldersBackend(data));
  }, []);

  // Fetch API requests from backend
  const [apiRequestsBackend, setApiRequestsBackend] = useState([]);
  useEffect(() => {
    fetch("http://localhost:8080/api/v1/api-requests")
      .then((res) => res.json())
      .then((data) => setApiRequestsBackend(data));
  }, []);
  const [selectedRequest, setSelectedRequest] = useState<ApiRequest | null>(null)

  const [workspaces, setWorkspaces] = useState<Workspace[]>([
    {
      id: "1",
      name: "My Lab",
      description: "Personal API testing workspace",
      type: "personal",
      collections: 3,
      requests: 16,
      createdAt: new Date().toISOString(),
      teamMembers: 0,
    },
    {
      id: "2",
      name: "Lab Team",
      description: "Team collaboration workspace",
      type: "team",
      teamMembers: 5,
      collections: 8,
      requests: 42,
      createdAt: new Date().toISOString(),
    },
  ])
  // Fetch labs from backend
  const [labs, setLabs] = useState([]);
  useEffect(() => {
    fetch("http://localhost:8080/api/v1/labs")
      .then((res) => res.json())
      .then((data) => setLabs(data));
  }, []);

  const [currentWorkspace, setCurrentWorkspace] = useState<Workspace>(workspaces[0])

  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    {
      id: "1",
      name: "John Doe",
      email: "john@company.com",
      role: "owner",
      joinedAt: "2024-01-15",
      lastActive: "2024-01-20",
      status: "active",
    },
    {
      id: "2",
      name: "Jane Smith",
      email: "jane@company.com",
      role: "admin",
      joinedAt: "2024-01-16",
      lastActive: "2024-01-19",
      status: "active",
    },
    {
      id: "3",
      name: "Mike Johnson",
      email: "mike@company.com",
      role: "member",
      joinedAt: "2024-01-17",
      lastActive: "2024-01-18",
      status: "active",
    },
    {
      id: "4",
      name: "Sarah Wilson",
      email: "sarah@company.com",
      role: "viewer",
      joinedAt: "2024-01-18",
      lastActive: "2024-01-20",
      status: "pending",
    },
    {
      id: "5",
      name: "Tom Brown",
      email: "tom@company.com",
      role: "member",
      joinedAt: "2024-01-19",
      lastActive: "2024-01-17",
      status: "inactive",
    },
  ])

  const [collections, setCollections] = useState<Collection[]>([
    {
      id: "1",
      name: "User API",
      description: "User management endpoints",
      color: "#3b82f6",
      requests: [
        {
          id: "1",
          name: "Get Users",
          method: "GET",
          url: "https://jsonplaceholder.typicode.com/users",
          params: [],
          headers: [],
          body: "",
          bodyType: "none",
          auth: { type: "none" },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "2",
          name: "Create User",
          method: "POST",
          url: "https://jsonplaceholder.typicode.com/users",
          params: [],
          headers: [
            {
              id: "h1",
              key: "Content-Type",
              value: "application/json",
              enabled: true,
            },
          ],
          body: '{\n  "name": "John Doe",\n  "email": "john@example.com"\n}',
          bodyType: "json",
          auth: { type: "none" },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
      folders: [
        {
          id: "f1",
          name: "Authentication",
          requests: [
            {
              id: "3",
              name: "Login",
              method: "POST",
              url: "https://jsonplaceholder.typicode.com/posts",
              params: [],
              headers: [],
              body: '{\n  "username": "admin",\n  "password": "password"\n}',
              bodyType: "json",
              auth: { type: "none" },
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
          ],
          folders: [],
          isOpen: true,
        },
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: "2",
      name: "Payment Gateway",
      description: "Payment processing endpoints",
      color: "#10b981",
      requests: [],
      folders: [
        {
          id: "f2",
          name: "Payments",
          requests: [
            {
              id: "4",
              name: "Process Payment",
              method: "POST",
              url: "https://api.stripe.com/v1/charges",
              params: [],
              headers: [
                {
                  id: "h2",
                  key: "Authorization",
                  value: "Bearer sk_test_...",
                  enabled: true,
                },
              ],
              body: "",
              bodyType: "x-www-form-urlencoded",
              auth: { type: "bearer", token: "sk_test_..." },
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
          ],
          folders: [],
          isOpen: false,
        },
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ])

  const handleCreateWorkspace = (newWorkspace: Omit<Workspace, "id" | "createdAt">) => {
    const workspace: Workspace = {
      ...newWorkspace,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    setWorkspaces([...workspaces, workspace])
    setCurrentWorkspace(workspace)
  }

  const handleEditWorkspace = (id: string, updates: Partial<Workspace>) => {
    setWorkspaces(workspaces.map((w) => (w.id === id ? { ...w, ...updates } : w)))
    if (currentWorkspace.id === id) {
      setCurrentWorkspace({ ...currentWorkspace, ...updates })
    }
  }

  const handleDeleteWorkspace = (id: string) => {
    const filteredWorkspaces = workspaces.filter((w) => w.id !== id)
    setWorkspaces(filteredWorkspaces)
    if (currentWorkspace.id === id && filteredWorkspaces.length > 0) {
      setCurrentWorkspace(filteredWorkspaces[0])
    }
  }

  const handleInviteMember = (email: string, role: string) => {
    const newMember: TeamMember = {
      id: Date.now().toString(),
      name: email.split("@")[0],
      email,
      role: role as "owner" | "admin" | "member" | "viewer",
      joinedAt: new Date().toISOString(),
      lastActive: new Date().toISOString(),
      status: "pending",
    }
    setTeamMembers([...teamMembers, newMember])
  }

  const handleUpdateMemberRole = (memberId: string, role: string) => {
    setTeamMembers(
      teamMembers.map((member) =>
        member.id === memberId ? { ...member, role: role as "owner" | "admin" | "member" | "viewer" } : member,
      ),
    )
  }

  const handleRemoveMember = (memberId: string) => {
    setTeamMembers(teamMembers.filter((member) => member.id !== memberId))
  }

  const handleCreateCollection = async (newCollection: Omit<Collection, "id" | "createdAt" | "updatedAt">) => {
    const res = await fetch("http://localhost:8080/api/v1/collections", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCollection)
    });
    if (res.ok) {
      // Refresh collections from backend
      fetch("http://localhost:8080/api/v1/collections")
        .then((res) => res.json())
        .then((data) => setCollectionsBackend(data));
    }
  }

  const handleUpdateCollection = (id: string, updates: Partial<Collection>) => {
    setCollections(
      collections.map((c) => (c.id === id ? { ...c, ...updates, updatedAt: new Date().toISOString() } : c)),
    )
  }

  const handleDeleteCollection = (id: string) => {
    setCollections(collections.filter((c) => c.id !== id))
  }

  const handleCreateFolder = async (collectionId: string, parentFolderId?: string) => {
    const newFolder = {
      name: "New Folder",
      collectionId,
      parentFolderId: parentFolderId || null
    };
    const res = await fetch("http://localhost:8080/api/v1/folders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newFolder)
    });
    if (res.ok) {
      // Refresh folders from backend
      fetch("http://localhost:8080/api/v1/folders")
        .then((res) => res.json())
        .then((data) => setFoldersBackend(data));
    }
  }

  const handleCreateRequest = async (collectionId: string, folderId?: string) => {
    const newRequest = {
      name: "New Request",
      method: "GET",
      url: "",
      params: [],
      headers: [],
      body: "",
      bodyType: "none",
      auth: { type: "none" },
      collectionId,
      folderId: folderId || null
    };
    const res = await fetch("http://localhost:8080/api/v1/api-requests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newRequest)
    });
    if (res.ok) {
      // Refresh API requests from backend
      fetch("http://localhost:8080/api/v1/api-requests")
        .then((res) => res.json())
        .then((data) => setApiRequestsBackend(data));
    }
  }

  const handleSelectRequest = (request: ApiRequest) => {
    setSelectedRequest(request)
  }

  const handleUpdateRequest = (updates: Partial<ApiRequest>) => {
    if (!selectedRequest) return

    const updatedRequest = {
      ...selectedRequest,
      ...updates,
      updatedAt: new Date().toISOString(),
    }

    setSelectedRequest(updatedRequest)

    // Update the request in collections
    setCollections(
      collections.map((collection) => ({
        ...collection,
        requests: collection.requests.map((req: { id: any }) => (req.id === selectedRequest.id ? updatedRequest : req)),
        folders: collection.folders.map((folder: { requests: any[] }) => ({
          ...folder,
          requests: folder.requests.map((req: { id: any }) => (req.id === selectedRequest.id ? updatedRequest : req)),
        })),
      })),
    )
  }

  const handleSaveRequest = () => {
    if (!selectedRequest) return

    console.log("[v0] Request saved:", selectedRequest)
    // In a real app, this would save to a backend
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className="w-80 border-r border-border bg-sidebar">
        <WorkspaceManager
          currentWorkspace={currentWorkspace}
          workspaces={workspaces}
          onWorkspaceChange={setCurrentWorkspace}
          onCreateWorkspace={handleCreateWorkspace}
          onEditWorkspace={handleEditWorkspace}
          onDeleteWorkspace={handleDeleteWorkspace}
        />

        <div className="p-4">
          <Button className="w-full mb-4" size="sm" onClick={() => handleCreateRequest("1")}> 
            <Plus className="w-4 h-4 mr-2" />
            New Request
          </Button>

          <CollectionManager
            collections={collections}
            onCreateCollection={handleCreateCollection}
            onUpdateCollection={handleUpdateCollection}
            onDeleteCollection={handleDeleteCollection}
            onCreateFolder={handleCreateFolder}
            onCreateRequest={handleCreateRequest}
            onSelectRequest={handleSelectRequest}
            selectedRequestId={selectedRequest?.id}
          />

          {/* Labs List from backend */}
          <div className="mt-6">
            <h2 className="text-md font-semibold mb-2">Labs (Backend)</h2>
            <ul>
              {labs.map((lab: any) => (
                <li key={lab.id}>{lab.title}</li>
              ))}
            </ul>
            <h2 className="text-md font-semibold mt-4 mb-2">Collections (Backend)</h2>
            <ul>
              {collectionsBackend.map((col: any) => (
                <li key={col.id}>{col.title}</li>
              ))}
            </ul>
            <h2 className="text-md font-semibold mt-4 mb-2">Folders (Backend)</h2>
            <ul>
              {foldersBackend.map((folder: any) => (
                <li key={folder.id}>{folder.name}</li>
              ))}
            </ul>
            <h2 className="text-md font-semibold mt-4 mb-2">API Requests (Backend)</h2>
            <ul>
              {apiRequestsBackend.map((req: any) => (
                <li key={req.id}>{req.name}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-border p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h2 className="text-lg font-semibold text-foreground font-[family-name:var(--font-playfair)]">
                {selectedRequest ? selectedRequest.name : "RestLab"}
              </h2>
              <Badge variant="outline">{selectedRequest ? "Request" : "API Testing Tool"}</Badge>
            </div>
            <div className="flex items-center space-x-2">
              {currentWorkspace.type === "team" && (
                <TeamManagement
                  workspaceId={currentWorkspace.id}
                  workspaceName={currentWorkspace.name}
                  members={teamMembers}
                  onInviteMember={handleInviteMember}
                  onUpdateMemberRole={handleUpdateMemberRole}
                  onRemoveMember={handleRemoveMember}
                />
              )}
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Request Builder */}
        <RequestBuilder
          request={selectedRequest}
          onUpdateRequest={handleUpdateRequest}
          onSaveRequest={handleSaveRequest}
        />
      </div>
    </div>
  );
}
