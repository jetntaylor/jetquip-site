// First 14 lessons. DRAFT: written with reward-based basics; to be checked by a certified trainer before scaling.
// tag = which quiz problem it helps most. {name} is replaced with the puppy's name.
export const LESSONS = [
  {
    id: 'potty-1', tag: 'potty', min: 10,
    title: 'The potty schedule',
    goal: '{name} learns that outside is the bathroom.',
    steps: [
      'Pick one potty spot outside and always walk {name} to it on a leash.',
      'Go out right after {name} wakes up, after eating or drinking, after play, and before bed.',
      'Stand still and stay quiet. Say one cue word, like "go potty", while they sniff.',
      'The second they finish, praise warmly and give a tiny treat right there, not back inside.',
      'No potty after a few minutes? Go back in, keep {name} close or in the crate, and try again soon.',
      'Write down each potty time today. Patterns show up fast.'
    ],
    expect: 'Accidents are normal in the first weeks. What matters is that outside wins more often each day.',
    safety: 'If {name} is straining, has very frequent accidents even on a schedule, or you see blood, call your vet.'
  },
  {
    id: 'crate-1', tag: 'crate', min: 8,
    title: 'Make the crate the best place in the house',
    goal: '{name} walks into the crate happily on their own.',
    steps: [
      'Leave the crate door open with a soft blanket inside.',
      'Toss a treat just inside. Let {name} go in and come out freely. Repeat 5 times.',
      'Toss treats further back so {name} steps all the way in.',
      'Feed one meal today inside the crate with the door open.',
      'Once relaxed, close the door for a few seconds while they eat, then open it before they fuss.'
    ],
    expect: 'Some puppies love the crate on day one; others need a few days. Go at their pace.',
    safety: 'Never use the crate as punishment, so it stays a happy place.'
  },
  {
    id: 'biting-1', tag: 'biting', min: 8,
    title: 'Teach a soft mouth',
    goal: '{name} learns that teeth on skin ends the fun and toys keep it going.',
    steps: [
      'Keep a tug toy or soft chew in your hand or pocket during play.',
      'When teeth touch skin, freeze and go still, then calmly offer the toy instead.',
      'Praise and keep playing when {name} bites the toy.',
      'If biting keeps going, calmly stand up and step away for a short pause, then try again.',
      'End play sessions before {name} gets over-excited.'
    ],
    expect: 'Puppy biting is normal mouthing. It fades with practice as {name} grows, not overnight.',
    safety: 'If biting comes with stiff body, hard staring or growling over food or toys, talk to your vet or a certified trainer.'
  },
  {
    id: 'name-1', tag: 'basics', min: 5,
    title: 'Name game: look at me',
    goal: '{name} turns to you when they hear their name.',
    steps: [
      'Hold a few tiny treats. Say "{name}" once in a happy voice.',
      'The moment they look at you, say "yes!" and give a treat.',
      'Repeat 10 times in a quiet room.',
      'Try again in a different room later today.'
    ],
    expect: 'Within a few days, {name} should whip their head around at their name.'
  },
  {
    id: 'crate-2', tag: 'night', min: 10,
    title: 'Quiet nights: the bedtime routine',
    goal: 'A calm bedtime routine so everyone sleeps more.',
    steps: [
      'An hour before bed: a short play session, then quiet time.',
      'Last potty trip right before bed.',
      'Put the crate near your bed for now so {name} can hear and smell you.',
      'Give a safe chew or snuffle toy in the crate and keep lights low.',
      'If {name} cries in the night, take them out to potty calmly and quietly, no play, then straight back to bed.'
    ],
    expect: 'The first nights are the hardest. Being close by usually helps a lot.',
    safety: 'Only leave toys and chews in the crate that are safe to have unsupervised.'
  },
  {
    id: 'potty-2', tag: 'potty', min: 5,
    title: 'Accidents: clean up, no scolding',
    goal: 'Accidents stop repeating in the same spot.',
    steps: [
      'If you catch {name} mid-accident, calmly pick them up or lead them outside to finish.',
      'Praise if they finish outside.',
      'Clean the spot with an enzyme cleaner made for pet messes, so the smell is gone.',
      'Never scold after the fact. Puppies do not connect it to the accident and may start hiding to potty.',
      'Ask yourself what came right before the accident, and add a potty trip at that moment next time.'
    ],
    expect: 'Fewer repeat spots within a week of thorough clean-ups.'
  },
  {
    id: 'biting-2', tag: 'biting', min: 10,
    title: 'Witching hour: the evening zoomies plan',
    goal: 'Get through the crazy evening hour without bitten ankles.',
    steps: [
      'Notice when the zoomies usually start. Plan for it 15 minutes early.',
      'Do a sniffing game: scatter a few treats in the grass or on a towel.',
      'Then a short tug or fetch session with a toy.',
      'Then a potty trip and a calm chew in the crate or pen.',
      'Many over-wild puppies are actually overtired. A nap can fix more than a lesson.'
    ],
    expect: 'A predictable evening routine usually calms the worst hour within a week.'
  },
  {
    id: 'chew-1', tag: 'chewing', min: 7,
    title: 'Chew rules: what is yours, what is theirs',
    goal: '{name} chooses their chews over your stuff.',
    steps: [
      'Puppy-proof one room: shoes, cords and socks up high.',
      'Put out 3 or 4 different chews. Rotate them daily so they stay interesting.',
      'If {name} grabs something of yours, trade: offer a treat or a chew, then calmly take the item away.',
      'Praise every time you see them chewing their own toys.'
    ],
    expect: 'Trading instead of chasing teaches {name} to bring things to you, not run off with them.',
    safety: 'Ask your vet which chews are safe for your puppy size and age.'
  },
  {
    id: 'jump-1', tag: 'jumping', min: 8,
    title: 'Four paws on the floor',
    goal: '{name} learns that sitting gets attention, jumping does not.',
    steps: [
      'Hold a treat at {name}\'s nose and slowly move it up and back. When their bottom touches down, say "yes!" and treat.',
      'Repeat until they sit quickly. Add the word "sit".',
      'When you come home, greet {name} only when four paws are on the floor.',
      'If they jump, turn away calmly. The moment paws are down, turn back and greet them.',
      'Ask family and guests to do the same.'
    ],
    expect: 'Jumping can get worse for a day or two before it improves. Stay consistent.'
  },
  {
    id: 'handle-1', tag: 'basics', min: 5,
    title: 'Happy handling: paws, ears, mouth',
    goal: 'Vet visits and nail trims are easier for life.',
    steps: [
      'Touch one paw for one second, then give a treat.',
      'Do the same for ears, then gently lift a lip.',
      'Keep each touch short. Stop before {name} wiggles away.',
      'Do a few touches each day while they are calm.'
    ],
    expect: 'Most puppies start leaning into handling after a week of short, positive sessions.'
  },
  {
    id: 'social-1', tag: 'social', min: 10,
    title: 'Meet the world, safely',
    goal: '{name} grows up calm around new sights and sounds.',
    steps: [
      'Ask your vet which places are safe before vaccines are finished.',
      'Today, pick 3 new things: a hat, an umbrella, a vacuum turned off, a car door.',
      'Let {name} look and sniff at their own pace. Treat for calm curiosity.',
      'Watch from a distance if something seems scary, and never force a closer look.',
      'Carry {name} to watch the world from your arms, like a busy sidewalk or a parking lot.'
    ],
    expect: 'Short, happy, new experiences matter more than lots of scary ones.',
    safety: 'If {name} is very fearful (hiding, trembling, not taking treats), back off and ask a certified trainer.'
  },
  {
    id: 'alone-1', tag: 'alone', min: 10,
    title: 'Little bits of alone time',
    goal: '{name} learns that you always come back.',
    steps: [
      'Give {name} a chew in the crate or pen.',
      'Step out of sight for a few seconds, then come back calmly. No big fuss.',
      'Slowly build up: a few seconds, then a minute, then a few minutes, over days.',
      'Practice on days you are home too, not only when you must leave.'
    ],
    expect: 'Building slowly now helps prevent stress about being alone later.',
    safety: 'Nonstop crying, drooling or trying to escape when alone? Talk to your vet or a certified trainer.'
  },
  {
    id: 'leash-1', tag: 'leash', min: 8,
    title: 'Leash means good things',
    goal: '{name} is happy to wear a collar or harness and leash.',
    steps: [
      'Show the harness, give a treat. Put it on for a few seconds, treat, take it off.',
      'Clip on the leash indoors and let it trail while you play. Always supervise.',
      'Pick up the leash and walk a few steps. Treat when {name} is near your side.',
      'If they pull, stop and wait. Walk on when the leash goes loose.'
    ],
    expect: 'Indoor practice first makes outdoor walks much less chaotic.'
  },
  {
    id: 'recall-1', tag: 'recall', min: 8,
    title: 'Come! The recall game',
    goal: '{name} runs to you when called.',
    steps: [
      'Sit on the floor with a family member across the room.',
      'Take turns saying "{name}, come!" once, in a happy voice.',
      'When {name} reaches you, party: praise plus a great treat.',
      'Never call {name} to you for something they dislike, like a bath or the end of play.'
    ],
    expect: 'Recall is built over months. Lots of easy wins now make it strong later.'
  }
];

// Order: lessons for the top problem first, then the rest in the default order.
export function orderFor(top) {
  const map = { night: ['night', 'crate'], crate: ['crate', 'night'] };
  const tags = map[top] || [top];
  const first = LESSONS.filter(l => tags.includes(l.tag));
  const rest = LESSONS.filter(l => !tags.includes(l.tag));
  return [...first, ...rest];
}

export const fill = (s, name) => s.replaceAll('{name}', name || 'your puppy');
