"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { Send, Plus, Clock, CheckCircle, Copy, Save, AlertCircle, X } from "lucide-react"

interface KeyValuePair {
  id: string
  key: string
  value: string
  description?: string
  enabled: boolean
}

interface ApiRequest {
  id: string
  name: string
  method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH" | "HEAD" | "OPTIONS"
  url: string
  description?: string
  params: KeyValuePair[]
  headers: KeyValuePair[]
  body: string
  bodyType: "none" | "json" | "xml" | "form-data" | "x-www-form-urlencoded" | "raw"
  auth: {
    type: "none" | "bearer" | "basic" | "api-key"
    token?: string
    username?: string
    password?: string
    key?: string
    value?: string
  }
  createdAt: string
  updatedAt: string
}

interface ApiResponse {
  status: number
  statusText: string
  time: string
  size: string
  headers: Record<string, string>
  data: any
  cookies?: Record<string, string>
}

interface RequestBuilderProps {
  request: ApiRequest | null
  onUpdateRequest: (updates: Partial<ApiRequest>) => void
  onSaveRequest: () => void
}

export function RequestBuilder({ request, onUpdateRequest, onSaveRequest }: RequestBuilderProps) {
  const [loading, setLoading] = useState(false)
  const [response, setResponse] = useState<ApiResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  const methods = ["GET", "POST", "PUT", "DELETE", "PATCH", "HEAD", "OPTIONS"]

  const addKeyValuePair = (type: "params" | "headers") => {
    if (!request) return

    const newPair: KeyValuePair = {
      id: Date.now().toString(),
      key: "",
      value: "",
      description: "",
      enabled: true,
    }

    onUpdateRequest({
      [type]: [...request[type], newPair],
    })
  }

  const updateKeyValuePair = (type: "params" | "headers", id: string, updates: Partial<KeyValuePair>) => {
    if (!request) return

    onUpdateRequest({
      [type]: request[type].map((pair) => (pair.id === id ? { ...pair, ...updates } : pair)),
    })
  }

  const removeKeyValuePair = (type: "params" | "headers", id: string) => {
    if (!request) return

    onUpdateRequest({
      [type]: request[type].filter((pair) => pair.id !== id),
    })
  }

  const buildRequestUrl = () => {
    if (!request) return ""

    const enabledParams = request.params.filter((p) => p.enabled && p.key && p.value)
    if (enabledParams.length === 0) return request.url

    const params = new URLSearchParams()
    enabledParams.forEach((param) => {
      params.append(param.key, param.value)
    })

    const separator = request.url.includes("?") ? "&" : "?"
    return `${request.url}${separator}${params.toString()}`
  }

  const buildRequestHeaders = () => {
    if (!request) return {}

    const headers: Record<string, string> = {}

    // Add custom headers
    request.headers
      .filter((h) => h.enabled && h.key && h.value)
      .forEach((header) => {
        headers[header.key] = header.value
      })

    // Add auth headers
    if (request.auth.type === "bearer" && request.auth.token) {
      headers["Authorization"] = `Bearer ${request.auth.token}`
    } else if (request.auth.type === "basic" && request.auth.username && request.auth.password) {
      const credentials = btoa(`${request.auth.username}:${request.auth.password}`)
      headers["Authorization"] = `Basic ${credentials}`
    } else if (request.auth.type === "api-key" && request.auth.key && request.auth.value) {
      headers[request.auth.key] = request.auth.value
    }

    // Add content-type for body requests
    if (["POST", "PUT", "PATCH"].includes(request.method) && request.body) {
      if (request.bodyType === "json") {
        headers["Content-Type"] = "application/json"
      } else if (request.bodyType === "xml") {
        headers["Content-Type"] = "application/xml"
      } else if (request.bodyType === "x-www-form-urlencoded") {
        headers["Content-Type"] = "application/x-www-form-urlencoded"
      }
    }

    return headers
  }

  const handleSendRequest = async () => {
    if (!request || !request.url) return

    setLoading(true)
    setError(null)
    setResponse(null)

    const startTime = Date.now()

    try {
      const url = buildRequestUrl()
      const headers = buildRequestHeaders()

      const requestOptions: RequestInit = {
        method: request.method,
        headers,
      }

      // Add body for methods that support it
      if (["POST", "PUT", "PATCH"].includes(request.method) && request.body) {
        if (request.bodyType === "json") {
          try {
            JSON.parse(request.body) // Validate JSON
            requestOptions.body = request.body
          } catch (e) {
            throw new Error("Invalid JSON in request body")
          }
        } else {
          requestOptions.body = request.body
        }
      }

      console.log("[v0] Sending request:", { url, method: request.method, headers, body: requestOptions.body })

      const response = await fetch(url, requestOptions)
      const endTime = Date.now()

      let responseData: any
      const contentType = response.headers.get("content-type")

      if (contentType?.includes("application/json")) {
        responseData = await response.json()
      } else {
        responseData = await response.text()
      }

      // Build response headers object
      const responseHeaders: Record<string, string> = {}
      response.headers.forEach((value, key) => {
        responseHeaders[key] = value
      })

      const apiResponse: ApiResponse = {
        status: response.status,
        statusText: response.statusText,
        time: `${endTime - startTime}ms`,
        size: calculateResponseSize(responseData),
        headers: responseHeaders,
        data: responseData,
      }

      setResponse(apiResponse)
      console.log("[v0] Response received:", apiResponse)
    } catch (err) {
      console.error("[v0] Request failed:", err)
      setError(err instanceof Error ? err.message : "Request failed")
    } finally {
      setLoading(false)
    }
  }

  const calculateResponseSize = (data: any): string => {
    const size = new Blob([typeof data === "string" ? data : JSON.stringify(data)]).size
    if (size < 1024) return `${size}B`
    if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)}KB`
    return `${(size / (1024 * 1024)).toFixed(1)}MB`
  }

  const copyResponse = () => {
    if (response) {
      navigator.clipboard.writeText(JSON.stringify(response.data, null, 2))
    }
  }

  if (!request) {
    return (
      <div className="flex-1 flex items-center justify-center text-muted-foreground">
        <div className="text-center">
          <Send className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>Select a request to get started</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 p-6 space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="font-[family-name:var(--font-playfair)]">Request</CardTitle>
            <Button variant="outline" size="sm" onClick={onSaveRequest}>
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Request Name */}
          <div>
            <Input
              placeholder="Request name"
              value={request.name}
              onChange={(e) => onUpdateRequest({ name: e.target.value })}
              className="font-medium"
            />
          </div>

          {/* URL Input */}
          <div className="flex space-x-2">
            <Select value={request.method} onValueChange={(value: any) => onUpdateRequest({ method: value })}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {methods.map((method) => (
                  <SelectItem key={method} value={method}>
                    <span
                      className={`font-semibold ${
                        method === "GET"
                          ? "text-green-600"
                          : method === "POST"
                            ? "text-blue-600"
                            : method === "PUT"
                              ? "text-orange-600"
                              : method === "DELETE"
                                ? "text-red-600"
                                : "text-purple-600"
                      }`}
                    >
                      {method}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input
              placeholder="Enter request URL"
              value={request.url}
              onChange={(e) => onUpdateRequest({ url: e.target.value })}
              className="flex-1"
            />
            <Button onClick={handleSendRequest} disabled={loading || !request.url}>
              {loading ? (
                <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin mr-2" />
              ) : (
                <Send className="w-4 h-4 mr-2" />
              )}
              Send
            </Button>
          </div>

          {/* Request Details */}
          <Tabs defaultValue="params" className="w-full">
            <TabsList>
              <TabsTrigger value="params">
                Params{" "}
                {request.params.filter((p) => p.enabled).length > 0 && (
                  <Badge variant="secondary" className="ml-1 text-xs">
                    {request.params.filter((p) => p.enabled).length}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="headers">
                Headers{" "}
                {request.headers.filter((h) => h.enabled).length > 0 && (
                  <Badge variant="secondary" className="ml-1 text-xs">
                    {request.headers.filter((h) => h.enabled).length}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="body">Body</TabsTrigger>
              <TabsTrigger value="auth">Auth</TabsTrigger>
            </TabsList>

            <TabsContent value="params" className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Query parameters</p>
                <Button variant="outline" size="sm" onClick={() => addKeyValuePair("params")}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Param
                </Button>
              </div>

              {request.params.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12"></TableHead>
                      <TableHead>Key</TableHead>
                      <TableHead>Value</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead className="w-12"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {request.params.map((param) => (
                      <TableRow key={param.id}>
                        <TableCell>
                          <Checkbox
                            checked={param.enabled}
                            onCheckedChange={(checked) =>
                              updateKeyValuePair("params", param.id, { enabled: !!checked })
                            }
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            placeholder="Key"
                            value={param.key}
                            onChange={(e) => updateKeyValuePair("params", param.id, { key: e.target.value })}
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            placeholder="Value"
                            value={param.value}
                            onChange={(e) => updateKeyValuePair("params", param.id, { value: e.target.value })}
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            placeholder="Description"
                            value={param.description || ""}
                            onChange={(e) => updateKeyValuePair("params", param.id, { description: e.target.value })}
                          />
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm" onClick={() => removeKeyValuePair("params", param.id)}>
                            <X className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <p className="text-sm">No parameters added</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="headers" className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">HTTP headers</p>
                <Button variant="outline" size="sm" onClick={() => addKeyValuePair("headers")}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Header
                </Button>
              </div>

              {request.headers.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12"></TableHead>
                      <TableHead>Key</TableHead>
                      <TableHead>Value</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead className="w-12"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {request.headers.map((header) => (
                      <TableRow key={header.id}>
                        <TableCell>
                          <Checkbox
                            checked={header.enabled}
                            onCheckedChange={(checked) =>
                              updateKeyValuePair("headers", header.id, { enabled: !!checked })
                            }
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            placeholder="Header name"
                            value={header.key}
                            onChange={(e) => updateKeyValuePair("headers", header.id, { key: e.target.value })}
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            placeholder="Header value"
                            value={header.value}
                            onChange={(e) => updateKeyValuePair("headers", header.id, { value: e.target.value })}
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            placeholder="Description"
                            value={header.description || ""}
                            onChange={(e) => updateKeyValuePair("headers", header.id, { description: e.target.value })}
                          />
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm" onClick={() => removeKeyValuePair("headers", header.id)}>
                            <X className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <p className="text-sm">No headers added</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="body" className="space-y-4">
              <div className="flex items-center space-x-4">
                <Select value={request.bodyType} onValueChange={(value: any) => onUpdateRequest({ bodyType: value })}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None</SelectItem>
                    <SelectItem value="json">JSON</SelectItem>
                    <SelectItem value="xml">XML</SelectItem>
                    <SelectItem value="raw">Raw</SelectItem>
                    <SelectItem value="form-data">Form Data</SelectItem>
                    <SelectItem value="x-www-form-urlencoded">URL Encoded</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {request.bodyType !== "none" && (
                <Textarea
                  placeholder={
                    request.bodyType === "json"
                      ? '{\n  "key": "value"\n}'
                      : request.bodyType === "xml"
                        ? '<?xml version="1.0"?>\n<root>\n  <item>value</item>\n</root>'
                        : "Request body content"
                  }
                  value={request.body}
                  onChange={(e) => onUpdateRequest({ body: e.target.value })}
                  className="min-h-32 font-mono text-sm"
                />
              )}
            </TabsContent>

            <TabsContent value="auth" className="space-y-4">
              <Select
                value={request.auth.type}
                onValueChange={(value: any) =>
                  onUpdateRequest({
                    auth: { ...request.auth, type: value },
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No Auth</SelectItem>
                  <SelectItem value="bearer">Bearer Token</SelectItem>
                  <SelectItem value="basic">Basic Auth</SelectItem>
                  <SelectItem value="api-key">API Key</SelectItem>
                </SelectContent>
              </Select>

              {request.auth.type === "bearer" && (
                <div>
                  <label className="text-sm font-medium">Token</label>
                  <Input
                    placeholder="Bearer token"
                    value={request.auth.token || ""}
                    onChange={(e) =>
                      onUpdateRequest({
                        auth: { ...request.auth, token: e.target.value },
                      })
                    }
                  />
                </div>
              )}

              {request.auth.type === "basic" && (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Username</label>
                    <Input
                      placeholder="Username"
                      value={request.auth.username || ""}
                      onChange={(e) =>
                        onUpdateRequest({
                          auth: { ...request.auth, username: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Password</label>
                    <Input
                      type="password"
                      placeholder="Password"
                      value={request.auth.password || ""}
                      onChange={(e) =>
                        onUpdateRequest({
                          auth: { ...request.auth, password: e.target.value },
                        })
                      }
                    />
                  </div>
                </div>
              )}

              {request.auth.type === "api-key" && (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Key</label>
                    <Input
                      placeholder="API key name (e.g., X-API-Key)"
                      value={request.auth.key || ""}
                      onChange={(e) =>
                        onUpdateRequest({
                          auth: { ...request.auth, key: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Value</label>
                    <Input
                      placeholder="API key value"
                      value={request.auth.value || ""}
                      onChange={(e) =>
                        onUpdateRequest({
                          auth: { ...request.auth, value: e.target.value },
                        })
                      }
                    />
                  </div>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Error Display */}
      {error && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2 text-red-600">
              <AlertCircle className="w-4 h-4" />
              <span className="text-sm font-medium">Request Failed</span>
            </div>
            <p className="text-sm text-red-600 mt-1">{error}</p>
          </CardContent>
        </Card>
      )}

      {/* Response */}
      {response && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="font-[family-name:var(--font-playfair)]">Response</CardTitle>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className={`w-4 h-4 ${response.status < 400 ? "text-green-500" : "text-red-500"}`} />
                  <span className={`text-sm font-medium ${response.status < 400 ? "text-green-600" : "text-red-600"}`}>
                    {response.status} {response.statusText}
                  </span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>{response.time}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <span>{response.size}</span>
                </div>
                <Button variant="outline" size="sm" onClick={copyResponse}>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="body" className="w-full">
              <TabsList>
                <TabsTrigger value="body">Body</TabsTrigger>
                <TabsTrigger value="headers">Headers ({Object.keys(response.headers).length})</TabsTrigger>
                {response.cookies && (
                  <TabsTrigger value="cookies">Cookies ({Object.keys(response.cookies).length})</TabsTrigger>
                )}
              </TabsList>
              <TabsContent value="body">
                <ScrollArea className="h-64 w-full rounded-md border p-4">
                  <pre className="text-sm whitespace-pre-wrap">
                    {typeof response.data === "string" ? response.data : JSON.stringify(response.data, null, 2)}
                  </pre>
                </ScrollArea>
              </TabsContent>
              <TabsContent value="headers">
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {Object.entries(response.headers).map(([key, value]) => (
                    <div key={key} className="grid grid-cols-2 gap-4 text-sm py-2 border-b">
                      <div className="font-medium">{key}</div>
                      <div className="text-muted-foreground break-all">{value}</div>
                    </div>
                  ))}
                </div>
              </TabsContent>
              {response.cookies && (
                <TabsContent value="cookies">
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {Object.entries(response.cookies).map(([key, value]) => (
                      <div key={key} className="grid grid-cols-2 gap-4 text-sm py-2 border-b">
                        <div className="font-medium">{key}</div>
                        <div className="text-muted-foreground break-all">{value}</div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              )}
            </Tabs>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
