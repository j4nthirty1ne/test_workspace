package org.example.restlab_demo.service.Impl;

import lombok.RequiredArgsConstructor;
import org.example.restlab_demo.domain.Folder;
import org.example.restlab_demo.repository.FolderRepository;
import org.example.restlab_demo.service.FolderService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FolderServiceImpl implements FolderService {
    private final FolderRepository folderRepository;

    @Override
    public Folder createFolder(Folder folder) {
        return folderRepository.save(folder);
    }

    @Override
    public Folder getFolder(Long id) {
        return folderRepository.findById(id).orElse(null);
    }

    @Override
    public List<Folder> getAllFolders() {
        return folderRepository.findAll();
    }

    @Override
    public Folder updateFolder(Long id, Folder folder) {
        Folder existing = folderRepository.findById(id).orElse(null);
        if (existing == null) return null;
        folder.setId(id);
        return folderRepository.save(folder);
    }

    @Override
    public void deleteFolder(Long id) {
        folderRepository.deleteById(id);
    }
}
