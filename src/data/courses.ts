import type { Course } from './types';

const T = 'True', F = 'False';

export const COURSES: Course[] = [
{
  id: 'earn', title: 'Earn it', tagline: 'Make your first real money, legally and on purpose', tone: 'volt', pro: false, art: 'steps',
  lessons: [
    { id: 'earn-1', title: 'Three ways to get paid', src: ['dol'], cards: [
      { h: 'You can’t invest $0', b: 'Before you own a single share, you need money coming in. For most teens it comes one of three ways: a job, a service you run yourself, or something you make once and sell many times.' },
      { h: 'Trading time', b: 'A job pays by the hour. It’s the most predictable option: you know the rate, someone else finds the customers, and you learn how a business runs from the inside.' },
      { h: 'Running a service', b: 'Tutoring, lawn care, pet sitting, editing videos for a local shop. You set the price and keep the profit, but finding customers is now your job too.' },
      { h: 'Making something once', b: 'Study guides, digital art, templates, an app. One piece of work can sell many times. Most first products earn little, so treat early ones as practice, not a plan.' },
    ], quiz: [
      { q: 'What do you take on with your own service that an employee doesn’t?', o: ['Finding the customers', 'Showing up on time', 'Doing good work', 'Getting paid by the hour'], why: 'An employer brings the customers to you. On your own, sales is part of the job.' },
      { q: 'What’s the main appeal of a product you make once?', o: ['It can sell many times', 'It’s guaranteed to earn', 'It’s tax free', 'It needs no effort'], why: 'The work happens once, but the sales can repeat. There’s still no guarantee that anyone buys.' },
      { q: 'You want the most predictable income. Which fits best?', o: ['An hourly job', 'Selling digital art', 'Starting a channel', 'Day trading'], why: 'With a job you know the rate and the hours in advance.' },
    ]},
    { id: 'earn-2', title: 'Know the job rules', src: ['dol'], cards: [
      { h: 'Age 14 is the usual start', b: 'Under U.S. federal law, 14 is the minimum age for most non-farm jobs. Younger teens can still do casual babysitting, deliver newspapers or do small jobs around a neighbor’s home.' },
      { h: 'Ages 14 and 15', b: 'You can work only outside school hours: up to 3 hours on a school day and 18 in a school week. When school is out, it’s 8 hours a day and 40 a week. Shifts fall between 7 a.m. and 7 p.m., or 9 p.m. from June 1 through Labor Day.' },
      { h: 'Ages 16 and 17', b: 'There’s no federal limit on hours, but jobs the government lists as hazardous are still off limits until you’re 18.' },
      { h: 'Your state may be stricter', b: 'Many states add their own hour limits or ask for a work permit. When state and federal rules differ, the one that protects you more applies. Your school office often knows the permit process.' },
    ], quiz: [
      { q: 'You’re 15 and it’s a school day. What’s the federal limit on work hours?', o: ['3 hours', '5 hours', '8 hours', 'No limit'], why: 'For ages 14 and 15 it’s 3 hours on a school day, and 18 in a school week.' },
      { q: 'At 16, you can do any job an adult can.', o: [F, T], why: 'Hazardous jobs stay off limits until you turn 18.' },
      { q: 'Your state’s rule is stricter than the federal one. Which applies?', o: ['The stricter one', 'The federal one', 'Your manager picks', 'Neither'], why: 'The rule that protects you more is the one that counts.' },
    ]},
    { id: 'earn-3', title: 'Price your hustle', src: ['irs_se'], cards: [
      { h: 'Revenue isn’t profit', b: 'Revenue is everything customers pay you. Profit is what’s left after costs. Charge $40 to detail a car, spend $8 on supplies, and your profit is $32.' },
      { h: 'Find your real hourly rate', b: 'Divide profit by all the time it took, including travel and messages. That $32 over 2 hours is $16 an hour. If a regular job pays more, raise the price or work faster.' },
      { h: 'Set a price that sticks', b: 'Check what three others nearby charge. Start in that range, do a great job, ask for a review, then raise your price for new customers.' },
      { h: 'Track it from day one', b: 'A simple list of date, customer, money in and money out is enough. You’ll need it at tax time, and it shows you which work is worth repeating.' },
    ], quiz: [
      { q: 'You sell $120 of T-shirts that cost you $75 to make. Your profit?', o: ['$45', '$120', '$75', '$195'], why: 'Profit is revenue minus costs: $120 − $75 = $45.' },
      { q: 'You make $30 profit on a job that takes 1 hour plus 1 hour of travel. Your real hourly rate?', o: ['$15', '$30', '$60', '$10'], why: 'Travel is work time too: $30 over 2 hours is $15 an hour.' },
      { q: 'Which number should you use to compare two hustles?', o: ['Profit per hour', 'Total revenue', 'Number of customers', 'Price per job'], why: 'Profit per hour accounts for both costs and time, so it’s a fair comparison.' },
    ]},
    { id: 'earn-4', title: 'Where your pay goes', src: ['irs_se'], cards: [
      { h: 'Gross vs. net', b: 'Gross pay is what you earned. Net pay is what lands in your account after taxes are taken out. Plan with the net number.' },
      { h: 'What FICA means', b: 'It’s the 7.65% most employees pay toward Social Security and Medicare. On a $200 paycheck that’s $15.30. Your employer pays a matching amount.' },
      { h: 'If you work for yourself', b: 'No boss is holding back tax for you. In the U.S., if your self-employment profit is $400 or more in a year, you generally have to file a return and pay self-employment tax, even as a teen.' },
      { h: 'You may get money back', b: 'Teens with modest wages often owe little or no federal income tax. If your job withheld some anyway, filing a return is how you get it refunded. Ask a parent or a free tax-help program.' },
    ], quiz: [
      { q: 'Which number should you budget with?', o: ['Net pay', 'Gross pay', 'Your hourly rate', 'Your employer’s cost'], why: 'Net pay is the money you actually receive.' },
      { q: 'You made $900 profit mowing lawns this year. What’s likely true?', o: ['You need to file and pay self-employment tax', 'You owe nothing because you’re a teen', 'Your customers pay the tax for you', 'It only counts if you were paid by card'], why: 'The self-employment threshold is $400 of profit, and there’s no exception for age.' },
      { q: 'Why might a teen file a tax return without owing tax?', o: ['To get withheld tax refunded', 'To raise their pay', 'To skip FICA', 'To get a work permit'], why: 'If income tax was withheld and you didn’t owe it, a return is how you claim it back.' },
    ]},
    { id: 'earn-5', title: 'Give every dollar a job', src: ['sec_save', 'fdic'], cards: [
      { h: 'Pay yourself first', b: 'Move money to savings the day you’re paid, before you spend any. Saving whatever is left at the end of the month usually means saving nothing.' },
      { h: 'A split to start from', b: 'A well-known rule of thumb is 50% needs, 30% wants, 20% saving. If your family covers your needs, you can flip it and save far more. Few adults ever get that chance.', viz: 'split' },
      { h: 'Build a buffer first', b: 'Keep some cash for surprises such as a cracked phone or a car repair. The buffer means a bad week never forces you to sell investments at a bad time.' },
      { h: 'Where the buffer lives', b: 'A savings account at an FDIC-insured bank is protected up to $250,000 per depositor, per bank, per ownership category. It won’t grow fast, and that’s fine. Its job is to be there.' },
    ], quiz: [
      { q: 'When does “pay yourself first” say to save?', o: ['As soon as you’re paid', 'At the end of the month', 'When you have extra', 'After your wants'], why: 'Saving first turns it into a habit rather than a leftover.' },
      { q: 'What’s the best home for emergency money?', o: ['An insured savings account', 'One hot stock', 'Crypto', 'A friend who’ll pay you back'], why: 'Emergency money has to be stable and quick to reach.' },
      { q: 'Under a 50/30/20 split, how much of $300 goes to saving?', o: ['$60', '$90', '$150', '$20'], why: '20% of $300 is $60.' },
    ]},
  ],
},
{
  id: 'zero', title: 'Investing from zero', tagline: 'How money grows, and what you’re really buying', tone: 'sky', pro: false, art: 'orbit',
  lessons: [
    { id: 'zero-1', title: 'Saving vs. investing', src: ['sec_save', 'sec_intro'], cards: [
      { h: 'Two different jobs', b: 'Saving keeps money safe for soon. Investing puts money to work for later, and accepts that its value will go up and down along the way.' },
      { h: 'Ask when you need it', b: 'Need it within about five years? Lean toward saving. Money you won’t touch for longer has time to recover from bad stretches, so it can take more risk.' },
      { h: 'Risk buys the reward', b: 'Investments can beat a savings account over long periods because they can also lose money. Anyone offering a high return with no risk is describing something that doesn’t exist.' },
    ], quiz: [
      { q: 'You’re buying a laptop in 6 months. Where should that money be?', o: ['Savings', 'Stocks', 'Crypto', 'Options'], why: 'Six months isn’t long enough to recover from a drop.' },
      { q: 'A high return with zero risk is…', o: ['A warning sign', 'Common for beginners', 'What index funds offer', 'Possible with the right app'], why: 'Risk and return come together. A promise that splits them is a classic sign of fraud.' },
      { q: 'Investments can lose money, even good ones.', o: [T, F], why: 'Good investments still have bad months and bad years. That’s why your timeline matters.' },
    ]},
    { id: 'zero-2', title: 'Compound growth', src: ['sec_save'], cards: [
      { h: 'Growth on top of growth', b: 'Invest $1,000 and earn 10%, and you have $1,100. Earn 10% again and you gain $110, not $100, because last year’s gain is now working too.' },
      { h: 'Move the years', b: 'Drag the slider and watch the growth part overtake the money you put in. This uses the SEC’s own example rate of 7% a year. Real returns bounce around and aren’t guaranteed.', viz: 'compound' },
      { h: 'Early beats big', b: '$100 a month for 40 years at 7% grows to about $262,000. Start 10 years later and it’s about $122,000. You skipped $12,000 of deposits and lost about $140,000 of ending value.' },
      { h: 'The rule of 72', b: 'Divide 72 by the yearly return to estimate how many years it takes to double. At 8%, that’s about 9 years. It works for debt too: a 24% credit card balance doubles in about 3.' },
    ], quiz: [
      { q: '$1,000 grows 10% a year. What do you have after 2 years?', o: ['$1,210', '$1,200', '$1,100', '$1,020'], why: '$1,000 → $1,100 → $1,210. The extra $10 is growth on growth.' },
      { q: 'At 6% a year, about how long does money take to double?', o: ['12 years', '6 years', '20 years', '72 years'], why: '72 ÷ 6 = 12.' },
      { q: 'What gives compounding the most power?', o: ['Time', 'Checking daily', 'Picking one stock', 'Trading often'], why: 'The biggest gains come in the last years, so extra years matter most.' },
    ]},
    { id: 'zero-3', title: 'Inflation, the quiet leak', src: ['damodaran'], cards: [
      { h: 'The same $20 buys less', b: 'Inflation means prices rise over time. A burger that costs $10 today costs about $10.30 after a year of 3% inflation.' },
      { h: 'Cash under a mattress', b: 'Drag through the years to see what $100 in cash can still buy if prices rise 3% a year. The bill never changes, but what it buys does.', viz: 'inflation' },
      { h: 'Real return', b: 'Take your return and subtract inflation. Earn 4% while prices rise 3%, and you’re really only about 1% ahead. That’s the number that counts.' },
    ], quiz: [
      { q: 'Your savings earn 2% and inflation is 3%. What’s happening?', o: ['You’re losing buying power', 'You’re gaining 2% for real', 'Nothing changes', 'You’re gaining 5%'], why: 'The balance grows, but prices grow faster, so it buys about 1% less.' },
      { q: 'What’s a “real” return?', o: ['Return after inflation', 'Return in cash', 'Return before fees', 'A guaranteed return'], why: 'Real returns measure what your money can actually buy.' },
      { q: 'Cash is a risk-free place for money you need in 40 years.', o: [F, T], why: 'It won’t crash, but inflation slowly eats what it can buy.' },
    ]},
    { id: 'zero-4', title: 'What a stock really is', src: ['sec_intro'], cards: [
      { h: 'A slice of a business', b: 'One share is a small piece of ownership in a company. If it has 1,000 shares and you own 10, you own 1% of it.' },
      { h: 'Two ways it can pay', b: 'The share price can rise, and some companies also send owners part of the profit in cash, called a dividend. Neither is promised.' },
      { h: 'Bonds are loans', b: 'With a bond you’re lending rather than owning. The borrower pays interest and returns your money on a set date. Bonds usually swing less than stocks and have earned less over time.' },
      { h: 'It can go to zero', b: 'If a company fails, lenders get paid first and shareholders often get nothing. That’s why putting everything in one company is so risky.' },
    ], quiz: [
      { q: 'You own 5 of a company’s 100 shares. What do you own?', o: ['5% of the company', 'A loan to the company', '5% of its sales', 'A job there'], why: 'Shares are ownership: 5 ÷ 100 = 5%.' },
      { q: 'What is a dividend?', o: ['Profit paid to shareholders', 'A trading fee', 'A tax', 'A type of loan'], why: 'Some companies share part of their profit with owners. Others put it back into the business.' },
      { q: 'If a company goes bankrupt, who’s usually paid first?', o: ['Bondholders', 'Shareholders', 'Day traders', 'Everyone equally'], why: 'Lenders come before owners.' },
    ]},
    { id: 'zero-5', title: 'Index funds', src: ['spiva', 'sec_diverse'], cards: [
      { h: 'Buy the whole shelf', b: 'An index is a list, such as 500 of the largest U.S. companies. An index fund buys everything on the list, so one purchase gives you a tiny piece of them all.' },
      { h: 'The pros struggle to win', b: 'S&P compares professional fund managers with the index. Over the 15 years through 2025, about 90% of U.S. large-company funds did worse than the S&P 500.', viz: 'spiva' },
      { h: 'Why cheap wins', b: 'The index fund isn’t trying to be clever, so it costs very little to run. Expensive funds have to beat the market by more than their fee just to tie.' },
      { h: 'ETF or mutual fund?', b: 'Both can track an index. An ETF trades like a stock all day. A mutual fund trades once a day at a set price. For a long-term investor the difference is small.' },
    ], quiz: [
      { q: 'What does an S&P 500 index fund do?', o: ['Owns the companies in the index', 'Picks the 5 best stocks', 'Guarantees 10% a year', 'Trades every hour'], why: 'It copies the list, so you get the market’s result, minus a small fee.' },
      { q: 'Over 15 years, about how many large-company fund managers trailed the S&P 500?', o: ['9 in 10', '1 in 10', '5 in 10', 'None'], why: 'SPIVA’s year-end 2025 figure was about 90%.' },
      { q: 'An index fund can’t lose money.', o: [F, T], why: 'It falls when the market falls. It protects you from one company failing, not from a market drop.' },
    ]},
    { id: 'zero-6', title: 'Risk and time', src: ['damodaran'], cards: [
      { h: 'Stocks fall often', b: 'From 1928 to 2025, large U.S. stocks lost money in 26 of 98 calendar years. That’s more than one year in four.' },
      { h: 'Longer stretches lost less', b: 'We checked every stretch in that data. Longer holding periods ended down less often, and no 20-year stretch did, before inflation. The future can be different.', viz: 'windows' },
      { h: 'The average hides the ride', b: 'Stocks averaged about 10% a year over those 98 years, but almost no single year was 10%. In 1931 they fell 44%. In 2008, 37%.' },
      { h: 'You have the rare thing', b: 'A 16-year-old can have 50 years ahead before retirement. You don’t need to take wild risks to benefit from that. You need to start and stay in.' },
    ], quiz: [
      { q: 'How often did U.S. stocks have a losing calendar year from 1928 to 2025?', o: ['About 1 in 4', 'About 1 in 50', 'About 3 in 4', 'Never'], why: 'It was 26 of 98 years.' },
      { q: 'What happened to the chance of loss as holding time got longer?', o: ['It fell', 'It rose', 'It stayed the same', 'It doubled'], why: 'In this history, longer stretches ended in a loss less often.' },
      { q: 'If stocks average 10% a year, you should expect about 10% every year.', o: [F, T], why: 'The average is made of big gains and big drops. Single years are rarely close to it.' },
    ]},
  ],
},
{
  id: 'scam', title: 'Scam shield', tagline: 'Spot the traps before they cost you', tone: 'coral', pro: false, art: 'radar',
  lessons: [
    { id: 'scam-1', title: 'The four red flags', src: ['ftc', 'sec_intro'], cards: [
      { h: 'This is big business', b: 'Americans reported losing $2.1 billion to scams that began on social media in 2025. More than half of it, $1.1 billion, went to investment scams. Most fraud is never reported, so the real total is higher.' },
      { h: 'Flag 1: Guaranteed returns', b: '“Double your money in a week.” “Can’t lose.” No honest investment can promise that. Real ones tell you how you could lose.' },
      { h: 'Flag 2: The countdown', b: '“Only 3 spots left.” “Offer ends tonight.” Pressure is there to stop you thinking or asking someone. A good investment will still be good tomorrow.' },
      { h: 'Flags 3 and 4', b: 'Three is secrecy: “Don’t tell your parents, they won’t get it.” Four is strange payment: gift cards, crypto or a transfer to a person. Either one alone is reason to stop.' },
    ], quiz: [
      { q: 'Which message is the biggest red flag?', o: ['“Guaranteed 20% a month”', '“Investments can lose value”', '“Read the prospectus first”', '“Talk to a parent”'], why: 'Nobody can guarantee returns, least of all 20% a month.' },
      { q: 'Why do scammers use countdowns?', o: ['To stop you thinking it over', 'Because markets close', 'It’s required by law', 'To be fair to everyone'], why: 'Time pressure cuts off the two things that would save you: thinking and asking.' },
      { q: 'A seller only accepts gift cards. What should you do?', o: ['Walk away', 'Pay a small amount first', 'Ask for a discount', 'Pay with crypto instead'], why: 'Gift cards are nearly impossible to trace or refund, and that’s why scammers want them.' },
    ]},
    { id: 'scam-2', title: 'The guru with the car', src: ['ftc', 'daytrade'], cards: [
      { h: 'Follow the money', b: 'If someone’s trading system really printed money, why sell it for $49 a month? Often the course, not the trading, is what paid for the car. Or the car is rented.' },
      { h: 'Screenshots prove nothing', b: 'A profit screenshot can be faked in seconds, or come from a practice account. Even a real one shows the win and leaves out the nine losses.' },
      { h: 'Paid to post', b: 'Influencers may be paid to push a coin or an app. In the U.S. they’re supposed to say so clearly. Look for “ad” or “paid partnership”, and be careful even when you don’t see it.' },
      { h: 'Learning is free', b: 'The FTC says many investment scams begin with a post offering to teach you to invest. The basics are free from the SEC, FINRA and your library.' },
    ], quiz: [
      { q: 'A creator posts a $12,000 profit screenshot. What does it prove?', o: ['Nothing on its own', 'They’re an expert', 'The strategy works', 'You’d earn the same'], why: 'It could be faked, from a practice account, or one win among many losses.' },
      { q: 'What’s the best question to ask about a trading course?', o: ['How does the seller make money?', 'How many followers do they have?', 'What car do they drive?', 'Is it on sale today?'], why: 'If most of the income comes from selling courses, the trading may not work.' },
      { q: 'You have to pay for a course to learn how to invest.', o: [F, T], why: 'Investor.gov, FINRA.org and library books cover the basics for free.' },
    ]},
    { id: 'scam-3', title: 'Pump and dump', src: ['sec_intro', 'ftc'], cards: [
      { h: 'How the trick works', b: 'A group quietly buys a tiny, cheap stock or a new coin. Then they hype it everywhere. New buyers push the price up, the group sells at the top, and everyone else is left holding the crash.' },
      { h: 'Why tiny assets', b: 'It takes little money to move the price of something few people trade. Trying this with one of the world’s largest companies would be nearly impossible.' },
      { h: 'If you heard it in a group chat', b: 'By the time a “secret tip” reaches you, the people who started it already own it. You aren’t early. You’re who they plan to sell to.' },
      { h: 'It’s illegal too', b: 'Spreading false hype to sell at a profit is fraud. People have been charged for it, including people who ran online chat groups.' },
    ], quiz: [
      { q: 'In a pump and dump, who loses?', o: ['The late buyers', 'The organizers', 'The exchange', 'No one'], why: 'Organizers sell into the hype. Late buyers are left with the crash.' },
      { q: 'Why do these schemes target tiny stocks and new coins?', o: ['Small amounts of money move the price', 'They’re safer', 'They pay dividends', 'They’re better regulated'], why: 'With few buyers and sellers, a little hype goes a long way.' },
      { q: 'A stranger’s group chat says a coin will “10x tonight”. You’re most likely…', o: ['The exit for early buyers', 'One of the first in', 'Getting insider access', 'Guaranteed a profit'], why: 'Tips like this exist to find buyers for the people already in.' },
    ]},
    { id: 'scam-4', title: 'Check before you send', src: ['finra_check', 'sipc'], cards: [
      { h: 'Look up the seller', b: 'FINRA’s BrokerCheck is free. Search any U.S. broker or firm to see whether they’re registered and whether they’ve been disciplined. Not listed? Don’t send money.' },
      { h: 'Go there yourself', b: 'Type the web address of a bank or broker yourself. Links in messages can lead to perfect copies made to steal your password.' },
      { h: 'Protect the login', b: 'Use a password you don’t use anywhere else, and turn on two-factor sign-in. No real company will ever ask you to read out your code.' },
      { h: 'If it happens to you', b: 'Tell an adult you trust right away, call the bank or card company, change your passwords, and report it at ReportFraud.ftc.gov. Then ignore anyone who offers to recover your money for a fee. That’s the second scam.' },
    ], quiz: [
      { q: 'Where can you check whether a U.S. broker is registered?', o: ['FINRA BrokerCheck', 'Their follower count', 'App store reviews', 'Their own website'], why: 'BrokerCheck is independent and free. The seller’s own site isn’t proof.' },
      { q: '“Support” asks for your 6-digit login code. What do you do?', o: ['Don’t share it, and hang up', 'Read it out', 'Send half of it', 'Ask for their code first'], why: 'That code is the last lock on your account. Real support never needs it.' },
      { q: 'After a scam, someone offers to get your money back for a fee. That’s…', o: ['Probably another scam', 'A normal service', 'A government program', 'Your best chance'], why: 'Recovery scams target people who’ve just been hit.' },
    ]},
  ],
},
{
  id: 'account', title: 'Your first real account', tagline: 'Go from practice to real, with an adult', tone: 'mint', pro: false, art: 'key',
  lessons: [
    { id: 'account-1', title: 'Accounts under 18', src: ['finra_ugma'], cards: [
      { h: 'You’ll need an adult', b: 'In the U.S. you generally can’t open your own brokerage account until you’re 18. Before then there are two common routes: a custodial account or a teen account linked to a parent.' },
      { h: 'Custodial accounts', b: 'Often called UGMA or UTMA accounts. An adult makes the decisions, but the money legally belongs to you. When you reach the age your state sets, usually 18 to 21, control passes to you.' },
      { h: 'Teen accounts', b: 'Some brokers let teens place their own trades in an account that a parent opens and can see. The rules and minimum ages differ, so compare a few.' },
      { h: 'Bring a plan, not a plea', b: 'Show your adult what you’d buy, why, how much, and what you’d do if it fell 30%. That conversation is good practice for investing itself.' },
    ], quiz: [
      { q: 'Who legally owns the money in a custodial account?', o: ['The minor', 'The parent', 'The broker', 'The state'], why: 'The adult manages it, but it belongs to the child, and gifts to it can’t be taken back.' },
      { q: 'When do you take control of a custodial account?', o: ['At an age set by your state', 'At 16 everywhere', 'After your first trade', 'When it reaches $1,000'], why: 'It’s usually between 18 and 21, depending on the state.' },
      { q: 'What’s the strongest pitch to a parent?', o: ['A written plan with the risks', '“Everyone’s doing it”', 'A screenshot from a creator', 'A stock tip'], why: 'Showing that you understand the downside is what earns trust.' },
    ]},
    { id: 'account-2', title: 'The teen Roth IRA', src: ['irs_ira'], cards: [
      { h: 'Tax-free growth', b: 'You put in money you’ve already paid tax on. If you follow the rules, it grows and comes out in retirement free of federal tax. That’s a big deal when it has 50 years to grow.' },
      { h: 'The catch: earned income', b: 'You can only contribute if you had income from work. Allowance and birthday money don’t count. Your limit is what you earned that year or $7,500, whichever is lower. That cap applies to both 2026 and 2027.' },
      { h: 'A parent can match you', b: 'Earn $2,000 this summer and $2,000 is your limit, but the dollars can come from anyone. Some parents put in the match so you can keep your pay.' },
      { h: 'Not a piggy bank', b: 'You can take out what you put in without tax or penalty. Taking out the growth early can mean both. Treat it as money for much later.' },
    ], quiz: [
      { q: 'You earned $1,800 this year. What’s the most that can go in your Roth IRA?', o: ['$1,800', '$7,500', '$0', '$900'], why: 'The limit is the lower of your earned income and the yearly cap.' },
      { q: 'Which counts as earned income?', o: ['Pay from a summer job', 'Birthday money', 'Allowance', 'Stock gains'], why: 'It has to come from work.' },
      { q: 'What’s special about a Roth IRA?', o: ['Qualified withdrawals are tax free', 'It can’t lose money', 'It has no limits', 'You must be 18'], why: 'You pay tax going in, not coming out. A minor can have one through an adult custodian.' },
    ]},
    { id: 'account-3', title: 'Trump Accounts, briefly', src: ['trump_acct'], cards: [
      { h: 'A newer option', b: 'These U.S. accounts for children under 18 began accepting money in July 2026. A parent or guardian opens one for you, and you don’t need income from work.' },
      { h: 'The basics', b: 'Family and others can generally put in up to $5,000 a year in total. The money goes into low-cost funds that track a broad U.S. stock index, and it’s generally locked until the year you turn 18.' },
      { h: 'The $1,000 deposit', b: 'You may have heard about a one-time $1,000 from the Treasury. It’s for U.S. citizens born from 2025 through 2028, so it’s for your baby cousin rather than you.' },
      { h: 'Rules can change', b: 'This program is new and details are still being settled. Check the IRS or Investor.gov with a parent before you decide anything.' },
    ], quiz: [
      { q: 'Who gets the one-time $1,000 Treasury deposit?', o: ['Children born 2025 through 2028', 'Every teen', 'Anyone with a job', 'College students'], why: 'It’s limited to U.S. citizens born in those four years.' },
      { q: 'What can the money be invested in?', o: ['Broad U.S. stock index funds', 'Any crypto', 'Single stocks', 'Options'], why: 'The accounts are limited to low-cost funds that track a broad U.S. stock index.' },
      { q: 'How is it different from a Roth IRA for a teen?', o: ['No earned income needed', 'You open it alone', 'You can withdraw any time', 'There’s no yearly limit'], why: 'A Roth IRA needs income from work. This doesn’t.' },
    ]},
    { id: 'account-4', title: 'What’s protected, what’s taxed', src: ['sipc', 'fdic', 'irs_gains', 'irs_kid'], cards: [
      { h: 'If your broker fails', b: 'SIPC protects customers of member brokers for up to $500,000, including up to $250,000 in cash, if the firm goes under and assets are missing. It never covers an investment that dropped in price.' },
      { h: 'Banks have their own', b: 'FDIC insurance covers deposits such as savings accounts. Stocks and funds aren’t covered, even if you bought them at a bank.' },
      { h: 'Tax when you sell', b: 'Sell for more than you paid and the profit is a capital gain. Hold for more than a year and it’s long term, which is usually taxed at a lower rate than a quick trade.' },
      { h: 'There’s a kid rule', b: 'For 2026, a child’s investment income above $2,700 can be taxed at the parent’s rate. Most teen accounts are nowhere near that, but it’s worth knowing.' },
    ], quiz: [
      { q: 'Your stock falls 40%. What does SIPC pay?', o: ['Nothing', '40%', 'Up to $500,000', 'Half'], why: 'SIPC covers a failed broker, not a falling price.' },
      { q: 'How long must you hold for a long-term gain?', o: ['More than 1 year', '1 month', '6 months', '5 years'], why: 'The line is more than one year, and long-term rates are usually lower.' },
      { q: 'Stocks bought through a bank are FDIC insured.', o: [F, T], why: 'FDIC covers deposits, not investments.' },
    ]},
  ],
},
{
  id: 'markets', title: 'How markets work', tagline: 'Orders, spreads, crashes and the closing bell', tone: 'lilac', pro: true, art: 'wave',
  lessons: [
    { id: 'markets-1', title: 'Where prices come from', src: ['sec_intro'], cards: [
      { h: 'A price is an agreement', b: 'Nobody sets a stock’s price. It’s simply the last amount a buyer and a seller agreed on. More eager buyers push it up. More eager sellers push it down.' },
      { h: 'Expectations move first', b: 'Prices reflect what people expect, not only what’s true today. A company can report record profit and still fall, because investors had expected even more.' },
      { h: 'Trading hours', b: 'The main U.S. session runs from 9:30 a.m. to 4 p.m. Eastern on weekdays, except holidays. Trading outside those hours has fewer people in it, so prices can jump around more.' },
      { h: 'T+1', b: 'After you buy, the shares and cash officially change hands one business day later. That’s called settlement, and it’s why money from a sale isn’t always ready to withdraw right away.' },
    ], quiz: [
      { q: 'A company reports great profits and the stock drops. Why might that be?', o: ['Investors expected even better', 'The market is broken', 'Profits don’t matter', 'It must be a scam'], why: 'The good news was already in the price. Missing high hopes moves it down.' },
      { q: 'Who sets a stock’s price?', o: ['Buyers and sellers', 'The CEO', 'The government', 'The app'], why: 'Every price is the latest trade between two sides.' },
      { q: 'What does T+1 mean?', o: ['Trades settle one business day later', 'You can trade once a day', 'There’s a 1% fee', 'Markets open at 1'], why: 'Ownership and cash are officially exchanged on the next business day.' },
    ]},
    { id: 'markets-2', title: 'Bid, ask, spread', src: ['sec_intro'], cards: [
      { h: 'There are two prices', b: 'The bid is the most a buyer will pay right now. The ask is the least a seller will accept. You buy at the ask and sell at the bid.' },
      { h: 'The gap is a cost', b: 'If the bid is $9.90 and the ask is $10.10, buying and instantly selling loses 20 cents a share. Zero-commission trading still isn’t free.', viz: 'spread' },
      { h: 'Busy stocks are cheaper', b: 'When many people trade something, the gap is often a penny. Tiny stocks and odd coins can have huge gaps, so you’re down before anything happens.' },
    ], quiz: [
      { q: 'Bid $49.95, ask $50.05. What do you pay to buy now?', o: ['$50.05', '$49.95', '$50.00', '$100.00'], why: 'Buyers pay the ask.' },
      { q: 'What does a wide spread usually tell you?', o: ['Few people trade it', 'It’s a safe pick', 'It’s about to rise', 'It pays a dividend'], why: 'Less competition between buyers and sellers leaves a bigger gap.' },
      { q: 'With zero commission, trading costs nothing.', o: [F, T], why: 'You still pay the spread each time, and maybe tax on any gains.' },
    ]},
    { id: 'markets-3', title: 'Order types', src: ['sec_intro'], cards: [
      { h: 'Market order', b: 'Buy or sell right now at the best price available. It’s fast, but the price isn’t promised, and in a jumpy market you can get a nasty surprise.' },
      { h: 'Limit order', b: '“I’ll pay $20 or less.” You control the price, but if the stock never gets there, nothing happens.' },
      { h: 'Stop order', b: '“If it falls to $18, sell.” It becomes a market order once $18 is hit, so if the price gaps down overnight you might get $15.' },
      { h: 'Which one?', b: 'Need it done now in something heavily traded? Market. Care about the price? Limit. In the simulator you can try both.' },
    ], quiz: [
      { q: 'You’ll only pay $30 or less. Which order?', o: ['Limit', 'Market', 'Stop', 'None'], why: 'A limit sets the worst price you’ll accept.' },
      { q: 'A stop order at $18 always sells at $18.', o: [F, T], why: 'It triggers at $18 and then sells at whatever’s available, which can be lower.' },
      { q: 'What’s the risk of a limit order?', o: ['It may never fill', 'You could pay any price', 'It costs double', 'It can’t be cancelled'], why: 'You get your price or you get no trade.' },
    ]},
    { id: 'markets-4', title: 'Bulls, bears, crashes', src: ['damodaran'], cards: [
      { h: 'The vocabulary', b: 'A drop of 10% from a recent high is called a correction. A drop of 20% is a bear market. A long climb is a bull market.' },
      { h: 'It’s happened many times', b: 'These are real calendar years for large U.S. stocks. Each one felt like the end while it was happening.', viz: 'crashes' },
      { h: 'Circuit breakers', b: 'If the S&P 500 falls 7% in a day, U.S. trading pauses for 15 minutes. There’s another pause at 13%, and at 20% the market closes for the day.' },
      { h: 'What the bold did', b: 'Stocks lost 37% in 2008, then gained 26% in 2009. People who sold at the bottom locked in the loss and missed the bounce.' },
    ], quiz: [
      { q: 'What’s a bear market?', o: ['A drop of 20% or more', 'Any red day', 'A drop of 5%', 'A long climb'], why: 'The usual definition is a fall of 20% from a recent high.' },
      { q: 'What does a circuit breaker do?', o: ['Pauses trading after a big drop', 'Refunds losses', 'Stops prices rising', 'Bans short selling forever'], why: 'It gives everyone time to think instead of panic.' },
      { q: 'Why is selling at the bottom so costly?', o: ['You miss the recovery', 'The fee is higher', 'It’s illegal', 'You owe double tax'], why: 'A loss on paper becomes permanent, and the rebound happens without you.' },
    ]},
    { id: 'markets-5', title: 'Reading an index', src: ['damodaran'], cards: [
      { h: 'Three famous ones', b: 'The S&P 500 tracks about 500 large U.S. companies. The Dow tracks just 30. The Nasdaq Composite tracks everything listed on the Nasdaq exchange and leans toward tech.' },
      { h: 'Bigger counts more', b: 'The S&P 500 is weighted by company size, so a few giants can move the whole index while hundreds of smaller companies barely matter.' },
      { h: 'Points vs. percent', b: '“The Dow fell 400 points” sounds scary. At a level of 40,000, that’s 1%. Always turn points into percent before you react.' },
    ], quiz: [
      { q: 'An index at 5,000 falls 100 points. How much is that?', o: ['2%', '100%', '20%', '0.2%'], why: '100 ÷ 5,000 = 2%.' },
      { q: 'Which index tracks only 30 companies?', o: ['The Dow', 'S&P 500', 'Nasdaq Composite', 'All of them'], why: 'The Dow is famous, but it’s a very small sample.' },
      { q: 'In the S&P 500, every company counts equally.', o: [F, T], why: 'It’s weighted by size, so the giants matter most.' },
    ]},
  ],
},
{
  id: 'company', title: 'Read a company', tagline: 'Look past the logo and into the numbers', tone: 'sand', pro: true, art: 'bars',
  lessons: [
    { id: 'company-1', title: 'How it makes money', src: ['sec_edgar'], cards: [
      { h: 'Say it in one sentence', b: '“They sell ___ to ___, and get paid by ___.” If you can’t fill that in, you don’t understand it well enough to own it yet.' },
      { h: 'Top line to bottom line', b: 'The income statement starts with revenue, subtracts costs, and ends with net income. That’s why people say “top line” for sales and “bottom line” for profit.' },
      { h: 'Margin', b: 'Net margin is profit divided by revenue. A store that keeps $3 of every $100 has a 3% margin. A software firm might keep $25. Compare companies in the same industry.' },
      { h: 'What protects it?', b: 'If a rival could copy the business next year, profits won’t last. A strong brand, high switching costs or a hard-to-build network can hold competitors off. Investors call that a moat.' },
    ], quiz: [
      { q: 'Revenue is $200 million and net income is $20 million. What’s the net margin?', o: ['10%', '20%', '180%', '1%'], why: '20 ÷ 200 = 10%.' },
      { q: 'What’s the “bottom line”?', o: ['Net income', 'Revenue', 'Share price', 'Total debt'], why: 'It’s the last line of the income statement: what’s left after every cost.' },
      { q: 'What’s a moat?', o: ['Something that keeps rivals out', 'A pile of cash', 'A falling price', 'A legal penalty'], why: 'It’s whatever makes the business hard to copy.' },
    ]},
    { id: 'company-2', title: 'Cheap or expensive?', src: ['sec_intro'], cards: [
      { h: 'Price tells you nothing alone', b: 'A $5 stock isn’t cheaper than a $500 one. Multiply price by the number of shares to get market cap, which is what the market says the whole company is worth.' },
      { h: 'Earnings per share', b: 'Divide profit by the number of shares. $100 million of profit over 50 million shares is $2 per share.' },
      { h: 'The P/E ratio', b: 'Price divided by earnings per share. A $40 stock earning $2 has a P/E of 20, so buyers pay $20 for each $1 of yearly profit.' },
      { h: 'High isn’t always bad', b: 'A high P/E often means people expect fast growth. If the growth doesn’t come, the price can fall hard. A low P/E can be a bargain, or a warning.' },
    ], quiz: [
      { q: 'A $60 stock earns $3 a share. What’s its P/E?', o: ['20', '180', '57', '3'], why: '60 ÷ 3 = 20.' },
      { q: 'Company A: $10 a share, 1 billion shares. Company B: $200 a share, 10 million shares. Which is bigger?', o: ['Company A', 'Company B', 'They’re equal', 'You can’t tell'], why: 'A is worth $10 billion. B is worth $2 billion.' },
      { q: 'What does a high P/E usually mean?', o: ['Investors expect growth', 'It’s a scam', 'It pays high dividends', 'It’s about to go bankrupt'], why: 'People are paying up for future profits, which may or may not arrive.' },
    ]},
    { id: 'company-3', title: 'Debt and cash', src: ['sec_edgar'], cards: [
      { h: 'The balance sheet', b: 'It’s a snapshot of what a company owns (assets) and owes (liabilities). The difference belongs to the shareholders and is called equity.' },
      { h: 'Debt cuts both ways', b: 'Borrowing can help a business grow faster. But interest is due in bad years too, and that’s when companies with heavy debt break.' },
      { h: 'Profit isn’t cash', b: 'A company can report a profit while waiting months to be paid. The cash flow statement shows money that really came in. Profit that never turns into cash deserves a hard look.' },
    ], quiz: [
      { q: 'Assets of $80 million, liabilities of $50 million. What’s the equity?', o: ['$30 million', '$130 million', '$50 million', '$80 million'], why: 'Equity = assets − liabilities.' },
      { q: 'When is heavy debt most dangerous?', o: ['When sales fall', 'When sales rise', 'When rates are zero', 'Never'], why: 'The interest is still due even when there’s less money coming in.' },
      { q: 'A company can be profitable and still run out of cash.', o: [T, F], why: 'If customers are slow to pay, profit on paper can’t cover today’s bills.' },
    ]},
    { id: 'company-4', title: 'Find the real report', src: ['sec_edgar'], cards: [
      { h: 'The 10-K', b: 'Every U.S. public company files a detailed yearly report with the SEC, called a 10-K, and a shorter one each quarter, the 10-Q. They’re free on a site called EDGAR.' },
      { h: 'Read these three parts', b: 'Start with Business (what they do), Risk Factors (what could go wrong) and Management’s Discussion (what changed and why). That’s most of the story.' },
      { h: 'The boring parts matter', b: 'Ads and interviews are there to sell. In a 10-K, lying can lead to prosecution, which makes it one of the most honest things a company writes.' },
      { h: 'Your turn', b: 'Pick a brand you use every day and look it up on EDGAR. Find last year’s revenue and one risk you’d never thought about.' },
    ], quiz: [
      { q: 'What’s a 10-K?', o: ['A yearly report to the SEC', 'A $10,000 trade', 'A tax form for teens', 'A type of fund'], why: 'It’s the full annual report, and it’s free on EDGAR.' },
      { q: 'Where do you look for what could go wrong?', o: ['Risk Factors', 'The logo page', 'The CEO’s posts', 'Commercials'], why: 'Companies have to list the main risks they face.' },
      { q: 'You have to pay to read company filings.', o: [F, T], why: 'EDGAR is free for everyone.' },
    ]},
  ],
},
{
  id: 'portfolio', title: 'Build a portfolio', tagline: 'Mix, fees and habits that hold up for decades', tone: 'mint', pro: true, art: 'pie',
  lessons: [
    { id: 'portfolio-1', title: 'Don’t bet on one', src: ['sec_diverse'], cards: [
      { h: 'Spread it out', b: 'If one company is your whole portfolio and it fails, you’re finished. If it’s 1 of 500, you barely notice. That’s diversification.' },
      { h: 'Ten can still be one bet', b: 'Ten chip makers aren’t diversified. They tend to rise and fall together. Look for different industries, company sizes and countries.' },
      { h: 'What it can’t do', b: 'Diversification handles the risk of one company going wrong. When the whole market drops, a stock-only mix still drops with it.' },
    ], quiz: [
      { q: 'Which is the most diversified?', o: ['A total world stock fund', '10 tech stocks', '1 bank stock', '3 crypto coins'], why: 'It holds thousands of companies across industries and countries.' },
      { q: 'Diversification protects you from every loss.', o: [F, T], why: 'It softens single-company risk, not a market-wide drop.' },
      { q: 'Why aren’t 10 airline stocks diversified?', o: ['One event hits them all', 'Ten is illegal', 'Airlines don’t trade', 'They cost too much'], why: 'A jump in fuel prices or a travel ban would hit all ten at once.' },
    ]},
    { id: 'portfolio-2', title: 'Pick your mix', src: ['sec_diverse', 'damodaran'], cards: [
      { h: 'Stocks, bonds, cash', b: 'Splitting money between these is called asset allocation. From 1928 to 2025, stocks averaged about 10% a year, 10-year Treasury bonds about 4.5%, and T-bills, which are close to cash, about 3.4%.' },
      { h: 'Bonds can cushion', b: 'In 2008, stocks fell 37% while Treasury bonds rose 20%. It doesn’t always work, though. In 2022 both fell about 18%.' },
      { h: 'Two questions decide it', b: 'When will you need the money? And could you watch it fall by a third without selling? Be honest about the second one.' },
      { h: 'Target-date funds', b: 'Pick a fund with the year you’ll need the money, and it moves from stocks to bonds as that year gets closer. One decision, then it runs itself.' },
    ], quiz: [
      { q: 'What happened to both stocks and Treasury bonds in 2022?', o: ['Both fell about 18%', 'Both rose', 'Only stocks fell', 'Only bonds fell'], why: 'Bonds often cushion stock losses, but not every time.' },
      { q: 'What does a target-date fund do?', o: ['Gets more cautious over time', 'Sells on one date', 'Buys one stock', 'Guarantees a return'], why: 'It shifts from stocks to bonds as your target year approaches.' },
      { q: 'Which earned the most per year from 1928 to 2025?', o: ['Stocks', 'Treasury bonds', 'T-bills', 'They tied'], why: 'It was about 10% for stocks, 4.5% for bonds and 3.4% for bills, with a much rougher ride for stocks.' },
    ]},
    { id: 'portfolio-3', title: 'Fees eat first', src: ['sec_intro'], cards: [
      { h: '1% sounds tiny', b: 'Funds charge a yearly fee called an expense ratio. It comes out quietly, whether you win or lose, and you never see a bill.' },
      { h: 'Watch 40 years of it', b: 'This is $10,000 growing at 7% before fees. Move the slider to change the fee.', viz: 'fees' },
      { h: 'Where to look', b: 'Every fund lists its expense ratio on its page and in its prospectus. Broad index funds often charge less than 0.10%. Many active funds charge several times that.' },
    ], quiz: [
      { q: 'What is an expense ratio?', o: ['A fund’s yearly fee', 'A tax rate', 'A trading limit', 'A bank charge'], why: 'It’s a percentage of your money taken every year.' },
      { q: '$10,000 at 7% for 40 years: about how much does a 1% yearly fee cost you?', o: ['About $47,000', 'About $400', 'About $4,000', 'About $100'], why: 'You’d end with about $103,000 rather than about $150,000.' },
      { q: 'You pay fund fees only when you make money.', o: [F, T], why: 'The fee comes out in good years and bad.' },
    ]},
    { id: 'portfolio-4', title: 'Make it automatic', src: ['sec_save'], cards: [
      { h: 'Same amount, same day', b: 'Investing a fixed amount on a schedule is called dollar-cost averaging. You buy more shares when prices are low and fewer when they’re high, without having to decide.' },
      { h: 'See it work', b: 'Put in $50 three times at prices of $10, $5 and $10. You get 5, 10 and 5 shares. That’s 20 shares for $150, or $7.50 each, though the average price was $8.33.' },
      { h: 'What it’s good for', b: 'It’s mostly protection from yourself. If you already have a lump sum, investing it all at once has often done better, because markets have risen more than they’ve fallen.' },
    ], quiz: [
      { q: 'You invest $100 at $20, then $100 at $10. How many shares do you have?', o: ['15', '10', '20', '6.7'], why: '$100 ÷ $20 = 5, and $100 ÷ $10 = 10. That makes 15.' },
      { q: 'What’s the biggest benefit of automatic investing?', o: ['It removes the guesswork', 'It guarantees profit', 'It avoids all tax', 'It picks winners'], why: 'You keep going without trying to guess the right day.' },
      { q: 'Dollar-cost averaging means you can’t lose.', o: [F, T], why: 'If the investment keeps falling, you still lose. It only smooths the price you pay.' },
    ]},
    { id: 'portfolio-5', title: 'Rebalance, then relax', src: ['sec_diverse'], cards: [
      { h: 'Mixes drift', b: 'Start at 80% stocks and 20% bonds. After a great year for stocks you might be at 87 and 13, taking more risk than you chose.' },
      { h: 'Bring it back', b: 'Rebalancing means selling a little of what grew and buying what lagged. If you’re still adding money, just send new deposits to the smaller side.' },
      { h: 'Once a year is plenty', b: 'Pick a date, such as your birthday. Check, adjust if you’re more than about 5 points off, and close the app. Constant tinkering tends to cost you.' },
    ], quiz: [
      { q: 'Why rebalance?', o: ['To get back to your chosen risk', 'To beat the market', 'To avoid all fees', 'To buy what’s hot'], why: 'It’s about keeping the risk you signed up for.' },
      { q: 'Your target is 80/20 and you’re at 88/12 stocks to bonds. What do you add to?', o: ['Bonds', 'Stocks', 'Neither', 'Crypto'], why: 'Adding to the smaller side brings the mix back.' },
      { q: 'How often is enough for most long-term investors?', o: ['About once a year', 'Every hour', 'Every day', 'Never look at all'], why: 'Yearly keeps you on track without overtrading.' },
    ]},
  ],
},
{
  id: 'trading', title: 'Trading, honestly', tagline: 'How it works, what it costs, and the real odds', tone: 'coral', pro: true, art: 'grid',
  lessons: [
    { id: 'trading-1', title: 'The real odds', src: ['daytrade', 'barber'], cards: [
      { h: 'Investing vs. trading', b: 'Investors own something for years and let the business grow. Traders try to profit from price moves over days, hours or minutes. For a trader to win, someone usually has to be wrong.' },
      { h: 'What happened to 1,551 people', b: 'Researchers followed people who began day trading in Brazil’s futures market from 2013 to 2015 and stuck with it for over 300 days. 97% lost money. About 1 in 200 earned more than a bank teller’s starting pay.' },
      { h: 'Practice didn’t help', b: 'The same study found no sign that they got better with experience. That’s what makes it different from a sport or an instrument.' },
      { h: 'So why learn it?', b: 'Because it’s everywhere, and knowing how it works is the best defense against someone selling you a dream. Try it in the simulator, where a loss costs nothing.' },
    ], quiz: [
      { q: 'In the Brazil study, how many persistent day traders lost money?', o: ['97%', '50%', '25%', '3%'], why: 'And only around 1 in 200 earned more than a bank teller’s starting pay.' },
      { q: 'Did those traders improve with experience?', o: ['No sign of it', 'Yes, after a month', 'Yes, after a year', 'Only the young ones'], why: 'The researchers found no evidence of learning.' },
      { q: 'What’s the main difference between investing and trading?', o: ['How long you hold, and why', 'The app you use', 'Trading is always illegal', 'Investing has no risk'], why: 'Investors rely on businesses growing. Traders rely on short price moves.' },
    ]},
    { id: 'trading-2', title: 'Reading a chart', src: ['sec_intro'], cards: [
      { h: 'The candlestick', b: 'Each candle covers a stretch of time. The thick body runs from the opening price to the closing price. The thin wicks show the highest and lowest prices reached.', viz: 'candle' },
      { h: 'Volume', b: 'The bars under a chart show how many shares changed hands. A big move on heavy volume had a lot of people behind it.' },
      { h: 'Patterns are tempting', b: 'Our brains find shapes in random noise, like faces in clouds. Flip a coin 200 times, chart it, and you’ll see “trends” that mean nothing.' },
      { h: 'What charts can do', b: 'They’re a good record of what happened. They aren’t a reliable map of what’s next.' },
    ], quiz: [
      { q: 'What does a candle’s body show?', o: ['Open and close', 'High and low', 'Buyers and sellers', 'Profit and loss'], why: 'The body is open to close. The wicks show the extremes.' },
      { q: 'A long wick above the body means the price…', o: ['Went higher, then fell back', 'Closed at the top', 'Never moved', 'Will rise tomorrow'], why: 'It touched a high during the period and didn’t hold it.' },
      { q: 'Random data can look like it has a trend.', o: [T, F], why: 'That’s why a pattern you spot isn’t proof of anything.' },
    ]},
    { id: 'trading-3', title: 'Size it small', src: ['sec_intro'], cards: [
      { h: 'Losses are lopsided', b: 'Lose 50% and you need a 100% gain to get back. The deeper the hole, the harder the climb. Drag to see it.', viz: 'recover' },
      { h: 'The 1% habit', b: 'Many traders risk no more than about 1% of their account on any one idea. With $1,000, that’s $10. Ten bad trades in a row leaves you hurt, not finished.' },
      { h: 'Do the math first', b: 'Decide your exit before you enter. If you buy at $20 and will sell at $19, you’re risking $1 a share. To risk $10, buy 10 shares.', viz: 'sizing' },
      { h: 'Never use needed money', b: 'Money for school, bills or your buffer doesn’t belong in a trade. Fear of losing it will wreck your decisions, even before the market does.' },
    ], quiz: [
      { q: 'You lose 50%. What gain gets you back to even?', o: ['100%', '50%', '75%', '25%'], why: '$100 falls to $50, and $50 has to double to reach $100.' },
      { q: '$2,000 account, 1% risk, and you’d lose $2 a share at your exit. How many shares?', o: ['10', '20', '100', '1,000'], why: '1% of $2,000 is $20, and $20 ÷ $2 = 10 shares.' },
      { q: 'When should you decide your exit?', o: ['Before you buy', 'When it’s falling', 'After a week', 'When a friend sells'], why: 'It’s much easier to think clearly before your money is moving.' },
    ]},
    { id: 'trading-4', title: 'Borrowed money and options', src: ['sec_pdt'], cards: [
      { h: 'Margin', b: 'Trading on margin means borrowing from your broker. Put in $1,000, borrow $1,000, and a 25% drop costs you half your money. You also owe interest, and you can lose more than you put in.' },
      { h: 'The rules changed in 2026', b: 'For years, U.S. margin accounts needed $25,000 to day trade often. New rules that took effect on June 4, 2026 replaced that with checks on risk during the day. Brokers have until October 2027 to switch. Lower barriers don’t mean better odds.' },
      { h: 'Options', b: 'An option is the right to buy or sell at a set price before a set date. If the move doesn’t come in time, it can expire worth nothing. Being right but late still loses.' },
      { h: 'Our take', b: 'You don’t need either to build wealth. Many people invest for a lifetime without touching them.' },
    ], quiz: [
      { q: 'You invest $1,000 plus $1,000 borrowed. It falls 25%. What have you lost?', o: ['$500, half your money', '$250', '$1,000', 'Nothing'], why: '25% of $2,000 is $500, and all of it comes out of your $1,000.' },
      { q: 'What can happen if an option expires before the price moves?', o: ['You lose all you paid for it', 'You get a refund', 'It turns into a stock', 'You get more time'], why: 'Options have a deadline. After it, an out-of-the-money option is worth nothing.' },
      { q: 'The 2026 rule change made day trading more profitable.', o: [F, T], why: 'It changed who can do it, not how likely they are to win.' },
    ]},
    { id: 'trading-5', title: 'The cost of being busy', src: ['barber', 'irs_gains'], cards: [
      { h: 'More trades, less money', b: 'A study of 66,465 U.S. households from 1991 to 1996 found that the most active traders earned 11.4% a year. The market returned 17.9%.' },
      { h: 'Three leaks', b: 'Each trade can cost you the spread, a higher short-term tax rate, and the days you’re out of the market when it jumps.' },
      { h: 'If you still want to try', b: 'Some investors keep a small “play” slice, such as 5%, and leave the rest in broad funds. If the slice goes to zero, your future doesn’t.' },
      { h: 'Keep score', b: 'Write down why you bought, and compare your result with simply holding an index fund. The simulator does this for you. Most people have never checked.' },
    ], quiz: [
      { q: 'In the household study, what did the most active traders earn compared with the market?', o: ['Much less', 'Much more', 'The same', 'Twice as much'], why: 'It was 11.4% a year, against 17.9% for the market.' },
      { q: 'What’s the fair way to judge your trading?', o: ['Compare it with an index fund', 'Count your wins', 'Look at your best trade', 'Ask your followers'], why: 'If an index fund did better for no effort, the trading cost you money.' },
      { q: 'Why can short-term trades be taxed more?', o: ['Gains held a year or less miss the lower rate', 'Traders pay a fine', 'Brokers charge it', 'They aren’t'], why: 'The lower long-term rates apply only after more than a year.' },
    ]},
  ],
},
{
  id: 'brain', title: 'Your money brain', tagline: 'Beat the bias that costs investors most: your own', tone: 'lilac', pro: true, art: 'eye',
  lessons: [
    { id: 'brain-1', title: 'Losses hurt more', src: ['prospect'], cards: [
      { h: 'Try this', b: 'A coin flip: heads you win $110, tails you lose $100. The math favors you, but most people say no. Losing hurts about twice as much as winning feels good.' },
      { h: 'What it does to investors', b: 'We sell winners too soon to lock in the good feeling, and hold losers too long to avoid admitting the loss. Both habits cost money.' },
      { h: 'A better question', b: 'Forget what you paid. Ask: “If I had this money in cash today, would I buy this?” If not, what you paid isn’t a reason to stay.' },
    ], quiz: [
      { q: 'What is loss aversion?', o: ['Losses feel worse than equal gains feel good', 'Never losing money', 'Avoiding all investing', 'Loving risk'], why: 'It’s one of the best-known findings in the psychology of money.' },
      { q: 'You’re holding a loser “until it gets back to what I paid”. What’s wrong with that?', o: ['The stock doesn’t know what you paid', 'It’s against the rules', 'Nothing', 'You should double down'], why: 'Your purchase price has no effect on where it goes next.' },
      { q: 'What’s a common result of loss aversion?', o: ['Holding losers too long', 'Selling losers too fast', 'Saving too much', 'Reading too many 10-Ks'], why: 'Selling would make the loss feel real, so people wait and hope.' },
    ]},
    { id: 'brain-2', title: 'FOMO', src: ['sec_intro'], cards: [
      { h: 'The view from the top', b: 'You hear about an investment most after it has already gone up. The excitement and the high price show up together.' },
      { h: 'You only see winners', b: 'Nobody posts “I lost my summer pay on a coin.” Your feed is a highlight reel, so wins look far more common than they are.' },
      { h: 'The 48-hour rule', b: 'When you feel you have to buy right now, write down why and wait two days. If it’s still a good idea, it’ll survive the wait.' },
    ], quiz: [
      { q: 'Why does your feed make trading look easy?', o: ['People post wins, not losses', 'It is easy', 'Losses are banned', 'Apps hide risk by law'], why: 'It’s called survivorship bias: the losers go quiet.' },
      { q: 'You feel an urge to buy right now. What’s the best move?', o: ['Write down why and wait 48 hours', 'Buy half', 'Buy double', 'Ask the group chat'], why: 'Waiting lets the emotion fade while the facts stay.' },
      { q: 'When is hype usually loudest?', o: ['After a big rise', 'Before a big rise', 'During a long flat stretch', 'After a crash'], why: 'Attention follows price, so crowds tend to arrive late.' },
    ]},
    { id: 'brain-3', title: 'Overconfidence', src: ['barber'], cards: [
      { h: 'One win is dangerous', b: 'Your first trade doubles and you feel like a genius. But in a rising market nearly everything goes up. Luck and skill look the same after one try.' },
      { h: 'It makes you trade more', b: 'Confidence leads to more trades and bigger bets, and the research shows what follows: more activity, lower returns.' },
      { h: 'Keep an investing journal', b: 'Before each buy, write what you expect, why, and what would prove you wrong. Read it six months later. It’s humbling, and it works.' },
    ], quiz: [
      { q: 'Your first stock doubles in a month. What does that prove?', o: ['Not much yet', 'You’re a natural', 'You should quit school', 'Bigger bets are safe'], why: 'One result can’t separate luck from skill.' },
      { q: 'What does a journal protect you from?', o: ['Rewriting your own history', 'Market crashes', 'Taxes', 'Broker failure'], why: 'We remember being right more often than we were. The page doesn’t.' },
      { q: 'What tends to happen when overconfident people trade more?', o: ['They earn less', 'They earn more', 'Nothing', 'They pay no tax'], why: 'Extra trades add cost without adding skill.' },
    ]},
    { id: 'brain-4', title: 'Write your plan', src: ['sec_intro', 'sec_diverse'], cards: [
      { h: 'Decide while you’re calm', b: 'A one-page plan written on a normal day beats any decision made during a crash. The plan’s job is to be boring when you aren’t.' },
      { h: 'Five lines', b: 'What’s the money for? When will I need it? What mix will I hold? How much will I add, and when? What will I do if it falls 30%?' },
      { h: 'The most common answer', b: 'For a long-term investor, the last line is often: “Keep adding, and don’t sell.” Writing it down now makes it easier to follow later.' },
      { h: 'Share it', b: 'Give a copy to a parent or a friend who’ll hold you to it. That’s your first investment policy, and big funds use the same idea.' },
    ], quiz: [
      { q: 'When’s the best time to write an investing plan?', o: ['On a calm day', 'During a crash', 'After a big win', 'When a creator says so'], why: 'Calm decisions are better, and the plan is there for when you aren’t calm.' },
      { q: 'Which belongs in the plan?', o: ['What you’ll do if it falls 30%', 'Tomorrow’s price', 'A friend’s hot tip', 'Your follower goal'], why: 'You can’t predict a drop, but you can decide your response in advance.' },
      { q: 'A plan guarantees good returns.', o: [F, T], why: 'It can’t control the market. It controls you, and that’s the part you can fix.' },
    ]},
  ],
},
];

export const LESSONS = COURSES.flatMap((c) => c.lessons.map((l) => ({ ...l, course: c })));
export const lessonById = (id: string) => LESSONS.find((l) => l.id === id);
export const courseById = (id: string) => COURSES.find((c) => c.id === id);
/** Stable id for a question, used by the review queue. */
export const allQuestions = LESSONS.flatMap((l) => l.quiz.map((q, i) => ({ id: `${l.id}:${i}`, lessonId: l.id, courseId: l.course.id, pro: l.course.pro, ...q })));
