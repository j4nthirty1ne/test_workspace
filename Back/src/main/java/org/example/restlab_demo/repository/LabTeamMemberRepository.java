package org.example.restlab_demo.repository;

import org.example.restlab_demo.domain.LabTeamMember;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LabTeamMemberRepository extends JpaRepository<LabTeamMember, Long> {
    List<LabTeamMember> findByLab_Id(Long labId);
}
