package org.example.restlab_demo.service;

import org.example.restlab_demo.domain.Folder;
import java.util.List;

public interface FolderService {
    Folder createFolder(Folder folder);
    Folder getFolder(Long id);
    List<Folder> getAllFolders();
    Folder updateFolder(Long id, Folder folder);
    void deleteFolder(Long id);
}
