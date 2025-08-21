package org.example.restlab_demo.service;

import org.example.restlab_demo.domain.Folder;
import java.util.List;
import java.util.UUID;

public interface FolderService {
    Folder createFolder(Folder folder);
    Folder getFolder(UUID id);
    List<Folder> getAllFolders();
    Folder updateFolder(UUID id, Folder folder);
    void deleteFolder(UUID id);
}
