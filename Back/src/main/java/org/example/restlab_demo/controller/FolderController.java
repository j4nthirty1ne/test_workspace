package org.example.restlab_demo.controller;

import lombok.RequiredArgsConstructor;
import org.example.restlab_demo.domain.Folder;
import org.example.restlab_demo.service.FolderService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/folders")
@RequiredArgsConstructor
public class FolderController {
    private final FolderService folderService;

    @GetMapping("/{id}")
    public Folder getFolder(@PathVariable UUID id) {
        return folderService.getFolder(id);
    }

    @GetMapping
    public List<Folder> getAllFolders() {
        return folderService.getAllFolders();
    }

    @PostMapping
    public Folder createFolder(@RequestBody Folder folder) {
        return folderService.createFolder(folder);
    }

    @PutMapping("/{id}")
    public Folder updateFolder(@PathVariable UUID id, @RequestBody Folder folder) {
        return folderService.updateFolder(id, folder);
    }

    @DeleteMapping("/{id}")
    public void deleteFolder(@PathVariable UUID id) {
        folderService.deleteFolder(id);
    }
}
