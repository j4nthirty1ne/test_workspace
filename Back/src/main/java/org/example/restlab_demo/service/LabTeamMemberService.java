package org.example.restlab_demo.service;

import org.example.restlab_demo.domain.LabTeamMember;
import org.example.restlab_demo.domain.User;

import java.util.List;

public interface LabTeamMemberService {
    void addMembersToLabTeam(LabTeamMember labTeam, List<User> users);

    List<LabTeamMember> getMembersByLabTeam(LabTeamMember labTeam);

    List<LabTeamMember> getAllLabTeams();

    LabTeamMember inviteMember(Integer labId, LabTeamMember member);
}