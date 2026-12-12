export type InjurySlug = "patellar-dislocation" | "acl-injuries" | "meniscus-tears";

export interface InjuryGuide {
  slug: InjurySlug;
  title: string;
  shortTitle: string;
  tagline: string;
  overview: string;
  anatomyExplanation: string;
  diagramCaption: string;
  commonlyReportedSymptoms: string[];
  whyAssessmentMatters: string;
  treatmentAndRehabPathways: {
    heading: string;
    description: string;
  }[];
  questionsForClinician: string[];
}

export const INJURY_GUIDES: readonly InjuryGuide[] = [
  {
    slug: "patellar-dislocation",
    title: "Patellar Dislocation",
    shortTitle: "Patellar Dislocation",
    tagline: "When the kneecap slips out of its normal groove at the front of the knee.",
    overview:
      "A patellar dislocation occurs when the kneecap (patella) moves completely out of the shallow groove at the lower end of the thigh bone, usually toward the outer side of the knee. Sometimes the kneecap moves back into place on its own, while other times a clinician must guide it back safely.",
    anatomyExplanation:
      "Normally, the patella glides smoothly up and down inside the femoral trochlear groove as the knee bends and straightens. Soft tissues — particularly the medial patellofemoral ligament (MPFL) on the inner side — together with the quadriceps muscles help keep the kneecap centred during movement.",
    diagramCaption:
      "Anterior knee anatomy showing the patella (kneecap) in its normal position. This illustration does not depict a dislocation.",
    commonlyReportedSymptoms: [
      "A visible shift or out-of-place appearance of the kneecap at the time of injury.",
      "Sudden pain at the front or inner edge of the knee, often after a twisting movement or direct knock.",
      "Noticeable swelling around the joint developing soon after the event.",
      "Tenderness along the inner border of the kneecap or a feeling that the knee may slip again.",
    ],
    whyAssessmentMatters:
      "Even when a kneecap returns to its groove spontaneously, a medical examination helps check for associated cartilage or bone bruising, assess stabilising ligaments, and confirm safe weight-bearing and bracing guidance. Clinicians may use physical examination and imaging such as X-ray or MRI when appropriate.",
    treatmentAndRehabPathways: [
      {
        heading: "Initial protection & clinical evaluation",
        description:
          "Early care commonly focuses on confirming joint alignment, managing swelling, and following clinician guidance on temporary support or weight-bearing.",
      },
      {
        heading: "Structured non-surgical rehabilitation",
        description:
          "Many first-time patellar dislocations are managed with supervised physiotherapy aimed at restoring comfortable range of motion, quadriceps and hip strength, and controlled tracking.",
      },
      {
        heading: "Specialist & surgical discussion when indicated",
        description:
          "If there is an associated cartilage fragment, anatomical risk factors, or repeated dislocations, an orthopaedic specialist may discuss whether surgical stabilisation is appropriate.",
      },
    ],
    questionsForClinician: [
      "Do I need imaging (such as an X-ray or MRI) to check the cartilage and stabilising ligaments?",
      "Should I wear a brace or limit how far I bend my knee during the early recovery phase?",
      "Which gentle exercises are safe for me to begin, and which movements should I avoid for now?",
      "What milestones will tell us I am ready to return to everyday stairs or recreational sport?",
      "What warning signs would mean I should contact the clinic sooner than scheduled?",
    ],
  },
  {
    slug: "acl-injuries",
    title: "ACL Injuries",
    shortTitle: "ACL Injuries",
    tagline: "Sprain or tear of the anterior cruciate ligament, a key internal knee stabiliser.",
    overview:
      "An ACL (anterior cruciate ligament) injury involves stretching, partial tearing, or a complete tear of one of the central ligaments inside the knee. It commonly happens during non-contact pivoting, sudden deceleration, awkward landings in sport, or a direct impact to the knee.",
    anatomyExplanation:
      "The ACL runs diagonally inside the centre of the knee between the thigh bone (femur) and shin bone (tibia). Its main role is to limit excessive forward sliding of the shin bone and control rotational stability when cutting, turning, or landing.",
    diagramCaption:
      "Posterior and side views of the right knee showing the ACL and PCL between the femur and tibia. Normal anatomy is shown, not a ligament tear.",
    commonlyReportedSymptoms: [
      "A distinct popping sensation or sound inside the knee at the moment of injury.",
      "Rapid swelling inside the knee joint within the first several hours.",
      "Difficulty bearing full weight or feeling that the knee buckles or gives way when turning.",
      "Reduced ability to fully straighten or comfortably bend the knee.",
    ],
    whyAssessmentMatters:
      "Prompt assessment by a doctor or physiotherapist helps distinguish an ACL injury from other ligament or cartilage injuries that frequently occur at the same time. A clinician can perform specific stability checks and decide whether MRI imaging is helpful to build an accurate long-term plan.",
    treatmentAndRehabPathways: [
      {
        heading: "Early swelling & mobility management",
        description:
          "Regardless of long-term pathway, early clinician-guided care typically prioritises calming joint swelling, regaining full knee straightening, and reactivating thigh muscles safely.",
      },
      {
        heading: "Non-surgical rehabilitation pathway",
        description:
          "Some people achieve stable daily function and selected activities through dedicated, long-term physiotherapy focused on strength and neuromuscular control without surgery.",
      },
      {
        heading: "Surgical reconstruction & staged rehab",
        description:
          "For individuals with ongoing instability, associated meniscus injuries, or goals involving pivoting sports, an orthopaedic surgeon may discuss ACL reconstruction followed by progressive clinician-supervised rehabilitation.",
      },
    ],
    questionsForClinician: [
      "Are any other structures — such as the meniscus or collateral ligaments — affected alongside the ACL?",
      "Would MRI imaging help clarify my options and guide rehabilitation?",
      "How do non-surgical rehabilitation and ACL reconstruction compare for my daily life and activity goals?",
      "What strength and movement criteria should guide progression rather than time alone?",
      "How can I prepare my knee safely while deciding on my longer-term treatment pathway?",
    ],
  },
  {
    slug: "meniscus-tears",
    title: "Meniscus Tears",
    shortTitle: "Meniscus Tears",
    tagline: "Damage to the C-shaped cartilage cushions that distribute load inside the knee.",
    overview:
      "Each knee contains two C-shaped fibrocartilage cushions — the medial (inner) and lateral (outer) menisci. A meniscus tear can occur suddenly during a forceful twist on a bent knee, or develop gradually over time as cartilage becomes more vulnerable to wear.",
    anatomyExplanation:
      "Positioned between the rounded end of the femur and the flat top of the tibia, the menisci act as shock absorbers and load distributors while improving joint congruency. The outer rim of each meniscus has better blood supply than the inner edge, which clinicians consider when discussing healing potential.",
    diagramCaption:
      "Superior (top-down) view of the right tibial plateau showing the medial and lateral menisci and ligament attachments. Normal anatomy is shown, not a meniscus tear.",
    commonlyReportedSymptoms: [
      "Localised pain along the inner or outer joint line of the knee.",
      "Intermittent catching, clicking, or a sensation that the knee momentarily snags.",
      "Swelling or stiffness that may develop gradually over 24 hours after activity.",
      "Pain during deep squatting, kneeling, or twisting movements — or in some cases, inability to fully straighten a locked knee.",
    ],
    whyAssessmentMatters:
      "Meniscus tears vary widely in location, size, and mechanical effect. A healthcare professional can evaluate whether the joint is mechanically locked (which warrants timely medical review), rule out other causes of joint-line pain, and recommend imaging or targeted physiotherapy when appropriate.",
    treatmentAndRehabPathways: [
      {
        heading: "Conservative physiotherapy & load modification",
        description:
          "Many stable or degenerative meniscus tears improve substantially with structured physiotherapy that strengthens surrounding hip and thigh muscles and modifies aggravating deep twists.",
      },
      {
        heading: "Orthopaedic evaluation for mechanical symptoms",
        description:
          "When a tear causes true joint locking or persistent mechanical catching, an orthopaedic specialist may assess whether arthroscopic repair or smoothing is appropriate.",
      },
      {
        heading: "Preserving long-term joint health",
        description:
          "Clinicians generally aim to preserve healthy meniscus tissue whenever possible and emphasise gradual strengthening and joint-friendly movement habits.",
      },
    ],
    questionsForClinician: [
      "Where is the suspected tear located, and does it have characteristics that may respond well to physiotherapy?",
      "Are my symptoms considered mechanical locking that needs specialist orthopaedic review?",
      "Which everyday activities (such as deep squats, kneeling, or stairs) should I modify right now?",
      "If surgery is ever discussed, would meniscus repair or partial trimming be considered, and why?",
      "What signs of progress should I look for over the next several weeks of rehabilitation?",
    ],
  },
] as const;

export function getInjuryBySlug(slug: string): InjuryGuide | undefined {
  return INJURY_GUIDES.find((guide) => guide.slug === slug);
}
