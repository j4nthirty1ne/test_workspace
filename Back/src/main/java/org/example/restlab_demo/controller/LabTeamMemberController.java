package org.example.restlab_demo.controller;

import lombok.RequiredArgsConstructor;
import org.example.restlab_demo.domain.LabTeamMember;
import org.example.restlab_demo.service.LabTeamMemberService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/lab")
@RequiredArgsConstructor
public class LabTeamMemberController {
    private final LabTeamMemberService labTeamMemberService;

    @GetMapping
    public List<LabTeamMember> getLabTeamMembers() {
        return labTeamMemberService.getAllLabTeams();
    }

    @GetMapping("/by-lab")
    public List<LabTeamMember> getMembersByLabTeam(LabTeamMember labTeam) {
        return labTeamMemberService.getMembersByLabTeam(labTeam);
    }

    @PostMapping("/invite")
    public LabTeamMember inviteMember(@PathVariable Integer labId, @RequestBody LabTeamMember member) {
        return labTeamMemberService.inviteMember(labId, member);
    }
}