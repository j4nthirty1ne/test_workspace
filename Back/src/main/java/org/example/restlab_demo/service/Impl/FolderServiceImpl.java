package org.example.restlab_demo.service.Impl;

import lombok.RequiredArgsConstructor;
import org.example.restlab_demo.domain.Folder;
import org.example.restlab_demo.repository.FolderRepository;
import org.example.restlab_demo.service.FolderService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class FolderServiceImpl implements FolderService {
    private final FolderRepository folderRepository;
    @org.springframework.beans.factory.annotation.Autowired
    private org.example.restlab_demo.repository.CollectionRepository collectionRepository;
    @org.springframework.beans.factory.annotation.Autowired
    private FolderRepository parentFolderRepository;

    @Override
    public Folder createFolder(Folder folder) {
        // Only require title and description
        if (folder.getTitle() == null || folder.getTitle().trim().isEmpty()) {
            throw new IllegalArgumentException("Folder title cannot be empty");
        }
        if (folder.getDescription() == null) {
            folder.setDescription("");
        }
        folder.setCreatedAt(java.time.LocalDateTime.now());
        folder.setUpdatedAt(java.time.LocalDateTime.now());
        // Optionally set managed Collection
        if (folder.getCollection() != null && folder.getCollection().getId() != null) {
            var managedCollection = collectionRepository.findById(folder.getCollection().getId())
                .orElse(null);
            folder.setCollection(managedCollection);
        }
        // Optionally set managed parentFolder
        if (folder.getParentFolder() != null && folder.getParentFolder().getId() != null) {
            var managedParent = parentFolderRepository.findById(folder.getParentFolder().getId())
                .orElse(null);
            folder.setParentFolder(managedParent);
        }
        return folderRepository.save(folder);
    }

    @Override
    public Folder getFolder(UUID id) {
        return folderRepository.findById(id).orElse(null);
    }

    @Override
    public List<Folder> getAllFolders() {
        return folderRepository.findAll();
    }

    @Override
    public Folder updateFolder(UUID id, Folder folder) {
        Folder existing = folderRepository.findById(id).orElse(null);
        if (existing == null) return null;
        // Update fields
        if (folder.getTitle() != null) existing.setTitle(folder.getTitle());
        if (folder.getDescription() != null) existing.setDescription(folder.getDescription());
        existing.setUpdatedAt(java.time.LocalDateTime.now());
        // Ensure managed Collection
        if (folder.getCollection() != null && folder.getCollection().getId() != null) {
            var managedCollection = collectionRepository.findById(folder.getCollection().getId())
                .orElseThrow(() -> new IllegalArgumentException("Collection not found"));
            existing.setCollection(managedCollection);
        }
        // Ensure managed parentFolder (if present)
        if (folder.getParentFolder() != null && folder.getParentFolder().getId() != null) {
            var managedParent = parentFolderRepository.findById(folder.getParentFolder().getId())
                .orElseThrow(() -> new IllegalArgumentException("Parent folder not found"));
            existing.setParentFolder(managedParent);
        }
        return folderRepository.save(existing);
    }

    @Override
    public void deleteFolder(UUID id) {
        folderRepository.deleteById(id);
    }
}
