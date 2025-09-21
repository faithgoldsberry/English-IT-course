// src/app/features/semester-1y1/semester.data.ts

export interface LessonMeta {
  slug: string;   // URL piece
  title: string;  // Shown in the lessons list
  file: string;   // Absolute path under /public
}

export interface SubjectMeta {
  title: string;
  lessons: LessonMeta[];
}

// Map subject key -> metadata
export const SEMESTER_1Y1: Record<string, SubjectMeta> = {
  CommunicationSkillsWorkshop: {
    title: 'Communication Skills Workshop',
    lessons: [
      { slug: 'lesson-6-1-a2-reading',   title: 'Lesson 6.1 A2 Reading',   file: '/CommunicationSkillsWorkshop/Lesson6.1A2Reading.html' },
      { slug: 'lesson-6-2-a2-listening', title: 'Lesson 6.2 A2 Listening',  file: '/CommunicationSkillsWorkshop/Lesson6.2A2Listening.html' },
      { slug: 'lesson-6-3-a2-writing',   title: 'Lesson 6.3 A2 Writing',    file: '/CommunicationSkillsWorkshop/Lesson6.3A2Writing.html' },
      { slug: 'lesson-6-a2-intro',       title: 'Lesson 6 A2 Intro',        file: '/CommunicationSkillsWorkshop/Lesson6A2Intro.html' },
    ],
  },

  DataStructuresandAlgorithms: {
    title: 'Data Structures and Algorithms',
    lessons: [
      { slug: 'lesson-3-1-a2-programming-in-python',          title: 'Lesson 3.1 A2 Programming in Python',          file: '/DataStructuresandAlgorithms/Lesson3.1A2ProgramminginPython.html' },
      { slug: 'lesson-3-2-a2-objects',                        title: 'Lesson 3.2 A2 Objects',                        file: '/DataStructuresandAlgorithms/Lesson3.2A2Objects.html' },
      { slug: 'lesson-3-3-a2-classes',                        title: 'Lesson 3.3 A2 Classes',                        file: '/DataStructuresandAlgorithms/Lesson3.3A2Classes.html' },
      { slug: 'lesson-3-4-a2-data-structures-and-algorithms', title: 'Lesson 3.4 A2 Data Structures and Algorithms', file: '/DataStructuresandAlgorithms/Lesson3.4A2DataStructuresandAlgorithms.html' },
      { slug: 'lesson-3-a2-intro',                            title: 'Lesson 3 A2 Intro',                            file: '/DataStructuresandAlgorithms/Lesson3A2Intro.html' },
    ],
  },

  HardwareandConnectivityofPersonalEquipment: {
    title: 'Hardware and Connectivity of Personal Equipment',
    lessons: [
      { slug: 'lesson-2-1-a2-personal-safety',  title: 'Lesson 2.1 A2 Personal Safety',  file: '/HardwareandConnectivityofPersonalEquipment/Lesson2.1A2PersonalSafety.html' },
      { slug: 'lesson-2-2-a2-pc-components',    title: 'Lesson 2.2 A2 PC Components',    file: '/HardwareandConnectivityofPersonalEquipment/Lesson2.2A2PCComponents.html' },
      { slug: 'lesson-2-3-a2-motherboards',     title: 'Lesson 2.3 A2 Motherboards',     file: '/HardwareandConnectivityofPersonalEquipment/Lesson2.3A2Motherboards.html' },
      { slug: 'lesson-2-4-memory',              title: 'Lesson 2.4 Memory',               file: '/HardwareandConnectivityofPersonalEquipment/Lesson2.4Memory.html' },
      { slug: 'lesson-2-5-input-output',        title: 'Lesson 2.5 Input/Output',         file: '/HardwareandConnectivityofPersonalEquipment/Lesson2.5InputOutput.html' },
      { slug: 'lesson-2-6-a2-disassembly',      title: 'Lesson 2.6 A2 Disassembly',       file: '/HardwareandConnectivityofPersonalEquipment/Lesson2.6A2Disassembly.html' },
      { slug: 'lesson-2-a2-intro',              title: 'Lesson 2 A2 Intro',               file: '/HardwareandConnectivityofPersonalEquipment/Lesson2A2Intro.html' },
    ],
  },

  ICTSkillsWorkshop: {
    title: 'ICT Skills Workshop',
    lessons: [
      { slug: 'lesson-4-1-a2-word',        title: 'Lesson 4.1 A2 Word',        file: '/ICTSkillsWorkshop/Lesson4.1A2Word.html' },
      { slug: 'lesson-4-2-a2-excel',       title: 'Lesson 4.2 A2 Excel',       file: '/ICTSkillsWorkshop/Lesson4.2A2Excel.html' },
      { slug: 'lesson-4-3-a2-powerpoint',  title: 'Lesson 4.3 A2 PowerPoint',  file: '/ICTSkillsWorkshop/Lesson4.3A2PowerPoint.html' },
      { slug: 'lesson-4-a2-intro',         title: 'Lesson 4 A2 Intro',         file: '/ICTSkillsWorkshop/Lesson4A2Intro.html' },
    ],
  },

  InitiativeandPersonalandSocialManagement: {
  title: 'Initiative and Personal & Social Management',
  lessons: [
    {
      slug: 'lesson-7-1-a2-motivation-and-self-knowledge',
      title: 'Lesson 7.1 A2 Motivation and Self Knowledge',
      file: '/InitiativeandPersonalandSocialManagement/Lesson7.1A2MotivationandSelfKnowledge.html',
    },
    {
      slug: 'lesson-7-2-a2-adaptability-and-innovation',
      title: 'Lesson 7.2 A2 Adaptability and Innovation',
      file: '/InitiativeandPersonalandSocialManagement/Lesson7.2A2AdaptabilityandInnovation.html',
    },
    {
      slug: 'lesson-7-3-a2-personal-management',
      title: 'Lesson 7.3 A2 Personal Management',
      file: '/InitiativeandPersonalandSocialManagement/Lesson7.3A2PersonalManagement.html',
    },
    {
      slug: 'lesson-7-4-a2-empathy-and-conflict',
      title: 'Lesson 7.4 A2 Empathy and Conflict',
      file: '/InitiativeandPersonalandSocialManagement/Lesson7.4A2EmpathyandConflict.html',
    },
    {
      slug: 'lesson-7-a2-intro',
      title: 'Lesson 7 A2 Intro',
      file: '/InitiativeandPersonalandSocialManagement/Lesson7A2Intro.html',
    },
  ],
},


  MathematicsLeveling: {
    title: 'Mathematics Leveling',
    lessons: [
      { slug: 'lesson-5-1-a2-types-of-numbers-in-arithmetic',    title: 'Lesson 5.1 A2 Types of Numbers in Arithmetic',    file: '/MathematicsLeveling/Lesson5.1A2TypesofNumbersinArithmetic.html' },
      { slug: 'lesson-5-2-a2-linear-equations',                   title: 'Lesson 5.2 A2 Linear Equations',                   file: '/MathematicsLeveling/Lesson5.2A2LinearEquations.html' },
      { slug: 'lesson-5-3-a2-simplifying-and-factoring-polynomials', title: 'Lesson 5.3 A2 Simplifying and Factoring Polynomials', file: '/MathematicsLeveling/Lesson5.3A2SimplifyingandFactoringPolynomials.html' },
      { slug: 'lesson-5-4-a2-graphing-linear-equations',          title: 'Lesson 5.4 A2 Graphing Linear Equations',          file: '/MathematicsLeveling/Lesson5.4A2GraphingLinearEquations.html' },
      { slug: 'lesson-5-5-a2-inequalities-and-modeling',          title: 'Lesson 5.5 A2 Inequalities and Modeling',          file: '/MathematicsLeveling/Lesson5.5A2InequalitiesandModeling.html' },
      { slug: 'lesson-5-a2-intro',                                title: 'Lesson 5 A2 Intro',                                file: '/MathematicsLeveling/Lesson5A2Intro.html' },
    ],
  },

  RequirementsSpecification: {
    title: 'Requirements Specification',
    lessons: [
      { slug: 'lesson-1-1-a2-what-is-software',         title: 'Lesson 1.1 A2 What is Software',         file: '/RequirementsSpecification/Lesson1.1A2WhatisSoftware.html' },
      { slug: 'lesson-1-2-a2-kinds-of-software',        title: 'Lesson 1.2 A2 Kinds of Software',        file: '/RequirementsSpecification/Lesson1.2A2KindsofSoftware.html' },
      { slug: 'lesson-1-3-a2-software-history',         title: 'Lesson 1.3 A2 Software History',         file: '/RequirementsSpecification/Lesson1.3A2SoftwareHistory.html' },
      { slug: 'lesson-1-4-b1-requirements-specification', title: 'Lesson 1.4 B1 Requirements Specification', file: '/RequirementsSpecification/Lesson1.4B1RequirementsSpecification.html' },
      { slug: 'lesson-1-5-b1-starting-a-project',       title: 'Lesson 1.5 B1 Starting a Project',       file: '/RequirementsSpecification/Lesson1.5B1StartingaProject.html' },
      { slug: 'lesson-1-6-b1-requirements-considerations', title: 'Lesson 1.6 B1 Requirements Considerations', file: '/RequirementsSpecification/Lesson1.6B1RequirementsConsiderations.html' },
      { slug: 'lesson-1-a2-intro',                      title: 'Lesson 1 A2 Intro',                      file: '/RequirementsSpecification/Lesson1A2Intro.html' },
    ],
  },
};
