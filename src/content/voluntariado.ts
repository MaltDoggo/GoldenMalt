// Add confirmed experiences here. The public narrative is intentionally empty until supplied.
type LocalizedEvent = { title:string; organization:string; category:string; summary:string; story:string };
type VolunteerEvent = { id:string; es:LocalizedEvent; en:LocalizedEvent };
export const volunteerEvents:VolunteerEvent[] = [
  {id:"actor-social-minsa",es:{title:"Actor social en la lucha contra la anemia",organization:"MINSA · Moquegua",category:"SALUD COMUNITARIA",summary:"Participación como actor social en iniciativas relacionadas con la anemia.",story:""},en:{title:"Community health worker in anemia prevention",organization:"MINSA · Moquegua",category:"COMMUNITY HEALTH",summary:"Participation as a community actor in anemia-related initiatives.",story:""}},
  {id:"kuraq-nanayki",es:{title:"Kuraq Ñañayki",organization:"WIM Perú",category:"EDUCACIÓN Y STEM",summary:"Participación en actividades de tutoría STEM.",story:""},en:{title:"Kuraq Ñañayki",organization:"WIM Peru",category:"EDUCATION AND STEM",summary:"Participation in STEM tutoring activities.",story:""}},
  {id:"moquegua-sin-tabues",es:{title:"Moquegua Sin Tabúes",organization:"Actividad con stand de DEMUNA",category:"PARTICIPACIÓN COMUNITARIA",summary:"Participación en una actividad comunitaria vinculada al stand de DEMUNA.",story:""},en:{title:"Moquegua Sin Tabúes",organization:"Activity involving the DEMUNA stand",category:"COMMUNITY ENGAGEMENT",summary:"Participation in a community activity involving the DEMUNA stand.",story:""}}
];
