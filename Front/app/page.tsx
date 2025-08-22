"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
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
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  useEffect(() => {
    // Check for user authentication (e.g., from localStorage or cookie)
    const storedUser = typeof window !== "undefined" ? localStorage.getItem("user") : null;
    if (!storedUser) {
      router.push("/login");
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [router]);
  useEffect(() => {
  fetch("http://localhost:8081/api/v1/collections")
      .then((res) => res.json())
      .then((data) => setCollectionsBackend(data));
  }, []);

  // Fetch folders from backend
  const [foldersBackend, setFoldersBackend] = useState([]);
  useEffect(() => {
  fetch("http://localhost:8081/api/v1/folders")
      .then((res) => res.json())
      .then((data) => setFoldersBackend(data));
  }, []);

  // Fetch API requests from backend
  const [apiRequestsBackend, setApiRequestsBackend] = useState([]);
  useEffect(() => {
  fetch("http://localhost:8081/api/v1/api-requests")
      .then((res) => res.json())
      .then((data) => setApiRequestsBackend(data));
  }, []);
  const [selectedRequest, setSelectedRequest] = useState<ApiRequest | null>(null)

  // Workspaces/labs for the logged-in user
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  useEffect(() => {
    if (user && user.id) {
      fetch(`http://localhost:8081/api/v1/labs/user/${user.id}`)
        .then((res) => res.json())
        .then((labs) => {
          setWorkspaces(labs);
        });
    }
  }, [user]);

  const [currentWorkspace, setCurrentWorkspace] = useState<Workspace | null>(null);
  useEffect(() => {
    if (workspaces.length > 0 && !currentWorkspace) {
      setCurrentWorkspace(workspaces[0]);
    }
  }, [workspaces, currentWorkspace]);

  // Auto-select first workspace if none is selected and workspaces are loaded
  useEffect(() => {
    if (!currentWorkspace && workspaces.length > 0) {
      setCurrentWorkspace(workspaces[0]);
    }
  }, [workspaces, currentWorkspace]);
  // Team members should be fetched from backend if supported
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);

  // Collections should be fetched from backend
  const [collections, setCollections] = useState<Collection[]>([]);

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
  const res = await fetch("http://localhost:8081/api/v1/collections", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCollection)
    });
    if (res.ok) {
      // Refresh collections from backend
  fetch("http://localhost:8081/api/v1/collections")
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
  const res = await fetch("http://localhost:8081/api/v1/folders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newFolder)
    });
    if (res.ok) {
      // Refresh folders from backend
  fetch("http://localhost:8081/api/v1/folders")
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
  const res = await fetch("http://localhost:8081/api/v1/api-requests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newRequest)
    });
    if (res.ok) {
      // Refresh API requests from backend
  fetch("http://localhost:8081/api/v1/api-requests")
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

          {/* Labs List for current user */}
          <div className="mt-6">
            <h2 className="text-md font-semibold mb-2">Labs</h2>
            <ul>
              {workspaces.length > 0 ? (
                workspaces.map((lab: any) => (
                  <li key={lab.id}>{lab.title}</li>
                ))
              ) : (
                <li>No labs found for this user.</li>
              )}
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
              {currentWorkspace && currentWorkspace.type === "team" && (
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
