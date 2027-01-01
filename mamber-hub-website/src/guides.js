// Free guides for school, shop, lab and transport owners (/guides and /guides/<slug>).
// Plain data, used in three places so the text always matches:
//   1. src/pages/Guides.jsx (what visitors see)
//   2. functions/_middleware.js (titles, and the same text in the server HTML for search engines)
//   3. src/pageTitles.js (titles when moving between pages)
// To add a guide: add an object here and its address in public/sitemap.xml.
//
// A section has a heading (h) and any of: p (paragraphs), ul (bullets), ol (numbered steps),
// after (paragraphs below the list).
// Everything is plain text, no HTML.

export const GUIDES_INDEX = {
  title: "Free Guides for Schools, Shops and Labs | Mamber Digital Solutions",
  heading: "Free Guides",
  description:
    "Free, practical guides for small businesses in Pakistan: school fee records, choosing software, daily closing for food shops, lab reports, rent a car and pick & drop records.",
};

export const GUIDES = [
  {
    slug: "school-fee-record",
    title: "How to Keep School Fee Records Without Confusion",
    description:
      "A simple system for school fee records: one fee structure, numbered receipts, a monthly defaulter list and a daily cash check. Works with a register, Excel or software.",
    updated: "2027-01-01",
    intro:
      "Most fee arguments with parents start the same way: the parent says the fee was paid, and the school cannot find the entry. The fix is a small routine that is followed every day, whether you use a register, Excel or software.",
    sections: [
      {
        h: "Write the fee structure before the session starts",
        p: [
          "Decide every charge for every class before admissions open, and put it on one page: admission fee, monthly tuition, exam fee, and any transport, book or lab charges. Write next to each one whether it is charged once, every month or once a term.",
          "Give parents the same page at admission. When a parent asks about a charge in October, both sides can look at the same paper.",
        ],
      },
      {
        h: "Record every discount with a reason",
        p: [
          "Brother and sister discounts, staff children and hardship cases are normal. The trouble starts when a discount lives only in the principal's memory. For each one, write the student's name, the amount, the reason, who approved it and the month it ends.",
          "Keep the full fee and the discount as two separate figures. If you write only the reduced amount, nobody will know next year why one child pays less than the others.",
        ],
      },
      {
        h: "Give a numbered receipt for every payment",
        p: ["A receipt is useful only if it can be found again. Each one should show:"],
        ul: [
          "A serial number that never repeats",
          "The date the money was received",
          "The student's name, class and roll number",
          "The month or charge the payment is for",
          "The amount paid and the balance still due",
          "How it was paid: cash, bank transfer, EasyPaisa or JazzCash",
          "The name of the person who received it",
        ],
      },
      {
        h: "Handle part payments carefully",
        p: [
          "Suppose the monthly fee is Rs 3,000 and a parent pays Rs 2,000. Record Rs 2,000 received and Rs 1,000 due for that month. Do not mark the month as paid, and do not wait for the rest before writing the entry.",
          "Next month the parent owes Rs 4,000: the new fee plus the old balance. Apply new money to the oldest month first, and tell parents that this is the rule.",
        ],
      },
      {
        h: "Prepare the defaulter list on a fixed date",
        p: [
          "Pick one date, for example the 11th if fees are due by the 10th, and make the unpaid list on that day every month. Sort it by class and show how many months each student owes.",
          "Send the first reminder politely and privately to the parent. Never read names out in class: it embarrasses a child for something the child cannot control, and it damages the school's name.",
        ],
      },
      {
        h: "Match the cash every evening",
        ol: [
          "Add up today's receipts.",
          "Count the cash, and check bank and mobile wallet messages separately.",
          "Compare the two totals before anyone goes home.",
          "If they differ, find the reason the same day and write it down.",
          "Have a second person sign the total.",
        ],
        after: ["A difference of Rs 500 is easy to trace on the same evening and almost impossible to trace three weeks later."],
      },
      {
        h: "Register, Excel or software?",
        p: [
          "A register is fine for a very small school, but it cannot make a defaulter list by itself. Excel adds totals quickly, but one wrong paste can damage a whole column without anyone noticing. Software links the fee to the student, so receipts, balances and unpaid lists come from the same entry.",
          "Whichever you choose, keep a second copy somewhere else. A register can get wet and a computer can fail.",
        ],
      },
    ],
    related: { to: "/school-management", label: "See our School Management System", text: "Our school software records the fee structure and payments, and prints fee invoices, in English and Urdu. It has a 7-day free demo." },
  },
  {
    slug: "choose-school-management-software",
    title: "How to Choose School Management Software: 10 Questions to Ask",
    description:
      "Ten questions to ask before you buy school software in Pakistan: data ownership, internet, Urdu, yearly cost, backups, support and how to test a demo properly.",
    updated: "2027-01-01",
    intro:
      "Every school software looks good in a sales video. The differences show up in the third month, when the internet is down on fee day or the person who set it up stops answering. Ask these questions first, of any company, including us.",
    sections: [
      {
        h: "1. Where is our data kept?",
        p: [
          "It may be on your own computer, on the company's server, or both. On your computer it works without internet, but you are responsible for backups. On a server you can open it anywhere, but you depend on the connection and on the company staying in business. Neither is wrong. You just need to know which one you are buying.",
        ],
      },
      {
        h: "2. What happens when the internet or electricity goes?",
        p: ["Ask exactly which tasks still work offline. Attendance, fee receipts and printing should not stop because a cable was cut. Ask them to switch off the Wi-Fi during the demo and show you."],
      },
      {
        h: "3. What is the full cost for one year?",
        p: ["Add everything: setup, monthly or yearly fee, extra charge per student or per computer, training, SMS packages and the cost of changes. A low monthly price with many extras can cost more than a higher yearly price that covers everything."],
      },
      {
        h: "4. What happens if we stop paying?",
        p: ["Ask whether the data is deleted or only locked, and whether you can export it before you leave. Get the answer in writing."],
      },
      {
        h: "5. Can our staff use it without training every week?",
        p: ["Let your actual clerk try the demo, not only the principal. If the clerk can add a student and print a receipt within ten minutes, the design is good. If your staff are more comfortable in Urdu, check that the screens they use daily are available in Urdu."],
      },
      {
        h: "6. Who can see what?",
        p: ["A teacher needs attendance and marks, not the fee totals. Check that each person has a separate login, and that you can remove a login the day someone leaves."],
      },
      {
        h: "7. How do backups work?",
        p: ["Ask how a backup is made, where it goes, and how it is restored. Then ask them to restore one in front of you. A backup that nobody has ever restored is only a hope."],
      },
      {
        h: "8. Do the printed papers look right?",
        p: ["Print a real fee invoice and a real report card on your own printer. Check the school name, the logo, the grading system and the paper size. Parents judge the school by these papers."],
      },
      {
        h: "9. Who helps us, and how quickly?",
        p: ["Send a question to the support number before you buy and see how long the answer takes. Support is usually at its best before the sale, so a slow answer now is a warning."],
      },
      {
        h: "10. Can we start small?",
        p: [
          "Do not move the whole school in one day. Enter one class, run it for a week beside your old register, and compare the totals. If they match, add the other classes.",
        ],
      },
      {
        h: "A simple way to test a demo",
        ol: [
          "Add five students from one real class.",
          "Mark attendance for two days, then correct one mistake.",
          "Record one full payment and one part payment.",
          "Enter marks for two subjects and print a report card.",
          "Make a backup, delete a student, and restore the backup.",
        ],
        after: ["This takes about an hour and tells you more than any brochure."],
      },
    ],
    related: { to: "/school-management", label: "Try our School Management System", text: "Ours keeps the school's records on your own device, works offline for daily tasks, and costs Rs 10,000 a year after a 7-day free demo. Put it through the same ten questions." },
  },
  {
    slug: "food-shop-daily-closing",
    title: "Daily Closing for a Food Shop: Find Out If You Really Made a Profit",
    description:
      "A step-by-step daily closing routine for burger, pizza and fast food shops: count the cash, match the orders, record expenses, check wastage and find your best sellers.",
    updated: "2027-01-01",
    intro:
      "A busy counter feels like a profitable one, but sales and profit are different things. Fifteen minutes at closing time will show you where the money went. Here is a routine for a small burger, pizza or fast food shop.",
    sections: [
      {
        h: "Start with a fixed opening cash",
        p: ["Put the same amount of change in the drawer every morning, for example Rs 5,000, and write it down. Without a fixed starting figure, the evening count means nothing."],
      },
      {
        h: "Write down every order, including the free ones",
        p: [
          "Staff meals, food for friends and replaced orders all use ingredients. Record them as orders with a full discount and a short note. If they are not recorded, stock disappears and nobody knows why.",
          "Record cancelled orders too, with the reason. Many cancellations at the same hour or by the same person deserve a question.",
        ],
      },
      {
        h: "Close the day in five steps",
        ol: [
          "Add the day's sales, separated into cash, card, and online or wallet payments.",
          "Add up the expenses paid from the drawer: gas, vegetables, packing, rider fuel, daily wages.",
          "Work out the cash you should have: opening cash, plus cash sales, minus expenses paid in cash.",
          "Count the real cash and compare.",
          "Write the difference, even when it is zero, and sign it.",
        ],
      },
      {
        h: "A worked example",
        p: [
          "The drawer opens with Rs 5,000. Cash sales are Rs 32,000 and wallet sales are Rs 9,000. Rs 7,500 of expenses were paid from the drawer. The cash should be 5,000 + 32,000 − 7,500 = Rs 29,500. The Rs 9,000 in the wallet is checked separately, on the phone.",
          "If you count Rs 28,900, you are Rs 600 short. One short day can be a mistake with change. The same shortage every Friday is a pattern.",
        ],
      },
      {
        h: "Know the cost of one item",
        p: [
          "Take your best-selling burger and add the cost of the bun, patty, cheese, sauce, oil and box. If these come to Rs 260 and you sell it for Rs 450, Rs 190 is left to pay for rent, electricity, wages and your profit.",
          "Do this again whenever the price of chicken, cheese or oil moves. Many shops keep last year's menu price with this year's ingredient cost.",
        ],
      },
      {
        h: "Look at the week, not only the day",
        ul: [
          "Which five items sell most, and do they also leave the most money?",
          "Which items sold fewer than five times? They fill the freezer and slow the kitchen.",
          "Which hours are empty? A deal helps there, not in the rush when you would sell anyway.",
          "How much food was thrown away, and was it the same item each time?",
        ],
      },
      {
        h: "Keep the owner's money separate",
        p: ["When the owner takes cash from the drawer, write it as an owner withdrawal, not as an expense. Otherwise the shop looks like it is losing money when it is not, or the other way round."],
      },
      {
        h: "Paper or an app?",
        p: [
          "A notebook works if it is filled in every night. An app saves time because the order, the bill and the daily total are one entry. If you choose an app, make sure it keeps working without internet, prints on your printer, and lets you save a backup.",
        ],
      },
    ],
    related: { to: "/food-pos", label: "See Food POS", text: "Food POS is our offline billing app for pizza and burger shops. It records orders and expenses and shows sales for the day, the week and the month." },
  },
  {
    slug: "lab-report-mistakes",
    title: "How Small Diagnostic Labs Can Reduce Report Mistakes",
    description:
      "Office steps that help a small diagnostic lab avoid mixed-up samples and wrong reports: patient details, sample labels, a second check, corrections and record keeping.",
    updated: "2027-01-01",
    intro:
      "Many report mistakes are made at the desk, not at the machine: a wrong name, a swapped label or a number typed in a hurry. This guide is about the office side of a small lab. It is not medical advice, and your pathologist's instructions and local rules always come first.",
    sections: [
      {
        h: "Register the patient properly the first time",
        p: [
          "Names repeat. In one morning a lab may see three patients called Muhammad Ali. Take the full name, age, gender and phone number, and read them back to the patient. Age and gender matter for more than the record, because reference ranges for several tests depend on them.",
          "Give every visit its own number and use that number, not the name, to find the sample and the report.",
        ],
      },
      {
        h: "Label the sample beside the patient",
        p: [
          "Write or stick the label at the moment the sample is taken, in front of the patient. Labelling a row of tubes afterwards is how two samples get swapped.",
          "The label should carry the visit number, the patient's name, and the date and time. Ask the patient to say their own name. Asking \"Are you Ali?\" often gets a yes from someone who did not hear the question.",
        ],
      },
      {
        h: "Keep a pending list",
        p: ["At any time of day you should be able to answer three questions: which samples have not been collected, which are collected but have no result, and which results are waiting for approval. A whiteboard is enough for a small lab. Check it before lunch and before closing."],
      },
      {
        h: "Use two people for results",
        p: [
          "The person who types a result should not be the only person who checks it. The technician enters and verifies, then the pathologist reviews and approves. Nothing is printed for the patient before approval.",
        ],
        ul: [
          "Compare the typed number with the machine's printout, including the decimal point. 1.2 and 12 look similar at the end of a long day.",
          "Check the unit as well as the number.",
          "Look again at any result far outside the range before it goes further.",
          "If the patient has visited before, compare with the earlier report.",
        ],
      },
      {
        h: "Agree what to do with urgent results",
        p: ["Ask your pathologist to write down which results must be phoned to the doctor at once, who makes the call, and where the call is recorded. Decide this on a quiet day, not when it happens."],
      },
      {
        h: "Correct mistakes openly",
        p: [
          "If a report was wrong, do not quietly replace it. Issue a new one marked as corrected, keep the old version in your record, note who changed what and when, and inform the patient and the doctor. An honest correction protects the patient and the lab.",
        ],
      },
      {
        h: "Protect patients' privacy",
        ul: [
          "Give reports only to the patient or someone the patient has named.",
          "Check the phone number before sending a report on WhatsApp.",
          "Do not leave printed reports on the counter where others can read them.",
          "Give each staff member a separate login if you use software, and remove it when they leave.",
        ],
      },
      {
        h: "Review once a month",
        p: ["Write down every mistake, even those caught in time. At the end of the month, look for repeats. If four of six mistakes happened at registration, you need a calmer registration desk, not a new machine."],
      },
    ],
    related: { to: "/diagnostic-lab", label: "See our lab software", text: "Qamar Diagnostic Lab software gives each sample its own number, shows pending samples, and releases a report only after the pathologist approves it." },
  },
  {
    slug: "rent-a-car-records",
    title: "Rent a Car Records: What to Write Before You Hand Over the Keys",
    description:
      "A handover and return checklist for rent a car businesses in Pakistan: customer papers, photos, fuel and mileage, security deposit, late returns and profit per vehicle.",
    updated: "2027-01-01",
    intro:
      "In a rent a car business, the five minutes at handover decide how the return will go. Scratches, fuel and late hours cause arguments only when nobody wrote down how things were at the start.",
    sections: [
      {
        h: "Before the booking is confirmed",
        ul: [
          "Full name, phone number and a second contact number",
          "A copy of the CNIC, checked against the person in front of you",
          "The driving licence and its expiry date, if the customer will drive",
          "Pickup and return date and time, not only the date",
          "Where the car will be used: inside the city, or to another city",
          "The daily rate, the advance, and the security deposit",
        ],
        after: ["Check the calendar before you say yes. A double booking loses two customers at once: the one you refuse, and everyone they tell."],
      },
      {
        h: "At handover",
        ol: [
          "Walk around the car together with the customer.",
          "Take clear photos or a short video of all four sides, the wheels, the interior and the dashboard.",
          "Write the mileage and the fuel level.",
          "List any scratches or dents that are already there.",
          "Check the spare wheel, jack, tools and car papers.",
          "Have the customer sign, and give them a copy.",
        ],
      },
      {
        h: "Put the rules in writing",
        p: [
          "Say these things clearly before the trip, in words the customer understands: the daily mileage limit and the charge above it, the charge for each late hour, who pays traffic fines and tolls, what happens after an accident, and when the deposit is returned.",
          "For the wording of the agreement itself, ask a local lawyer once. The same form can then be used for every customer.",
        ],
      },
      {
        h: "At return",
        p: [
          "Repeat the same walk with the handover photos open. Write the return time, mileage and fuel, and settle everything on one paper: rent, extra hours, extra kilometres, fuel difference and damage, minus the advance. Return the deposit, or write why part of it was kept.",
        ],
      },
      {
        h: "A worked example",
        p: [
          "A car goes out for 3 days at Rs 6,000 a day, with Rs 8,000 advance. It comes back 4 hours late at Rs 500 an hour. The bill is 18,000 + 2,000 = Rs 20,000. After the advance, the customer pays Rs 12,000. When the numbers are on paper, there is little to argue about.",
        ],
      },
      {
        h: "Know which car earns",
        p: [
          "Keep income and expenses separately for each vehicle: rent received, maintenance, tyres, oil changes, insurance, token tax and instalments. At the end of the month, subtract one from the other.",
          "Owners are often surprised. The newest car brings the most bookings, but after the instalment it may leave less than an older car that is fully paid.",
        ],
      },
      {
        h: "Set reminders for dates",
        p: ["Insurance renewal, token tax, oil change and the licence expiry of your drivers all have dates. Write them in one calendar with a reminder two weeks before. A car that is off the road for missing papers earns nothing."],
      },
    ],
    related: { to: "/gorento", label: "See GORENTO", text: "GORENTO is our Android app for rent a car businesses: vehicles, bookings, customers, drivers, payments and expenses. It is coming soon on Google Play." },
  },
  {
    slug: "pick-and-drop-monthly-fees",
    title: "Running a School Van: Set the Right Monthly Fee and Collect It on Time",
    description:
      "For school van and pick & drop owners: work out your real monthly cost, set a fair fee per passenger, handle holidays and collect payments without daily arguments.",
    updated: "2027-01-01",
    intro:
      "Many van owners set the fee by asking what the next van charges. That works until petrol goes up or a tyre bursts. Work out your own cost first, then decide the fee.",
    sections: [
      {
        h: "Add up the real monthly cost",
        ul: [
          "Fuel for the daily route, including the empty kilometres",
          "Driver's salary, or your own if you drive",
          "Oil change, tyres, brakes and repairs, spread over the year",
          "Instalment or rent of the van",
          "Insurance, token tax, fitness and route papers",
          "Parking and washing",
        ],
        after: ["People forget the yearly costs. If tyres cost Rs 80,000 and last two years, that is more than Rs 3,300 every month, even in the months when you buy nothing."],
      },
      {
        h: "Work out the fee: an example",
        p: [
          "Say the full monthly cost is Rs 90,000 and the van carries 12 children. Each seat costs Rs 7,500 before you earn anything. If you want Rs 30,000 for yourself, the total is Rs 120,000, or Rs 10,000 a seat on average.",
          "Now plan for empty seats. If two families leave, ten children must cover the same cost, so the average becomes Rs 12,000. Keep a waiting list, and do not set the fee as if the van will always be full.",
        ],
      },
      {
        h: "Charge by distance, but keep it simple",
        p: ["Two or three zones are enough: near, middle and far. Write the fee for each zone and give every family in the same zone the same fee. Neighbours compare."],
      },
      {
        h: "Agree the rules on the first day",
        ul: [
          "The fee is due by a fixed date, for example the 5th",
          "Whether summer and winter holidays are charged in full, half or not at all",
          "How many days' notice is needed to leave",
          "How long the van waits at each door",
          "What happens when the child is absent",
          "When the fee may change, for example if the fuel price moves a lot",
        ],
        after: ["Send these rules as one WhatsApp message to each family and ask them to reply \"agreed\". You will rarely need it, but you will be glad to have it."],
      },
      {
        h: "Collect without daily arguments",
        ol: [
          "On the 1st, send each family the amount due, including any old balance.",
          "On the 5th, mark who has paid, with the date and the method.",
          "On the 6th, send a polite reminder only to those who have not.",
          "Write part payments as part payments, with the balance.",
          "Talk to the parent, never to the child.",
        ],
      },
      {
        h: "Do not overload the van",
        p: ["One extra child looks like free money, but overloading puts every child at risk, wears out the tyres and brakes, and can bring a fine. Carry only as many passengers as there are proper seats. If demand is steady, a second trip or a second van is the honest answer."],
      },
      {
        h: "Look at the month as a whole",
        p: ["At month end, write three numbers: fees received, money spent and what is left. Do this for six months and you will see which months are weak. For most school vans these are the holidays, and it is easier to save for them in a good month."],
      },
    ],
    related: { to: "/vanly", label: "See VANLY", text: "VANLY is our Android app for van and pick & drop owners: passengers, monthly fees, fuel, expenses and profit reports. It is coming soon on Google Play." },
  },
];

export const guidePath = (slug) => `/guides/${slug}`;
export const findGuide = (slug) => GUIDES.find((g) => g.slug === slug);

// Title and description of every guide page, keyed by address.
export const GUIDE_PAGES = {
  "/guides": { title: GUIDES_INDEX.title, description: GUIDES_INDEX.description },
  ...Object.fromEntries(
    GUIDES.map((g) => [guidePath(g.slug), { title: `${g.title} | Mamber Digital Solutions`, description: g.description }])
  ),
};

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// The same text as simple HTML, put inside #root by functions/_middleware.js so that
// crawlers that do not run JavaScript can read it. React replaces it in the browser.
export function guideHtml(path) {
  if (path === "/guides") {
    return (
      `<h1>${esc(GUIDES_INDEX.heading)}</h1><p>${esc(GUIDES_INDEX.description)}</p><ul>` +
      GUIDES.map((g) => `<li><a href="${guidePath(g.slug)}">${esc(g.title)}</a>: ${esc(g.description)}</li>`).join("") +
      "</ul>"
    );
  }
  const g = GUIDES.find((x) => guidePath(x.slug) === path);
  if (!g) return "";
  const list = (tag, items) =>
    items ? `<${tag}>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</${tag}>` : "";
  return (
    `<article><h1>${esc(g.title)}</h1><p>${esc(g.intro)}</p>` +
    g.sections
      .map(
        (s) =>
          `<h2>${esc(s.h)}</h2>${(s.p || []).map((t) => `<p>${esc(t)}</p>`).join("")}${list("ul", s.ul)}${list("ol", s.ol)}${(s.after || []).map((t) => `<p>${esc(t)}</p>`).join("")}`
      )
      .join("") +
    `<p>${esc(g.related.text)} <a href="${g.related.to}">${esc(g.related.label)}</a></p></article>`
  );
}
