// Phase 3: replace this content provider with Sanity queries; components keep the same data contract.
export const program = { name: 'D13', brand: 'Dspace', tallyFormId: 'WOG65R', email: 'dspace.sale@gmail.com', tagline: 'Room for new ideas.' };
export const navigation = [{label:'About',href:'#about'},{label:'Support',href:'#offer'},{label:'Spaces',href:'#spaces'},{label:'How it works',href:'#process'}];
export const venues = [
 {name:'Theater',number:'01',capacity:'Up to 60 guests',description:'Woven rattan arches and a bamboo ceiling create a warm, focused setting for conversations, performances and shared ideas.',image:'theater',label:'Talks · Performances'},
 {name:'The Ring',number:'02',capacity:'Up to 200 guests',description:'An open, flexible hall defined by a central ring of light. A starting point for exhibitions, interactive experiences and gatherings.',image:'ring',label:'Exhibitions · Gatherings'},
 {name:'Sky Dome',number:'03',capacity:'Up to 60 guests',description:'More than 1,200 chair frames form a blue-toned dome. A calm, immersive setting for workshops, experimentation and making.',image:'dome',label:'Workshops · Experiments'}
];
export const faqs = [
 {q:'What does Dspace sponsor?',a:'Dspace sponsors the approved event venue and the standard equipment included with the selected hall. The specific equipment list will be confirmed during project discussions.'},
 {q:'Are there any additional costs?',a:'Equipment, services or requirements outside the standard package may incur additional fees, subject to agreement. Include your requirements in the application so the scope can be agreed from the start.'},
 {q:'Who handles production and event operations?',a:'Project organisers are responsible for creative content, production, staffing, setup and event operations. Dspace provides the venue and equipment within the agreed scope.'},
 {q:'Can I choose a venue?',a:'You can indicate your preferred venue in the application. The final choice depends on the project’s suitability and venue availability.'},
 {q:'How are projects selected?',a:'D13 prioritises original, creative and interactive ideas that offer memorable experiences. Feasibility and suitability for the space are also considered.'},
 {q:'Does my project need to be fully developed?',a:'Present a clear concept, the intended audience experience and an outline of your execution plan. A portfolio and supporting materials help Dspace understand your approach.'}
];
export const applicationCategories = ['Applicant profile','Portfolio / creative background','Project concept','Creative differentiation','Audience experience','Event format','Timeline and execution plan','Preferred venue','Equipment and additional requirements','Proposal / supporting materials','Consent to personal data processing'];
// Future Projects / Stories can have their own content provider and routes; intentionally absent in V1.
