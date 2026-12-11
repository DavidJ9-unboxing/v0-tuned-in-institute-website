export type AgeStage = {
  id: string
  ages: string
  title: string
  understands: string
  helps: string[]
  say: string[]
  watchFor: string
}

export const firstSteps = [
  {
    title: 'Steady yourself first.',
    body: 'Children read your face and voice before your words. Take a breath, step away from the news if you need to, and come back when you can be calm enough to listen.',
  },
  {
    title: 'Find out what they already know.',
    body: '\u201cWhat have you heard? What did you see?\u201d Kids often fill gaps with something scarier than the truth. You can\u2019t correct what you haven\u2019t heard.',
  },
  {
    title: 'Name the feeling.',
    body: '\u201cThat sounds really scary.\u201d Feelings that get named settle faster than feelings that get explained away.',
  },
  {
    title: 'Tell the truth, at their size.',
    body: 'Give simple, honest facts that match their age. You don\u2019t have to share every detail, and you don\u2019t need every answer.',
  },
  {
    title: 'Point to what\u2019s steady.',
    body: 'Who keeps them safe, what stays the same, what happens tomorrow. Predictability is one of the most calming things a child can have.',
  },
  {
    title: 'Keep the door open.',
    body: 'One big talk is rarely enough. \u201cYou can always come back and ask me about this\u201d tells them the topic isn\u2019t too big for you.',
  },
]

export const ageStages: AgeStage[] = [
  {
    id: 'ages-2-5',
    ages: 'Ages 2\u20135',
    title: 'Toddlers and preschoolers',
    understands:
      'Young children can\u2019t separate a video from real life or a past event from right now. Seeing something on a screen can feel like it is happening in their own home. They notice your stress more than the news itself.',
    helps: [
      'Keep news and scrolling out of their sight and earshot.',
      'Use very few words, a calm voice and lots of closeness.',
      'Protect routines: meals, naps, bedtime, the same goodbye.',
      'Let them play it out. Rescue games and crashing toys are how they process.',
    ],
    say: [
      'Something sad happened far away. Grown-ups are helping. You are safe, and I\u2019m right here.',
      'It\u2019s okay to feel scared. Want a big hug?',
    ],
    watchFor:
      'Clinginess, more tantrums, toileting or sleep regression, or replaying the event over and over in play.',
  },
  {
    id: 'ages-6-8',
    ages: 'Ages 6\u20138',
    title: 'Early elementary',
    understands:
      'They hear about events at school and from older kids, often in pieces. They start to wonder whether it could happen to them or the people they love, and they may worry quietly.',
    helps: [
      'Ask what they heard before you explain anything.',
      'Give short, concrete facts and correct the scary myths.',
      'Talk about the helpers: firefighters, doctors, teachers, neighbors.',
      'Offer a way to act, like drawing a card or helping a neighbor.',
    ],
    say: [
      'What did your friends say about it? Let\u2019s figure out what\u2019s true together.',
      'Something scary happened, and lots of people are working to help. It\u2019s not happening here, and our family has a plan to stay safe.',
    ],
    watchFor:
      'Stomachaches or headaches, trouble sleeping, new fears about school or being apart from you, or asking the same question many times.',
  },
  {
    id: 'ages-9-12',
    ages: 'Ages 9\u201312',
    title: 'Tweens',
    understands:
      'Tweens can handle more facts and often have phones, group chats or YouTube. They are building a sense of fairness and justice, and may feel angry, helpless or embarrassed to admit they\u2019re scared.',
    helps: [
      'Ask what they\u2019re seeing online, with curiosity instead of alarm.',
      'Teach them to ask where a video came from and what might be missing.',
      'Share your values without lecturing.',
      'Turn worry into action: a donation, a letter or learning more together.',
    ],
    say: [
      'What are people in your group chats saying about it? How does it sit with you?',
      'Videos usually show the worst few seconds. Let\u2019s look at what actually happened.',
    ],
    watchFor:
      'Irritability, withdrawing from friends, nonstop checking for updates, or saying \u201cI\u2019m fine\u201d while seeming on edge.',
  },
  {
    id: 'ages-13-18',
    ages: 'Ages 13\u201318',
    title: 'Teens',
    understands:
      'Teens often see more graphic content than adults do, and see it first. They are forming their own views, may feel strongly about what happened, and often turn to friends before parents.',
    helps: [
      'Have a real conversation and ask their opinion before sharing yours.',
      'Talk openly about how algorithms push upsetting content and why stepping away helps.',
      'Support healthy action: volunteering, advocacy or talking with peers.',
      'Model your own limits with news and screens.',
    ],
    say: [
      'I\u2019ve seen a lot of this online too. What are you seeing, and how are you holding up?',
      'You don\u2019t have to watch every video to care about what happened.',
    ],
    watchFor:
      'Doomscrolling late at night, numbness or hopelessness, sleep changes, pulling away from family or risky coping like substances.',
  },
]

export const socialMediaPoints = [
  {
    title: 'Seeing can feel like being there.',
    body: 'A child\u2019s nervous system can react to graphic video almost as if it happened to them. Researchers call this vicarious exposure, and it is real even for kids who are far from the event.',
  },
  {
    title: 'The feed multiplies it.',
    body: 'One video becomes fifty. Algorithms reward strong reactions, so the same frightening moment can show up again and again until it feels like it is everywhere.',
  },
  {
    title: 'Clips leave out the story.',
    body: 'Short videos rarely show what happened before or after. Kids tend to fill in the worst version, which can feel more threatening than the facts.',
  },
]

export const mediaSteps = [
  'Watch together when you can, instead of banning it outright.',
  'Ask, \u201cHow did that feel to watch?\u201d after upsetting content.',
  'Turn off autoplay, and mute or hide graphic accounts and keywords.',
  'Keep phones out of bedrooms at night, when worry is strongest.',
  'Limit your own scrolling around your kids. They notice.',
]

export const mistakes = [
  {
    title: 'Saying nothing.',
    body: 'Silence tells kids the topic is too scary to talk about, and leaves them alone with it.',
  },
  {
    title: 'Handing them adult fear.',
    body: 'Your anxiety, anger or opinions can become their burden. Regulate first, then talk.',
  },
  {
    title: 'Making promises you can\u2019t keep.',
    body: 'Instead of \u201cThat will never happen to us,\u201d try \u201cWhatever happens, we\u2019ll handle it together.\u201d',
  },
  {
    title: 'Over-sharing details.',
    body: 'Graphic details don\u2019t make kids safer. Give the facts they need for their age.',
  },
]

export const getHelpSigns = [
  'Changes in sleep, eating or behavior that last more than a few weeks',
  'Fear or worry that gets in the way of school, friends or daily life',
  'Ongoing nightmares, flashbacks or avoiding reminders of the event',
  'Talk of hopelessness, self-harm or not wanting to be here',
]
