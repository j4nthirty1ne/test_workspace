package org.example.restlab_demo.service.Impl;

import org.example.restlab_demo.domain.LabTeamMember;
import org.example.restlab_demo.domain.User;
import org.example.restlab_demo.service.LabTeamMemberService;
import org.springframework.stereotype.Service;
import org.example.restlab_demo.repository.LabTeamMemberRepository;

import java.util.List;

@Service
public class LabTeamMemberServiceImpl implements LabTeamMemberService {
    private final LabTeamMemberRepository labTeamMemberRepository;

    public LabTeamMemberServiceImpl(LabTeamMemberRepository labTeamMemberRepository) {
        this.labTeamMemberRepository = labTeamMemberRepository;
    }

    @Override
    public void addMembersToLabTeam(LabTeamMember labTeam, List<User> users) {
        for (User user : users) {
            LabTeamMember member = new LabTeamMember();
            member.setLab(labTeam.getLab());
            member.setUserRole(labTeam.getUserRole());
            member.setCreatedAt(java.time.LocalDateTime.now());
            member.setUpdatedAt(java.time.LocalDateTime.now());
            member.setJointedAt(java.time.LocalDateTime.now());
            member.setDeleted(false);
            labTeamMemberRepository.save(member);
        }
    }

    @Override
    public List<LabTeamMember> getMembersByLabTeam(LabTeamMember labTeam) {
        return labTeamMemberRepository.findByLab_Id(labTeam.getLab().getId());
    }

    @Override
    public List<LabTeamMember> getAllLabTeams() {
        return labTeamMemberRepository.findAll();
    }

    @Override
    public LabTeamMember inviteMember(Integer labId, LabTeamMember labTeamMember) {
        labTeamMember.setCreatedAt(java.time.LocalDateTime.now());
        labTeamMember.setUpdatedAt(java.time.LocalDateTime.now());
        labTeamMember.setJointedAt(java.time.LocalDateTime.now());
        labTeamMember.setDeleted(false);
        // Set lab reference if needed
        return labTeamMemberRepository.save(labTeamMember);
    }
}