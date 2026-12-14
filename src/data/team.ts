export interface CoreTeamMember {
  id: string;
  name: string;
  role: string;
  photo: string | null;
  photoAlt: string;
}

export const CORE_TEAM: CoreTeamMember[] = [
  {
    id: 'israel-onyah',
    name: 'Israel Onyah',
    role: 'Lead (Marketing and Community)',
    photo: '/assets/aistudio/Israel_d3d754b2.JPG',
    photoAlt: 'Israel Onyah — Lead (Marketing and Community) at Blockchain Benue',
  },
  {
    id: 'john-jerry-edache',
    name: 'John Jerry Edache',
    role: 'Co-Lead (Operations)',
    photo: '/assets/aistudio/John_Jerry_Edache_0fe18291.jpg',
    photoAlt: 'John Jerry Edache — Co-Lead (Operations) at Blockchain Benue',
  },
  {
    id: 'jonas-victor',
    name: 'Jonas Victor',
    role: 'Co-Lead (DevRel)',
    photo: '/assets/aistudio/Jonas_Victor_799671e2.png',
    photoAlt: 'Jonas Victor — Co-Lead (DevRel) at Blockchain Benue',
  },
  {
    id: 'ngutor-aaron-afer',
    name: 'Ngutor Aaron Afer',
    role: 'Co-Lead (Partnerships and Programs)',
    photo: '/assets/aistudio/Ngutor_Aaron_Afer_31d8dcde.jpg',
    photoAlt: 'Ngutor Aaron Afer — Co-Lead (Partnerships and Programs) at Blockchain Benue',
  },
  {
    id: 'faith-abinya',
    name: 'Faith Abinya',
    role: 'Co-Lead (Media & Communications)',
    photo: '/assets/aistudio/Faith_c712b020.jpg',
    photoAlt: 'Faith Abinya — Co-Lead (Media & Communications) at Blockchain Benue',
  },
];
