"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import {
  Plus,
  Folder,
  FolderOpen,
  FileText,
  MoreHorizontal,
  ChevronRight,
  ChevronDown,
  Edit,
  Trash2,
  Copy,
  Share,
} from "lucide-react"

interface ApiRequest {
  id: string
  name: string
  method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH" | "HEAD" | "OPTIONS"
  url: string
  description?: string
  createdAt: string
  updatedAt: string
}

interface Collection {
  id: string
  name: string
  description?: string
  color?: string
  requests: ApiRequest[]
  folders: any[]
  createdAt: string
  updatedAt: string
}

interface CollectionManagerProps {
  collections: Collection[]
  onCreateCollection: (collection: Omit<Collection, "id" | "createdAt" | "updatedAt">) => void
  onUpdateCollection: (id: string, updates: Partial<Collection>) => void
  onDeleteCollection: (id: string) => void
  onCreateFolder: (collectionId: string, parentFolderId?: string) => void
  onCreateRequest: (collectionId: string, folderId?: string) => void
  onSelectRequest: (request: ApiRequest) => void
  selectedRequestId?: string
}

export function CollectionManager({
  collections,
  onCreateCollection,
  onUpdateCollection,
  onDeleteCollection,
  onCreateFolder,
  onCreateRequest,
  onSelectRequest,
  selectedRequestId,
}: CollectionManagerProps) {
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [newCollection, setNewCollection] = useState({
    name: "",
    description: "",
    color: "#3b82f6",
  })

  const handleCreateCollection = () => {
    if (newCollection.name.trim()) {
      onCreateCollection({
        ...newCollection,
        requests: [],
        folders: [],
      })
      setNewCollection({ name: "", description: "", color: "#3b82f6" })
      setIsCreateOpen(false)
    }
  }

  const getMethodColor = (method: string) => {
    switch (method) {
      case "GET":
        return "text-green-600 bg-green-50"
      case "POST":
        return "text-blue-600 bg-blue-50"
      case "PUT":
        return "text-orange-600 bg-orange-50"
      case "DELETE":
        return "text-red-600 bg-red-50"
      case "PATCH":
        return "text-purple-600 bg-purple-50"
      default:
        return "text-gray-600 bg-gray-50"
    }
  }

  const toggleFolder = (collectionId: string, folderId: string) => {
    const collection = collections.find((c) => c.id === collectionId)
    if (!collection) return

    const toggleFolderRecursive = (folders: any[]): any[] => {
      return folders.map((folder) => {
        if (folder.id === folderId) {
          return { ...folder, isOpen: !folder.isOpen }
        }
        return { ...folder, folders: toggleFolderRecursive(folder.folders) }
      })
    }

    onUpdateCollection(collectionId, {
      folders: toggleFolderRecursive(collection.folders),
    })
  }

  const renderFolder = (folder: any, collectionId: string, depth = 0) => (
    <div key={folder.id} className="select-none">
      <ContextMenu>
        <ContextMenuTrigger>
          <Collapsible open={folder.isOpen}>
            <CollapsibleTrigger
              className="flex items-center w-full p-2 rounded-md hover:bg-sidebar-accent cursor-pointer"
              style={{ paddingLeft: `${(depth + 1) * 12 + 8}px` }}
              onClick={() => toggleFolder(collectionId, folder.id)}
            >
              {folder.isOpen ? (
                <ChevronDown className="w-3 h-3 mr-1 text-sidebar-foreground/70" />
              ) : (
                <ChevronRight className="w-3 h-3 mr-1 text-sidebar-foreground/70" />
              )}
              {folder.isOpen ? (
                <FolderOpen className="w-4 h-4 mr-2 text-sidebar-foreground/70" />
              ) : (
                <Folder className="w-4 h-4 mr-2 text-sidebar-foreground/70" />
              )}
              <span className="text-sm text-sidebar-foreground truncate">{folder.name}</span>
              <Badge variant="secondary" className="ml-auto text-xs">
                {folder.requests.length + folder.folders.reduce((acc, f) => acc + f.requests.length, 0)}
              </Badge>
            </CollapsibleTrigger>
            <CollapsibleContent>
              {folder.folders.map((subFolder) => renderFolder(subFolder, collectionId, depth + 1))}
              {folder.requests.map((request) => (
                <div
                  key={request.id}
                  className={`flex items-center p-2 rounded-md hover:bg-sidebar-accent cursor-pointer ${
                    selectedRequestId === request.id ? "bg-sidebar-accent" : ""
                  }`}
                  style={{ paddingLeft: `${(depth + 2) * 12 + 8}px` }}
                  onClick={() => onSelectRequest(request)}
                >
                  <FileText className="w-4 h-4 mr-2 text-sidebar-foreground/70" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <Badge className={`text-xs px-1.5 py-0.5 ${getMethodColor(request.method)}`}>
                        {request.method}
                      </Badge>
                      <span className="text-sm text-sidebar-foreground truncate">{request.name}</span>
                    </div>
                  </div>
                </div>
              ))}
            </CollapsibleContent>
          </Collapsible>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem onClick={() => onCreateRequest(collectionId, folder.id)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Request
          </ContextMenuItem>
          <ContextMenuItem onClick={() => onCreateFolder(collectionId, folder.id)}>
            <Folder className="w-4 h-4 mr-2" />
            Add Folder
          </ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem>
            <Edit className="w-4 h-4 mr-2" />
            Rename
          </ContextMenuItem>
          <ContextMenuItem>
            <Copy className="w-4 h-4 mr-2" />
            Duplicate
          </ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem className="text-red-600">
            <Trash2 className="w-4 h-4 mr-2" />
            Delete
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    </div>
  )

  const renderCollection = (collection: Collection) => (
    <div key={collection.id} className="mb-4">
      <ContextMenu>
        <ContextMenuTrigger>
          <Collapsible defaultOpen>
            <CollapsibleTrigger className="flex items-center justify-between w-full p-2 rounded-md hover:bg-sidebar-accent cursor-pointer">
              <div className="flex items-center">
                <ChevronDown className="w-3 h-3 mr-1 text-sidebar-foreground/70" />
                <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: collection.color }} />
                <span className="text-sm font-medium text-sidebar-foreground">{collection.name}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Badge variant="secondary" className="text-xs">
                  {collection.requests.length + collection.folders.reduce((acc, f) => acc + f.requests.length, 0)}
                </Badge>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <MoreHorizontal className="w-3 h-3" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onCreateRequest(collection.id)}>
                      <Plus className="w-4 h-4 mr-2" />
                      Add Request
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onCreateFolder(collection.id)}>
                      <Folder className="w-4 h-4 mr-2" />
                      Add Folder
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Collection
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Share className="w-4 h-4 mr-2" />
                      Share
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-red-600" onClick={() => onDeleteCollection(collection.id)}>
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-1">
              {collection.folders.map((folder) => renderFolder(folder, collection.id))}
              {collection.requests.map((request) => (
                <div
                  key={request.id}
                  className={`flex items-center p-2 rounded-md hover:bg-sidebar-accent cursor-pointer ml-4 ${
                    selectedRequestId === request.id ? "bg-sidebar-accent" : ""
                  }`}
                  onClick={() => onSelectRequest(request)}
                >
                  <FileText className="w-4 h-4 mr-2 text-sidebar-foreground/70" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <Badge className={`text-xs px-1.5 py-0.5 ${getMethodColor(request.method)}`}>
                        {request.method}
                      </Badge>
                      <span className="text-sm text-sidebar-foreground truncate">{request.name}</span>
                    </div>
                  </div>
                </div>
              ))}
            </CollapsibleContent>
          </Collapsible>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem onClick={() => onCreateRequest(collection.id)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Request
          </ContextMenuItem>
          <ContextMenuItem onClick={() => onCreateFolder(collection.id)}>
            <Folder className="w-4 h-4 mr-2" />
            Add Folder
          </ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem>
            <Edit className="w-4 h-4 mr-2" />
            Edit Collection
          </ContextMenuItem>
          <ContextMenuItem>
            <Share className="w-4 h-4 mr-2" />
            Share Collection
          </ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem className="text-red-600" onClick={() => onDeleteCollection(collection.id)}>
            <Trash2 className="w-4 h-4 mr-2" />
            Delete Collection
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    </div>
  )

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-sidebar-foreground">Collections</h3>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
              <Plus className="w-3 h-3" />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Collection</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="collection-name">Collection Name</Label>
                <Input
                  id="collection-name"
                  placeholder="My API Collection"
                  value={newCollection.name}
                  onChange={(e) => setNewCollection({ ...newCollection, name: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="collection-description">Description (Optional)</Label>
                <Textarea
                  id="collection-description"
                  placeholder="Describe your collection..."
                  value={newCollection.description}
                  onChange={(e) => setNewCollection({ ...newCollection, description: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="collection-color">Color</Label>
                <div className="flex items-center space-x-2">
                  <input
                    type="color"
                    id="collection-color"
                    value={newCollection.color}
                    onChange={(e) => setNewCollection({ ...newCollection, color: e.target.value })}
                    className="w-8 h-8 rounded border"
                  />
                  <Input
                    value={newCollection.color}
                    onChange={(e) => setNewCollection({ ...newCollection, color: e.target.value })}
                    placeholder="#3b82f6"
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreateCollection}>Create Collection</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {collections.length === 0 ? (
        <div className="text-center py-8 text-sidebar-foreground/70">
          <Folder className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p className="text-sm">No collections yet</p>
          <Button variant="ghost" size="sm" className="mt-2" onClick={() => setIsCreateOpen(true)}>
            Create your first collection
          </Button>
        </div>
      ) : (
        collections.map(renderCollection)
      )}
    </div>
  )
}
