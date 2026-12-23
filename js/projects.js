// The ids double as permanent links. Categories may overlap.
const projects = [
  {
    id:'accessible-descriptions', title:'Writing with AI feedback', year:'2026', type:'Accessibility & human–AI interaction',
    categories:['Human–AI'],
    lead:'What extra work does an AI suggestion create for the person writing an image description?',
    role:'Designer, developer & researcher', context:'KTH · Master’s thesis',
    tools:'React, Gemini, NASA-TLX, interaction logs',
    image:'description-study.png', alt:'An image description task with a photograph on the left and a draft and AI feedback on the right.',
    caption:'AI-assisted condition, Figure 3 from my KTH thesis. The writer sees the image. Gemini receives only the draft.',
    stages:[
      ['Ask what a reader needs', 'Formative conversations with two blind and low-vision people and a review of accessibility guidance informed the task. I wanted to understand the author’s work in deciding what information belongs in a description.'],
      ['Keep the writer in control', 'I built a React interface in which the writer drafts a description first. In the assisted condition the writer must request feedback once, then decides what to revise. Because Gemini only receives text, it cannot verify that a suggestion matches the image.'],
      ['Compare two workflows', 'Twelve sighted creators each completed six tasks, with and without AI feedback. I compared workload ratings within participants, inspected revisions in interaction logs and used interviews to interpret the effort behind them.'],
      ['More revision, more pressure', 'Creators revised 35 of 36 assisted drafts. Median time pressure rose from 2.50 to 2.83 and frustration from 2.67 to 3.00. Both differences were statistically significant. The study measured the writers’ experience. It does not show whether blind and low-vision readers preferred the resulting descriptions.'],
      ['A next iteration', 'I would test shorter, optional prompts that distinguish a writing suggestion from a claim the author needs to check against the image. I would also ask readers to evaluate the descriptions in context.']
    ],
    links:[['Research record','#research']]
  },
  {
    id:'compose-with-the-sdgs', title:'Compose with the SDGs', year:'2025–26', type:'Data sonification',
    categories:['Data & sound','Civic design'],
    lead:'What can a gap in a melody tell us about missing public data?',
    role:'Researcher, designer & developer', context:'KTH · ICAD 2026',
    tools:'JavaScript, Mapbox, Tone.js, Web Audio',
    image:'compose-with-the-sdgs.webp', alt:'A country map, Sustainable Development Goal selector and a score of coloured notes.',
    caption:'The map selects a place. A musical staff keeps the chosen data points visible and editable.',
    stages:[
      ['From hearing to composing', 'I started with a SuperCollider mapping prototype. After usability feedback, I rebuilt the experience for the web. A listener can select a goal, place and year, add a note to a score, then rearrange and replay the sequence.'],
      ['Give absence a form', 'Each of the 17 goals has its own instrument. An indicator’s value sets pitch. For a missing observation I kept a rest on the staff. Dropping that year would have closed the gap and made the sequence sound complete.'],
      ['Follow the choices', 'I led the study and analysis with nine participants using questionnaires, interaction logs, recordings and interviews. Participants explored an average of 18.4 countries and used 8.7 in their final compositions. Several asked why observations were missing for particular places or years.'],
      ['What the study supports', 'The logs showed exploration beyond the finished music. The interviews helped explain why people followed those detours. A single session leaves open whether the curiosity continued afterwards.']
    ],
    links:[['Research record','#research']]
  },
  {
    id:'echo-of-action', title:'Echo of Action', year:'2025', type:'Museum installation',
    categories:['Physical','Data & sound','Civic design'],
    lead:'A visitor’s gesture changes the fate of a planet.',
    role:'Interaction designer & researcher', context:'KTH · Tekniska Museet, Stockholm',
    tools:'Unity, C#, MediaPipe, SuperCollider',
    image:'echo-of-action.webp', alt:'A visitor faces three projected planets on a curved museum wall lit in violet.',
    caption:'NAVET Student Festival 2025, Swedish National Museum of Science and Technology.',
    stages:[
      ['Invite the first gesture', 'A visitor walking through the museum has no controller and little time to learn a system. I built the invitation into the projection itself. A prompt to make a fist gives the visitor a way to start exploring one of three planets.'],
      ['Make a choice tangible', 'I led the concept and interaction narrative and implemented gesture recognition. MediaPipe tracks movement, Unity changes the projected planet, and spatial sound reinforces the consequences of extraction or conservation. The visitor can see and hear what their movement did.'],
      ['Study it on the museum floor', 'I coordinated exhibition requirements with the museum and evaluated the installation in situ. I collected 30 questionnaire responses and conducted seven interviews. I used non-parametric tests and effect sizes for the ratings and reflexive thematic analysis for visitors’ accounts.'],
      ['What counts as understanding?', 'Learning to trigger a planet is different from reflecting on resource use. The interviews gave me a way to ask what visitors thought their actions meant. A brief festival encounter cannot establish lasting changes in behaviour.']
    ],
    links:[['Watch installation video','https://youtu.be/4AFU7MAPwu8'],['KTH festival programme','https://www.kth.se/sv/navet/for-students/navet-student-festival/selected-projects-navet-student-festival-2025-1.1424702']]
  },
  {
    id:'commuticate', title:'Commuticate', year:'2024', type:'Physical + digital interaction',
    categories:['Civic design','Physical'],
    lead:'How can cyclists flag a hazard without reaching for a phone?',
    role:'Mobile UI designer & prototyper', context:'KTH · Team project',
    tools:'Figma, Arduino, sensors and haptics',
    image:'commuticate-ui.png', alt:'Four screens of the cycling app showing sign-in, a log, map pins and community discussion.',
    caption:'I designed the mobile screens, from reviewing saved locations to discussing an incident.',
    stages:[
      ['Separate the ride from the report', 'We acted out the commute and interviewed riders and experts. I treated a rider’s attention as a design constraint. Marking a place belongs on the handlebars. Describing what happened can wait until the rider stops.'],
      ['One press on the bike', 'I helped solder and debug a handlebar prototype with a button, proximity sensing and vibration. The button marks a location. The vibration motor gives us a way to signal proximity without asking the rider to look down. I also took part in usability testing.'],
      ['A shared map after the ride', 'I designed all the app screens. A private log gives a rider a chance to find an event and add context. The map and discussion view let others see what happened at that location. A single tap during a ride is too little evidence to publish a warning automatically.'],
      ['What I would test next', 'Can riders distinguish an accidental press from an event they meant to share when they look back at the log? I would test that delay on a controlled route before making any claim about safety on the road.']
    ],
    extra:['commuticate.webp','The assembled handlebar prototype and the mobile interface on a laptop.','Physical prototype and companion interface during testing.'],
    links:[['Open Figma prototype','https://www.figma.com/proto/ViSprk1YdK0ijK5poHEFrI/Group12-Commuticate?node-id=322-187&scaling=scale-down&content-scaling=fixed&page-id=266%3A18&starting-point-node-id=322%3A187']]
  },
  {
    id:'studyability-map', title:'Studyability Map', year:'2024', type:'Information visualisation',
    categories:['Data & sound'],
    lead:'How can a student compare 621 universities without losing sight of everyday life in each city?',
    role:'Visual design lead & front-end developer', context:'KTH · Team project',
    tools:'TypeScript, D3.js, Mapbox, Figma',
    image:'studyability-map.webp', alt:'Linked parallel coordinates, scatterplot, university map and comparison list.',
    caption:'A shared selection connects geographic context to cost, climate and university rankings.',
    stages:[
      ['Let students set their priorities', 'A ranking gives every applicant the same order. Our comparison tool lets a student narrow the field using tuition, living costs, climate, academic rank and the local English-speaking environment.'],
      ['Keep one selection across views', 'I led visual design and designed how filters carry across the parallel coordinates, scatterplot and map. I implemented front-end and data handling in TypeScript. A student can narrow the budget range, inspect a trade-off and locate the remaining options without rebuilding the shortlist.'],
      ['Review in three rounds', 'We used three classroom reviews with peers and instructors to refine the prototype. That feedback informed the design, but it leaves an important question for a field study. Can applicants explain why a university disappeared after several filters changed?']
    ],
    links:[['Watch the walkthrough','https://youtu.be/S9D8J1vjjhs']]
  },
  {
    id:'national-invoicing', title:'Public invoicing services', year:'2022–24', type:'Public-sector service design',
    categories:['Civic design'],
    lead:'How does a tax rule become a sequence of actions a person can complete?',
    role:'Junior systems analyst', context:'China National Software & Service Co., Ltd.',
    tools:'User scenarios, information architecture, Axure, acceptance testing',
    caption:'A simplified account of my design process for China’s national electronic invoicing platform. No internal screens or taxpayer data are reproduced.',
    stages:[
      ['Start with the service', 'Before joining the platform team, I worked in tax administration from 2016 to 2020. I implemented preferential policies for people with disabilities and small businesses and trained enterprises and local offices. I saw how much explanation a seemingly simple rule could require.'],
      ['Turn a rule into a walkthrough', 'As a systems analyst, I translated requirements into user scenarios. I mapped the information people needed at each step, designed the interaction flow and built clickable Axure prototypes. A scenario gave the team a concrete task to walk through together.'],
      ['Coordinate review and acceptance', 'I worked with tax authorities, developers and visual designers through successive interface revisions and acceptance testing. The same flow had to communicate policy intent, the actions a person could take and the system behaviour the team would test.'],
      ['A question I took into research', 'An expert can check whether a flow follows a rule. The person using it may be better placed to notice what the rule leaves out. I now want to study how people can request and verify a change themselves.']
    ],
    links:[]
  }
];
