export interface Example {
	id: string;
	label: string;
	chat: { from: 'customer' | 'bot'; text: string }[];
	result: { title: string; lines: string[] };
}

export const examples: Example[] = [
	{
		id: 'clinic',
		label: 'Clinic',
		chat: [
			{ from: 'customer', text: 'Is the doctor in tomorrow? My son needs a check-up.' },
			{ from: 'bot', text: 'Yes, from 10 am to 1 pm. Shall I book 10:20 for him?' },
			{ from: 'customer', text: 'Yes please' },
			{ from: 'bot', text: 'Booked for 10:20 am tomorrow. Please bring his old reports.' },
		],
		result: { title: 'New appointment', lines: ['Child check-up', 'Tomorrow, 10:20 am'] },
	},
	{
		id: 'bakery',
		label: 'Bakery',
		chat: [
			{ from: 'customer', text: 'Can I get a 1 kg eggless chocolate cake for Saturday?' },
			{ from: 'bot', text: 'Yes. It will be ready from 11 am. Any message on the cake?' },
			{ from: 'customer', text: 'Happy birthday Asha' },
			{ from: 'bot', text: 'Got it. Your cake is on the list for Saturday, 11 am.' },
		],
		result: {
			title: 'New order',
			lines: ['1 kg eggless chocolate', 'Saturday, 11 am pickup', '“Happy birthday Asha”'],
		},
	},
	{
		id: 'salon',
		label: 'Salon',
		chat: [
			{ from: 'customer', text: 'Any slot for a haircut on Sunday?' },
			{ from: 'bot', text: '2:30 pm and 4:00 pm are free. Which one suits you?' },
			{ from: 'customer', text: '4 works' },
			{ from: 'bot', text: 'You’re booked for Sunday, 4:00 pm. I’ll remind you that morning.' },
		],
		result: { title: 'New booking', lines: ['Haircut', 'Sunday, 4:00 pm', 'Reminder set for 9 am'] },
	},
	{
		id: 'home',
		label: 'Home business',
		chat: [
			{ from: 'customer', text: 'Do you deliver the lemon pickle to Pune?' },
			{ from: 'bot', text: 'Yes, it takes 3 to 4 days. How many jars would you like?' },
			{ from: 'customer', text: '2 jars' },
			{ from: 'bot', text: 'Noted, 2 jars to Pune. Here is your payment link.' },
		],
		result: { title: 'New order', lines: ['2 jars lemon pickle', 'Deliver to Pune', 'Payment link sent'] },
	},
];

export const services = [
	{
		name: 'Website',
		what: 'Shows what you offer, where you are and how to reach you. Made for phones first.',
		uses: {
			Clinic: 'Doctors, timings and directions',
			Bakery: 'Menu, prices and cake photos',
			Salon: 'Services, price list and stylists',
			'Home business': 'Your products, with a way to order',
		},
	},
	{
		name: 'Chatbot',
		what: 'Answers customer questions day and night, using only the details you give it.',
		uses: {
			Clinic: '“Is the doctor in today?”',
			Bakery: '“Do you make eggless cakes?”',
			Salon: '“How much is hair colour?”',
			'Home business': '“Do you deliver to my city?”',
		},
	},
	{
		name: 'Agent',
		what: 'Does the work that follows the answer, and asks you first when it matters.',
		uses: {
			Clinic: 'Books visits and sends reminders',
			Bakery: 'Takes the order and adds it to your list',
			Salon: 'Fills the diary and handles changes',
			'Home business': 'Sends payment links and tracks orders',
		},
	},
];
